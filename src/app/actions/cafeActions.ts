"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || user?.app_metadata.role !== "admin") throw new Error("Akses admin diperlukan.");
  return supabase;
}

type CartLine = { productId: string; quantity: number; temperature: "hot" | "iced" | "regular" };

function requiredText(value: FormDataEntryValue | null, label: string, max = 120) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text || text.length > max) throw new Error(`${label} wajib diisi dengan benar.`);
  return text;
}

export async function createReservationAction(formData: FormData) {
  const name = requiredText(formData.get("name"), "Nama");
  const email = requiredText(formData.get("email"), "Email", 254);
  const phone = requiredText(formData.get("phone"), "Nomor telepon", 20);
  const visitDate = requiredText(formData.get("date"), "Tanggal");
  const visitTime = requiredText(formData.get("time"), "Waktu");
  const guests = Number(formData.get("guests"));

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Format email belum benar.");
  if (!/^[0-9+()\-\s]{8,20}$/.test(phone)) throw new Error("Nomor telepon belum benar.");
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) throw new Error("Jumlah tamu harus 1–10 orang.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate) || !/^\d{2}:\d{2}$/.test(visitTime)) {
    throw new Error("Pilih tanggal dan waktu reservasi yang valid.");
  }

  const note = typeof formData.get("note") === "string" ? String(formData.get("note")).trim().slice(0, 500) : "";
  const message = [
    "Permintaan reservasi",
    `Tanggal: ${visitDate}`,
    `Waktu: ${visitTime}`,
    `Jumlah tamu: ${guests}`,
    note ? `Catatan: ${note}` : "",
  ].filter(Boolean).join("\n");
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    phone,
    email,
    message,
  });

  if (error) throw new Error(`Reservasi gagal disimpan: ${error.message}`);
  return { message: "Permintaan reservasi terkirim." };
}

export async function createOrderAction(input: {
  name: string;
  phone: string;
  fulfilment: "Dine-in" | "Takeaway";
  place: string;
  payment: "Tunai" | "QRIS";
  note: string;
  items: CartLine[];
}) {
  if (!input || typeof input !== "object") throw new Error("Data pesanan tidak valid.");
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";

  if (name.length < 2 || name.length > 120) throw new Error("Nama harus berisi 2–120 karakter.");
  if (!/^[0-9+()\-\s]{8,20}$/.test(phone)) throw new Error("Nomor telepon belum benar.");
  if (!["Dine-in", "Takeaway"].includes(input.fulfilment)) throw new Error("Pilih cara menikmati pesanan.");
  if (!["Tunai", "QRIS"].includes(input.payment)) throw new Error("Pilih metode pembayaran.");
  if (typeof input.place !== "string" || input.place.trim().length > 100) throw new Error("Detail lokasi terlalu panjang.");
  if (typeof input.note !== "string" || input.note.trim().length > 500) throw new Error("Catatan pesanan terlalu panjang.");
  if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 30) {
    throw new Error("Keranjang kosong atau berisi terlalu banyak produk.");
  }

  const items = input.items.map((item) => {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.productId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(item.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 20 ||
      !["hot", "iced", "regular"].includes(item.temperature)
    ) {
      throw new Error("Ada item keranjang yang tidak valid.");
    }
    return item;
  });

  const supabase = await createClient();
  const productIds = [...new Set(items.map((item) => item.productId))];
  let products;
  let productError;
  try {
    const result = await supabase
      .from("products")
      .select("id, name, price, available")
      .in("id", productIds);
    products = result.data;
    productError = result.error;
  } catch {
    throw new Error("Server menu tidak dapat dijangkau. Periksa koneksi internet lalu coba lagi.");
  }
  if (productError) throw new Error(`Harga menu gagal diverifikasi: ${productError.message}`);

  const productById = new Map((products ?? []).map((product) => [product.id, product]));
  const orderItems = items.map((item) => {
    const product = productById.get(item.productId);
    if (!product || !product.available) throw new Error("Salah satu menu sudah tidak tersedia. Perbarui keranjangmu.");
    if (!Number.isSafeInteger(product.price) || product.price < 0) throw new Error("Harga salah satu menu tidak valid.");
    return {
      product_id: product.id,
      name: product.name,
      unit_price: product.price,
      quantity: item.quantity,
      temperature: item.temperature,
    };
  });
  const total = orderItems.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  if (!Number.isSafeInteger(total)) throw new Error("Total pesanan tidak valid.");

  const orderId = `AB-${randomInt(36 ** 5).toString(36).toUpperCase().padStart(5, "0")}`;
  let insertError;
  try {
    const result = await supabase.from("orders").insert({
      id: orderId,
      customer: name,
      phone,
      fulfilment: input.fulfilment,
      place: input.place.trim() || null,
      payment: input.payment,
      note: input.note.trim() || null,
      items: orderItems,
      total,
      status: "Baru",
    });
    insertError = result.error;
  } catch {
    throw new Error("Koneksi ke server pesanan terputus. Periksa koneksi internet lalu coba lagi.");
  }

  if (insertError) throw new Error(`Pesanan gagal disimpan: ${insertError.message}`);
  revalidatePath("/admin");
  return { orderId, total };
}

