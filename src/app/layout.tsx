import type { Metadata } from "next";
import CartProvider from "@/components/providers/CartProvider";
import SmoothScrollProvider from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Coffe Abidzar — Kopi & Ruang Bertemu",
    template: "%s — Coffe Abidzar",
  },
  description: "Jelajahi menu kopi, pastry, dan reservasi di Coffe Abidzar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <CartProvider>
          <SmoothScrollProvider>
            <Navbar />
            {children}
            <Footer />
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
