"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { formatRupiah } from "@/lib/products";

export default function CartPage() {
  const { items, setQuantity } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="inner-page cart-page">
      <header className="page-intro">
        <p className="eyebrow">PILIHANMU DI COFFE ABIDZAR</p>
        <h1>Keranjang <em>belanja.</em></h1>
        <p>Periksa kembali pilihanmu sebelum melanjutkan ke checkout.</p>
      </header>
      {items.length === 0 ? (
        <section className="order-confirmation">
          <h2>Keranjangmu masih kosong.</h2>
          <p>Temukan kopi atau sajian yang ingin kamu nikmati.</p>
          <Link className="button button-dark" href="/menu">Jelajahi menu <span aria-hidden="true">↗</span></Link>
        </section>
      ) : (
        <section className="cart-page-layout">
          <div className="cart-page-items">
            {items.map((item) => (
              <article className="cart-page-item" key={item.key}>
                <div className="cart-page-image">
                  <Image src={item.image} alt="" fill sizes="100px" />
                </div>
                <div className="cart-page-product">
                  <p className="eyebrow">{item.categoryLabel}</p>
                  <h2>{item.name}</h2>
                  <p>{item.temperature === "iced" ? "Iced" : item.temperature === "hot" ? "Hot" : "Regular"} · {formatRupiah(item.price)}</p>
                </div>
                <div className="quantity-control" aria-label={`Jumlah ${item.name}`}>
                  <button onClick={() => setQuantity(item.key, item.quantity - 1)} aria-label={`Kurangi ${item.name}`}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => setQuantity(item.key, item.quantity + 1)} aria-label={`Tambah ${item.name}`} disabled={item.quantity >= 20}>+</button>
                </div>
                <strong className="cart-page-line-total">{formatRupiah(item.price * item.quantity)}</strong>
              </article>
            ))}
            <Link className="text-link" href="/menu">← Lanjut memilih menu</Link>
          </div>
          <aside className="cart-page-summary">
            <p className="eyebrow">RINGKASAN</p>
            <h2>Total pesanan</h2>
            <div className="summary-total"><span>{items.reduce((count, item) => count + item.quantity, 0)} item</span><strong>{formatRupiah(total)}</strong></div>
            <p>Harga akhir dikonfirmasi sebelum pesanan tersimpan.</p>
            <Link className="button button-dark" href="/checkout">Lanjut ke checkout <span aria-hidden="true">↗</span></Link>
          </aside>
        </section>
      )}
    </main>
  );
}
