"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  archiveProductAction,
  createProductAction,
  updateOrderStatusAction,
  updateProductAction,
} from "@/app/actions/cafeActions";
import { formatRupiah, type Product } from "@/lib/products";

type OrderStatus = "Baru" | "Diproses" | "Selesai";
type OrderItem = {
  name: string;
  quantity: number;
  unit_price: number;
  temperature: "hot" | "iced" | "regular";
};
type Order = {
  id: string;
  customer: string;
  phone: string;
  fulfilment: "Dine-in" | "Takeaway";
  place: string | null;
  payment: "Tunai" | "QRIS";
  note: string | null;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  created_at: string;
};

export default function AdminDashboard({ initialProducts, initialOrders }: { initialProducts: Product[]; initialOrders: Order[] }) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel("admin-orders")
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, (payload) => {
        if (payload.eventType === "DELETE") {
          setOrders((current) => current.filter((order) => order.id !== payload.old.id));
        } else {
          const nextOrder = payload.new as Order;
          setOrders((current) => [nextOrder, ...current.filter((order) => order.id !== nextOrder.id)]);
        }
      })
      .subscribe();
    return () => { void supabase.removeChannel(channel); };
  }, []);

  async function saveProduct(product: Product, formData: FormData) {
    setSavingId(product.id);
    setError("");
    setFeedback("");
    try {
      const result = await updateProductAction({
        id: product.id,
        price: Number(formData.get("price")),
        available: formData.get("available") === "on",
      });
      setFeedback(result.message);
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Produk gagal diperbarui.");
    } finally {
      setSavingId("");
    }
  }

  async function createProduct(formData: FormData) {
    setError("");
    setFeedback("");
    try {
      const result = await createProductAction(formData);
      setFeedback(result.message);
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Produk gagal dibuat.");
    }
  }

  async function changeOrderStatus(order: Order, status: OrderStatus) {
    setError("");
    setFeedback("");
    try {
      const result = await updateOrderStatusAction(order.id, status);
      setFeedback(result.message);
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Status pesanan gagal diperbarui.");
    }
  }

  async function archiveProduct(id: string) {
    setError("");
    setFeedback("");
    try {
      const result = await archiveProductAction(id);
      setFeedback(result.message);
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Produk gagal diarsipkan.");
    }
  }

  return (
    <div className="admin-content">
      <header className="admin-heading"><div><p className="eyebrow">COFFE ABIDZAR</p><h1>Dashboard</h1></div><button className="button button-outline" onClick={async () => { await createClient().auth.signOut(); router.replace("/admin/login"); router.refresh(); }}>Keluar</button></header>
      {feedback && <p className="form-success" role="status">{feedback}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <section className="admin-section"><div className="admin-section-heading"><div><p className="eyebrow">PESANAN LANGSUNG</p><h2>Pesanan terbaru</h2></div><span className="live-indicator">Realtime aktif</span></div>
        <div className="admin-orders">
          {orders.length ? orders.map((order) => <article className="admin-order" key={order.id}>
            <div className="admin-order-customer"><strong>{order.customer}</strong><a href={`tel:${order.phone}`}>{order.phone}</a><span>{order.fulfilment}{order.place ? ` · ${order.place}` : ""} · {order.payment}</span></div>
            <div className="admin-order-detail"><strong>{formatRupiah(order.total)}</strong><span>{new Date(order.created_at).toLocaleString("id-ID")}</span><span>{order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")}</span>{order.note && <span>Catatan: {order.note}</span>}</div>
            <div className="order-actions"><b className="order-status">{order.status}</b>{order.status === "Baru" && <button className="button button-small" onClick={() => changeOrderStatus(order, "Diproses")}>Proses</button>}{order.status === "Diproses" && <button className="button button-small" onClick={() => changeOrderStatus(order, "Selesai")}>Selesaikan</button>}</div>
          </article>) : <p>Belum ada pesanan.</p>}
        </div>
      </section>
      <section className="admin-section"><div className="admin-section-heading"><div><p className="eyebrow">KATALOG</p><h2>Harga & ketersediaan</h2></div></div>
        <div className="admin-products">
          {initialProducts.map((product) => <form className="admin-product" key={product.id} action={(data) => saveProduct(product, data)}>
            <div className="admin-product-name"><strong>{product.name}</strong><span>{product.category}</span></div>
            <label>Harga<input name="price" type="number" min="0" defaultValue={product.price} required /></label>
            <label className="availability"><input type="checkbox" name="available" defaultChecked={product.available} /> Tersedia</label>
            <div className="admin-product-actions"><button className="button button-small" disabled={savingId === product.id}>{savingId === product.id ? "Menyimpan" : "Simpan"}</button><button type="button" className="archive-button" onClick={() => archiveProduct(product.id)}>Arsipkan</button></div>
          </form>)}
        </div>
        <form className="admin-create-product" action={createProduct}>
          <h3>Tambah produk</h3>
          <div className="admin-create-grid">
            <label>ID produk<input name="id" placeholder="contoh-kopi" required maxLength={80} /></label>
            <label>Nama<input name="name" required maxLength={120} /></label>
            <label>Kategori<select name="category" defaultValue="coffee" required><option value="coffee">Kopi</option><option value="noncoffee">Non-kopi</option><option value="pastry">Pastry</option><option value="food">Makanan</option></select></label>
            <label>Harga<input name="price" type="number" min="0" required /></label>
            <label>URL foto /images atau Unsplash<input name="image" type="text" required maxLength={500} /></label>
            <label className="create-description">Deskripsi<input name="description" required maxLength={300} /></label>
          </div>
          <button className="button button-dark">Tambahkan produk <span aria-hidden="true">↗</span></button>
        </form>
      </section>
    </div>
  );
}
