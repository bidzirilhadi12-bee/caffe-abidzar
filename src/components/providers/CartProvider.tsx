"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "@/lib/products";
import CartDrawer, { type CartItem } from "@/components/ui/CartDrawer";

type ProductOption = "hot" | "iced" | "regular";

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, temperature?: ProductOption, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  openCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus digunakan di dalam CartProvider.");
  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("caffe-abidzar-cart");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setItems(parsed);
        }
      } catch {
        window.localStorage.removeItem("caffe-abidzar-cart");
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("caffe-abidzar-cart", JSON.stringify(items));
  }, [hydrated, items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    addItem(product, temperature = product.category === "pastry" || product.category === "food" ? "regular" : "iced", quantity = 1) {
      const key = `${product.id}-${temperature}`;
      setItems((current) => {
        const found = current.find((item) => item.key === key);
        const nextQuantity = Number.isFinite(quantity) ? Math.min(20, Math.trunc(quantity)) : 0;
        if (found) return current.map((item) => item.key === key ? { ...item, quantity: Math.min(20, item.quantity + nextQuantity) } : item);
        return [...current, { ...product, key, temperature, quantity: nextQuantity }];
      });
      setIsOpen(true);
    },
    setQuantity(key, quantity) {
      const nextQuantity = Number.isFinite(quantity) ? Math.min(20, Math.trunc(quantity)) : 0;
      setItems((current) => nextQuantity < 1
        ? current.filter((item) => item.key !== key)
        : current.map((item) => item.key === key ? { ...item, quantity: nextQuantity } : item));
    },
    openCart() {
      setIsOpen(true);
    },
  }), [items]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer items={items} isOpen={isOpen} onClose={() => setIsOpen(false)} onQuantityChange={value.setQuantity} />
    </CartContext.Provider>
  );
}
