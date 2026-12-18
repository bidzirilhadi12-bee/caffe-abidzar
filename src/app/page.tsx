import Link from "next/link";
import HeroParallax from "@/components/sections/HeroParallax";
import ExperienceBand from "@/components/sections/ExperienceBand";
import ProductCard from "@/components/ui/ProductCard";
import { demoProducts, normalizeProduct } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function Home() {
  let products = demoProducts.filter((product) => product.featured).slice(0, 3);
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data, error } = await supabase.from("products").select("*").eq("available", true).eq("featured", true).order("created_at").limit(3);
    if (error) throw new Error(`Menu gagal dimuat: ${error.message}`);
    products = (data ?? []).map(normalizeProduct);
  }

  return (
    <main>
      <HeroParallax />
      <section className="trust-strip" aria-label="Keunggulan Coffe Abidzar">
        <div className="trust-inner">
          <div className="trust-item"><span aria-hidden="true">☕</span><span><strong>Biji kopi pilihan</strong>100% Arabica, dipilih dengan teliti</span></div>
          <div className="trust-item"><span aria-hidden="true">✦</span><span><strong>Small-batch roasted</strong>Diracik segar setiap harinya</span></div>
          <div className="trust-item"><span aria-hidden="true">♡</span><span><strong>Ruang untuk jeda</strong>Datang untuk kopi, tinggal untuk suasana</span></div>
        </div>
      </section>
      <section className="section-block home-menu" id="favorites">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> Pilihan dari bar kami</p>
              <h2>Find your <em>new ritual.</em></h2>
              <p>Teman sederhana untuk pagi yang pelan, siang yang sibuk, atau sore yang ingin dinikmati lebih lama.</p>
            </div>
            <Link className="text-link" href="/menu">Lihat semua menu <span aria-hidden="true">→</span></Link>
          </div>
          <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>
      <ExperienceBand />
      <section className="visit-section">
        <div className="container visit-grid">
          <div className="visit-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Temukan sudut nyamanmu</p>
            <h2>Meet you over <em>coffee.</em></h2>
            <p>Singgah sebentar atau habiskan hari di sini. Kami sudah menyiapkan kopi dan tempat terbaik untukmu.</p>
            <div className="visit-details">
              <div className="visit-detail"><span aria-hidden="true">⌖</span><span><strong>Jl. Wijaya Kusuma No. 24</strong>Bandung, Jawa Barat</span></div>
              <div className="visit-detail"><span aria-hidden="true">◷</span><span><strong>Setiap hari, 08.00–22.00</strong>Dine-in dan takeaway tersedia</span></div>
            </div>
            <Link className="button" href="/contact">Info & reservasi <span aria-hidden="true">→</span></Link>
          </div>
          <div className="map-card" aria-label="Ilustrasi lokasi Coffe Abidzar">
            <span className="map-road map-road-one" /><span className="map-road map-road-two" />
            <span className="map-pin" aria-hidden="true">⌖</span><span className="map-label">Coffe Abidzar</span><span className="map-caption">Bandung · Jawa Barat</span>
          </div>
        </div>
      </section>
    </main>
  );
}
