"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { createOrderAction } from "@/app/actions/cafeActions";
import { useCart } from "@/components/providers/CartProvider";
import { formatRupiah } from "@/lib/products";

export default function CheckoutPage() {
  const { items, setQuantity } = useCart();
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [receiptTotal, setReceiptTotal] = useState(0);
  const [fulfilment, setFulfilment] = useState<"Dine-in" | "Takeaway">("Dine-in");
  const [payment, setPayment] = useState<"Tunai" | "QRIS">("Tunai");
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    if (name.length < 2) {
      setError("Nama harus berisi minimal 2 karakter.");
      return;
    }
    if (!/^[0-9+()\-\s]{8,20}$/.test(phone)) {
      setError("Nomor telepon belum benar.");
      return;
    }

    pendingRef.current = true;
    setPending(true);
    setError("");
    try {
      const result = await createOrderAction({
        name,
        phone,
        fulfilment: String(formData.get("fulfilment") ?? "") as "Dine-in" | "Takeaway",
        place: String(formData.get("place") ?? ""),
        payment: String(formData.get("payment") ?? "") as "Tunai" | "QRIS",
        note: String(formData.get("note") ?? ""),
        items: items.map(({ id, quantity, temperature }) => ({ productId: id, quantity, temperature })),
      });
      setOrderId(result.orderId);
      setReceiptTotal(result.total);
      items.forEach((item) => setQuantity(item.key, 0));
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "Pesanan gagal dikirim.";
      setError(/fetch failed|failed to fetch/i.test(message)
        ? "Server menu tidak dapat dijangkau. Periksa koneksi internet lalu coba lagi."
        : message);
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <main className="inner-page checkout-page">
      <header className="page-intro">
        <p className="eyebrow">PESANAN COFFE ABIDZAR</p>
        <h1>Hampir <em>siap dinikmati.</em></h1>
      </header>
      {orderId ? (
        <section className="order-confirmation" role="status">
          <p className="eyebrow">PESANAN TERCATAT</p>
          <h2>Terima kasih atas pesananmu.</h2>
          <div className="receipt-number"><span>Nomor pesanan</span><strong>{orderId}</strong></div>
          <div className="receipt-total"><span>Total tersimpan</span><strong>{formatRupiah(receiptTotal)}</strong></div>
          <p>Tunjukkan nomor ini saat mengambil pesanan. Tim kami akan menghubungimu jika ada yang perlu dikonfirmasi.</p>
          <Link className="button button-dark" href="/menu">Kembali ke menu <span aria-hidden="true">↗</span></Link>
        </section>
      ) : items.length === 0 ? (
        <section className="order-confirmation"><h2>Keranjangmu masih kosong.</h2><p>Pilih minuman atau sajian dari menu Coffe Abidzar.</p><Link className="button button-dark" href="/menu">Pilih menu <span aria-hidden="true">↗</span></Link></section>
      ) : (
        <section className="checkout-layout">
          <form className="reservation-form" onSubmit={submit}>
            <h2>Detail pemesan</h2>
            <label>Nama lengkap<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Nomor telepon<input name="phone" type="tel" autoComplete="tel" required maxLength={20} /></label>
            <label>Cara menikmati
              <select name="fulfilment" value={fulfilment} onChange={(event) => setFulfilment(event.target.value as "Dine-in" | "Takeaway")}>
                <option value="Dine-in">Dine-in</option>
                <option value="Takeaway">Takeaway</option>
              </select>
            </label>
            {fulfilment === "Dine-in" && <label>Nomor meja <span>(opsional)</span><input name="place" maxLength={100} placeholder="Contoh: meja dekat jendela" /></label>}
            <label>Metode pembayaran
              <select name="payment" value={payment} onChange={(event) => setPayment(event.target.value as "Tunai" | "QRIS")}><option value="Tunai">Tunai</option><option value="QRIS">QRIS</option></select>
            </label>
            {payment === "QRIS" && <p className="form-hint">QRIS dibayarkan di kasir setelah pesanan dibuat. Pesanan tidak diproses sebelum pembayaran dikonfirmasi.</p>}
            <label>Catatan pesanan <span>(opsional)</span><textarea name="note" rows={3} maxLength={500} placeholder="Contoh: tanpa gula" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-dark" disabled={pending}>{pending ? "Mengirim pesanan..." : "Buat pesanan"} <span aria-hidden="true">↗</span></button>
            <p className="form-hint">Pesanan dan total dihitung ulang dari harga menu di server sebelum disimpan.</p>
          </form>
          <aside className="order-summary"><p className="eyebrow">RINGKASAN</p><h2>Pesananmu</h2>
            {items.map((item) => <div className="summary-line" key={item.key}><span>{item.name} · {item.temperature === "iced" ? "Iced" : item.temperature === "hot" ? "Hot" : "Regular"} × {item.quantity}</span><strong>{formatRupiah(item.price * item.quantity)}</strong></div>)}
            <div className="summary-total"><span>Total</span><strong>{formatRupiah(total)}</strong></div>
          </aside>
        </section>
      )}
    </main>
  );
}
