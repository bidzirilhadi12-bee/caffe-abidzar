"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type LoginMethod = "email" | "phone";
type OAuthProvider = "google" | "facebook";

function normalizeIndonesianPhone(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return /^8\d{8,11}$/.test(digits) ? `+62${digits}` : null;
}

function OAuthErrorMessage() {
  const searchParams = useSearchParams();

  if (searchParams.get("error") !== "oauth") return null;
  return <p className="customer-login-error" role="alert">Login Google atau Facebook belum berhasil. Periksa konfigurasi penyedia, lalu coba lagi.</p>;
}

export default function CustomerLogin() {
  const router = useRouter();
  const [method, setMethod] = useState<LoginMethod>("email");
  const [stage, setStage] = useState<"address" | "verify">("address");
  const [destination, setDestination] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function sendCode(recipient: string, loginMethod: LoginMethod) {
    setPending(true);
    setError("");
    setNotice("");
    setCode("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOtp(
        loginMethod === "email"
          ? { email: recipient, options: { shouldCreateUser: true } }
          : { phone: recipient, options: { shouldCreateUser: true, channel: "sms" } },
      );

      if (authError) {
        setError(authError.message);
        return;
      }

      setDestination(recipient);
      setStage("verify");
      setNotice(`Kode verifikasi dikirim ke ${recipient}.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Kode tidak dapat dikirim. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (method === "email") {
      const email = String(formData.get("email") ?? "").trim();
      if (email) void sendCode(email, method);
      return;
    }

    const phone = normalizeIndonesianPhone(String(formData.get("phone") ?? ""));
    if (!phone) {
      setError("Masukkan nomor ponsel Indonesia yang valid, misalnya 81234567890.");
      return;
    }
    void sendCode(phone, method);
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = String(new FormData(event.currentTarget).get("token") ?? "").trim();
    setPending(true);
    setError("");
    setNotice("");

    try {
      const supabase = createClient();
      const result = method === "email"
        ? await supabase.auth.verifyOtp({ email: destination, token, type: "email" })
        : await supabase.auth.verifyOtp({ phone: destination, token, type: "sms" });

      if (result.error) {
        setError(result.error.message);
        return;
      }

      router.replace("/menu");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Kode tidak dapat diverifikasi. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  async function signInWithProvider(provider: OAuthProvider) {
    setPending(true);
    setError("");
    setNotice("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });

      if (authError) setError(authError.message);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Login tidak dapat dimulai. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  function changeAddress() {
    setStage("address");
    setDestination("");
    setCode("");
    setError("");
    setNotice("");
  }

  return (
    <main className="customer-login" aria-labelledby="customer-login-title">
      <section className="customer-login-visual" aria-label="Suasana Coffe Abidzar">
        <Image
          src="/images/cofi.avif"
          alt="Ruang kafe Coffe Abidzar"
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 760px) 100vw, 46vw"
          className="customer-login-photo"
        />
        <div className="customer-login-visual-copy">
          <span>Coffe Abidzar</span>
          <p>Kopi, obrolan, dan jeda kecil.</p>
        </div>
      </section>

      <section className="customer-login-content">
        <div className="customer-login-heading">
          <p className="eyebrow">AKUN PELANGGAN</p>
          <h1 id="customer-login-title">Masuk ke Coffe Abidzar</h1>
          <p>Gunakan email atau nomor ponsel untuk menerima kode masuk. Akun baru dibuat setelah kode berhasil diverifikasi.</p>
        </div>

        {stage === "address" ? (
          <>
            <Suspense fallback={null}><OAuthErrorMessage /></Suspense>
            <div className="customer-login-methods" role="group" aria-label="Pilih cara menerima kode">
              <button
                type="button"
                aria-pressed={method === "email"}
                disabled={pending}
                onClick={() => { setMethod("email"); setError(""); setNotice(""); }}
              >
                Email
              </button>
              <button
                type="button"
                aria-pressed={method === "phone"}
                disabled={pending}
                onClick={() => { setMethod("phone"); setError(""); setNotice(""); }}
              >
                Telepon
              </button>
            </div>

            {error && <p className="customer-login-error" role="alert">{error}</p>}
            <form className="customer-login-form" onSubmit={requestCode} aria-busy={pending}>
              {method === "email" ? (
                <div className="customer-login-field">
                  <label htmlFor="customer-login-email">Alamat email</label>
                  <input
                    className="customer-login-input"
                    id="customer-login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="nama@email.com"
                    required
                    disabled={pending}
                  />
                </div>
              ) : (
                <div className="customer-login-field">
                  <label htmlFor="customer-login-phone">Nomor telepon</label>
                  <div className="customer-login-phone">
                    <span aria-hidden="true">+62</span>
                    <input
                      className="customer-login-input"
                      id="customer-login-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="81234567890"
                      maxLength={18}
                      required
                      disabled={pending}
                      aria-describedby="customer-login-phone-help"
                    />
                  </div>
                  <p className="customer-login-help" id="customer-login-phone-help">Masukkan nomor ponsel Indonesia, awali dengan 8 atau 0.</p>
                </div>
              )}
              <button className="customer-login-primary" type="submit" disabled={pending}>
                {pending ? "Mengirim kode..." : method === "email" ? "Kirim kode ke email" : "Kirim kode lewat SMS"}
              </button>
            </form>

            <div className="customer-login-divider"><span>atau masuk dengan</span></div>
            <div className="customer-login-social">
              <button type="button" onClick={() => void signInWithProvider("google")} disabled={pending}>
                <span className="customer-login-google-mark" aria-hidden="true">G</span>
                <span>Google</span>
              </button>
              <button type="button" onClick={() => void signInWithProvider("facebook")} disabled={pending}>
                <span className="customer-login-facebook-mark" aria-hidden="true">f</span>
                <span>Facebook</span>
              </button>
            </div>
            <p className="customer-login-help customer-login-provider-help">Gmail menggunakan pilihan Google yang sama.</p>
          </>
        ) : (
          <form className="customer-login-form customer-login-verify" onSubmit={verifyCode} aria-busy={pending}>
            <p className="customer-login-help">Masukkan kode enam digit yang dikirim ke <strong>{destination}</strong>.</p>
            {error && <p className="customer-login-error" role="alert">{error}</p>}
            {notice && <p className="customer-login-notice" role="status">{notice}</p>}
            <div className="customer-login-field">
              <label htmlFor="customer-login-code">Kode verifikasi</label>
              <input
                className="customer-login-input customer-login-code"
                id="customer-login-code"
                name="token"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                required
                disabled={pending}
              />
            </div>
            <button className="customer-login-primary" type="submit" disabled={pending || code.length !== 6}>
              {pending ? "Memeriksa kode..." : "Verifikasi dan masuk"}
            </button>
            <div className="customer-login-code-actions">
              <button type="button" onClick={() => void sendCode(destination, method)} disabled={pending}>Kirim ulang kode</button>
              <button type="button" onClick={changeAddress} disabled={pending}>Ganti email atau nomor</button>
            </div>
          </form>
        )}

        <Link className="customer-login-home" href="/">Kembali ke beranda</Link>
      </section>
    </main>
  );
}
