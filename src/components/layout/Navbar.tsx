"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Coffee, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

export default function Navbar() {
  const { items, openCart } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <div className="announcement">Kopi yang baik, suasana yang hangat — setiap hari di Coffe Abidzar</div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Coffe Abidzar — Beranda">
            <span className="brand-mark"><Coffee size={18} strokeWidth={1.6} /></span>
            <span className="brand-copy"><strong>Coffe Abidzar</strong><small>COFFEE · SLOW LIVING</small></span>
          </Link>
          <nav className={mobileOpen ? "primary-nav mobile-open" : "primary-nav"} aria-label="Navigasi utama">
            <Link className={pathname === "/" ? "active" : ""} href="/" onClick={() => setMobileOpen(false)}>Beranda</Link>
            <Link className={pathname.startsWith("/menu") ? "active" : ""} href="/menu" onClick={() => setMobileOpen(false)}>Menu</Link>
            <Link className={pathname === "/about" ? "active" : ""} href="/about" onClick={() => setMobileOpen(false)}>Cerita Kami</Link>
            <Link className={pathname === "/contact" ? "active" : ""} href="/contact" onClick={() => setMobileOpen(false)}>Kontak</Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button search-header" type="button" onClick={() => router.push("/menu")} aria-label="Cari menu"><Search size={18} /></button>
            <button className="cart-link" type="button" onClick={openCart} aria-label={`Buka keranjang, ${count} item`}>
              <span className="cart-symbol"><ShoppingBag size={18} /><span className="count-badge">{count}</span></span><span>Keranjang</span>
            </button>
            <button className="menu-toggle" type="button" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"} aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
