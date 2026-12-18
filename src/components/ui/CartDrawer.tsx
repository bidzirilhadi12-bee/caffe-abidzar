"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { formatRupiah, type Product } from "@/lib/products";

export type CartItem = Product & { key: string; quantity: number; temperature: "hot" | "iced" | "regular" };

export default function CartDrawer({
  items, isOpen, onClose, onQuantityChange,
}: {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onQuantityChange: (key: string, quantity: number) => void;
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!isOpen) return null;
  return (
    <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div className="drawer-heading"><div><p className="eyebrow">PILIHANMU</p><h2 id="cart-drawer-title">Keranjang</h2></div><button className="icon-button" onClick={onClose} aria-label="Tutup keranjang"><X /></button></div>
        {items.length === 0 ? <p className="empty-cart">Keranjangmu masih kosong.</p> : (
          <>
            <div className="cart-items">{items.map((item) => (
              <article className="cart-item" key={item.key}>
                <div><h3>{item.name}</h3><p>{item.temperature === "iced" ? "Iced" : item.temperature === "hot" ? "Hot" : "Regular"} · {formatRupiah(item.price)}</p></div>
                <div className="quantity-control">
                  <button onClick={() => onQuantityChange(item.key, item.quantity - 1)} aria-label={`Kurangi ${item.name}`}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onQuantityChange(item.key, item.quantity + 1)} aria-label={`Tambah ${item.name}`}>+</button>
                </div>
              </article>
            ))}</div>
            <div className="cart-total"><span>Total</span><strong>{formatRupiah(total)}</strong></div>
            <Link className="text-link drawer-cart-link" href="/cart" onClick={onClose}>Lihat keranjang lengkap <span aria-hidden="true">→</span></Link>
            <Link className="button button-dark checkout-link" href="/checkout" onClick={onClose}>Lanjut ke checkout <span aria-hidden="true">↗</span></Link>
          </>
        )}
      </aside>
    </div>
  );
}
