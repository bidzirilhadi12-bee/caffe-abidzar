import Link from "next/link";
import AdminDashboard from "@/app/admin/AdminDashboard";
import { createClient } from "@/lib/supabase/server";
import { normalizeProduct } from "@/lib/products";

export const instant = false;

export default async function AdminPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <main className="inner-page"><section className="setup-notice"><p className="eyebrow">SUPABASE BELUM DIATUR</p><h1>Dashboard admin perlu konfigurasi Supabase.</h1><p>Salin .env.example menjadi .env.local, isi project URL dan anon key, lalu jalankan supabase/schema.sql.</p><Link className="button button-dark" href="/admin/login">Ke halaman login</Link></section></main>;
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.app_metadata.role !== "admin") {
    return <main className="inner-page"><section className="setup-notice"><p className="eyebrow">AKSES ADMIN</p><h1>Masuk untuk mengelola kafe.</h1><Link className="button button-dark" href="/admin/login">Masuk admin</Link></section></main>;
  }

  const [{ data: products, error: productError }, { data: orders, error: orderError }] = await Promise.all([
    supabase.from("products").select("*").order("name"),
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(50),
  ]);
  if (productError || orderError) throw new Error(`Data dashboard gagal dimuat: ${productError?.message ?? orderError?.message}`);

  return <main className="inner-page admin-page"><AdminDashboard initialProducts={(products ?? []).map(normalizeProduct)} initialOrders={orders ?? []} /></main>;
}
