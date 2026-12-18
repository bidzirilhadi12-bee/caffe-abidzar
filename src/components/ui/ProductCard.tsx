"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { formatRupiah, type Product } from "@/lib/products";

export default function ProductCard({ product, onSelect, priority = false }: { product: Product; onSelect?: (product: Product) => void; priority?: boolean }) {
  const { addItem } = useCart();
  return (
    <article className={`product-card${product.available ? "" : " is-unavailable"}`}>
      <div className="product-image-wrap">
        <button className="product-image-button" onClick={() => onSelect?.(product)} aria-label={`Lihat detail ${product.name}`}>
          <Image src={product.image} alt={product.name} fill priority={priority} sizes="(max-width: 700px) 90vw, 30vw" />
        </button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="quick-add" onClick={() => addItem(product)} disabled={!product.available} aria-label={`Tambah ${product.name} ke keranjang`}>
          <Plus size={18} />
        </button>
      </div>
      <div className="product-content">
        <div className="product-meta">
          <span>{product.categoryLabel}</span><span>{product.available ? "Dibuat segar" : "Habis"}</span>
        </div>
        <div className="product-name-row">
          <button className="product-name" onClick={() => onSelect?.(product)}>{product.name}</button>
          <span className="product-price">{formatRupiah(product.price)}</span>
        </div>
        <p className="product-description">{product.blurb}</p>
      </div>
    </article>
  );
}
