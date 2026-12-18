"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { createReservationAction } from "@/app/actions/cafeActions";

export default function ContactPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = event.currentTarget;
    try {
      const result = await createReservationAction(new FormData(form));
      setMessage(result.message);
      form.reset();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Reservasi gagal dikirim.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="inner-page contact-page">
      <header className="page-intro">
        <p className="eyebrow">KONTAK & RESERVASI</p>
        <h1>Sampai jumpa <em>di sini.</em></h1>
        <p>Kirim permintaan reservasi atau pesan. Tim kami akan menghubungimu melalui telepon atau email.</p>
      </header>
      <section className="contact-layout">
        <div className="contact-note"><p className="eyebrow">ADA YANG INGIN DITANYAKAN?</p><h2>Kami siap<br /><em>menyambutmu.</em></h2><p>Isi formulir untuk reservasi atau mulai percakapan dengan tim Coffe Abidzar.</p></div>
        <form className="reservation-form" onSubmit={submit}>
          <label>Nama lengkap<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Nomor telepon<input name="phone" type="tel" autoComplete="tel" required maxLength={20} /></label>
          <div className="form-row">
            <label>Tanggal kunjungan<input name="date" type="date" required /></label>
            <label>Waktu kunjungan<input name="time" type="time" required /></label>
          </div>
          <label>Jumlah tamu<select name="guests" defaultValue="2">{Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} orang</option>)}</select></label>
          <label>Catatan <span>(opsional)</span><textarea name="note" rows={3} maxLength={500} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
          <button className="button button-dark" disabled={pending}>{pending ? "Mengirim..." : "Kirim permintaan"} <span aria-hidden="true">↗</span></button>
        </form>
      </section>
    </main>
  );
}
