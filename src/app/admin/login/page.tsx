"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function login(formData: FormData) {
    setPending(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      });
      if (authError) throw authError;
      router.replace("/admin");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Login gagal.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="inner-page login-page">
      <form className="login-card" action={login}>
        <Link className="wordmark" href="/">coffe <span>abidzar</span></Link>
        <p className="eyebrow">AREA ADMIN</p>
        <h1>Masuk ke dashboard.</h1>
        <label>Email<input name="email" type="email" autoComplete="username" required /></label>
        <label>Kata sandi<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-dark" disabled={pending}>{pending ? "Memeriksa..." : "Masuk"} <span aria-hidden="true">↗</span></button>
      </form>
    </main>
  );
}