export async function updateProductAction(input: {
  id: string;
  price: number;
  available: boolean;
}) {
  if (!input || typeof input !== "object") throw new Error("Data produk tidak valid.");
  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(input.id)) throw new Error("Produk tidak valid.");
  if (!Number.isSafeInteger(input.price) || input.price < 0 || input.price > 100000000) {
    throw new Error("Harga produk tidak valid.");
  }
  if (typeof input.available !== "boolean") throw new Error("Status ketersediaan produk tidak valid.");

  const supabase = await requireAdmin();

  const { error } = await supabase
    .from("products")
    .update({ price: input.price, available: input.available })
    .eq("id", input.id);
  if (error) throw new Error(`Produk gagal diperbarui: ${error.message}`);

  revalidatePath("/menu");
  revalidatePath("/admin");
  return { message: "Produk berhasil diperbarui." };
}

export async function createProductAction(formData: FormData) {
  const id = requiredText(formData.get("id"), "ID produk", 80);
  const name = requiredText(formData.get("name"), "Nama produk");
  const description = requiredText(formData.get("description"), "Deskripsi", 300);
  const category = requiredText(formData.get("category"), "Kategori", 60);
  const image = requiredText(formData.get("image"), "URL foto", 500);
  const priceValue = formData.get("price");
  const price = typeof priceValue === "string" && priceValue ? Number(priceValue) : NaN;
  const categoryLabels: Record<string, string> = { coffee: "Kopi", noncoffee: "Non-kopi", pastry: "Pastry", food: "Makanan" };
  const categoryLabel = Object.prototype.hasOwnProperty.call(categoryLabels, category) ? categoryLabels[category] : undefined;
  const isUnsplashImage = /^https:\/\/images\.unsplash\.com\//.test(image);
  const isLocalImage = /^\/images\/[A-Za-z0-9 _.-]+\.(avif|jpe?g|png|webp)$/i.test(image);

  if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error("ID produk hanya boleh berisi huruf, angka, - dan _.");
  if (!isUnsplashImage && !isLocalImage) throw new Error("Gunakan URL Unsplash HTTPS atau path foto lokal di /images.");
  if (!Number.isSafeInteger(price) || price < 0 || price > 100000000) throw new Error("Harga produk tidak valid.");
  if (!categoryLabel) throw new Error("Pilih kategori menu yang valid.");

  const supabase = await requireAdmin();
  const { error } = await supabase.from("products").insert({
    id,
    name,
    category,
    category_label: categoryLabel,
    price,
    image,
    blurb: description.slice(0, 120),
    description,
    notes: [],
    badge: null,
    featured: false,
    available: true,
  });
  if (error) throw new Error(`Produk gagal dibuat: ${error.message}`);
  revalidatePath("/menu");
  revalidatePath("/admin");
  return { message: "Produk berhasil ditambahkan." };
}

export async function archiveProductAction(id: string) {
  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) throw new Error("Produk tidak valid.");
  const supabase = await requireAdmin();
  const { error } = await supabase.from("products").update({ available: false }).eq("id", id);
  if (error) throw new Error(`Produk gagal diarsipkan: ${error.message}`);
  revalidatePath("/menu");
  revalidatePath("/admin");
  return { message: "Produk diarsipkan dari menu." };
}

export async function updateOrderStatusAction(id: string, status: string) {
  if (!/^AB-[A-Z0-9]{5}$/.test(id)) throw new Error("Nomor pesanan tidak valid.");
  if (!["Diproses", "Selesai"].includes(status)) throw new Error("Status pesanan tidak valid.");
  const supabase = await requireAdmin();
  const { data: order, error: orderError } = await supabase.from("orders").select("status").eq("id", id).maybeSingle();
  if (orderError) throw new Error(`Pesanan gagal diverifikasi: ${orderError.message}`);
  if (!order) throw new Error("Pesanan tidak ditemukan.");
  if ((status === "Diproses" && order.status !== "Baru") || (status === "Selesai" && order.status !== "Diproses")) {
    throw new Error("Perubahan status pesanan tidak valid.");
  }
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) throw new Error(`Status pesanan gagal diperbarui: ${error.message}`);
  revalidatePath("/admin");
  return { message: "Status pesanan diperbarui." };
}
