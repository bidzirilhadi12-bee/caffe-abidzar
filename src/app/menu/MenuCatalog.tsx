"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import ProductModal from "@/components/ui/ProductModal";
import type { Product } from "@/lib/products";

export default function MenuCatalog({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const categories = [
    { id: "all", label: "Semua menu" },
    { id: "coffee", label: "Kopi" },
    { id: "noncoffee", label: "Non-kopi" },
    { id: "pastry", label: "Pastry" },
    { id: "food", label: "Makanan" },
  ];
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesText = `${product.name} ${product.blurb} ${product.categoryLabel}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesText && (category === "all" || product.category === category);
  }), [category, products, query]);

  return (
    <>
      <section className="menu-catalog" aria-label="Katalog menu">
        <div className="menu-tools">
          <label className="menu-search" aria-label="Cari menu"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari kopi, matcha, pastry..." /></label>
        </div>
        <div className="filter-row">
          <div className="filter-chips" role="group" aria-label="Filter kategori menu">
            {categories.map((item) => <button key={item.id} className={category === item.id ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item.id)}>{item.label}</button>)}
          </div>
          <span className="results-count">{filteredProducts.length} menu</span>
        </div>
        {filteredProducts.length ? <div className="product-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} onSelect={setSelected} priority={index === 0} />)}</div> : <p className="no-results"><strong>Menu belum ditemukan.</strong>Coba kata kunci lain atau pilih kategori berbeda.</p>}
      </section>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}
