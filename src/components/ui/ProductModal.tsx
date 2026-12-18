"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { formatRupiah, type Product } from "@/lib/products";

export default function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [temperature, setTemperature] = useState<"hot" | "iced" | "regular">("iced");
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  if (!product) return null;
  const options: Array<"hot" | "iced" | "regular"> = product.category === "pastry" || product.category === "food" ? ["regular"] : ["hot", "iced"];
  const selected = options.includes(temperature) ? temperature : options[options.length - 1];

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Tutup detail produk"><X size={20} /></button>
        <div className="modal-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 90vw, 480px" /></div>
        <div className="modal-details">
          <p className="eyebrow">{product.categoryLabel}</p>
          <h2 id="modal-title">{product.name}</h2>
          <p>{product.description}</p>
          <strong className="modal-price">{formatRupiah(product.price)}</strong>
          <div className="tasting-notes">{product.notes.map((note) => <span key={note}>{note}</span>)}</div>
          <fieldset className="temperature-options">
            <legend>Pilih penyajian</legend>
            {options.map((option) => <label key={option}><input type="radio" name="temperature" checked={selected === option} onChange={() => setTemperature(option)} /> {option === "iced" ? "Iced" : option === "hot" ? "Hot" : "Regular"}</label>)}
          </fieldset>
          <div className="modal-footer">
            <div className="quantity-control">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Kurangi jumlah"><Minus size={14} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((value) => Math.min(20, value + 1))} aria-label="Tambah jumlah"><Plus size={14} /></button>
            </div>
            <button className="button button-dark modal-add" onClick={() => { addItem(product, selected, quantity); onClose(); }} disabled={!product.available}>
              {product.available ? `Tambah · ${formatRupiah(product.price * quantity)}` : "Menu habis"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
