import Link from "next/link";
import AtmosphereGallery from "@/components/sections/AtmosphereGallery";

export const metadata = { title: "Tentang Kami" };

export default function AboutPage() {
  return (
    <main className="inner-page about-page">
      <header className="page-intro">
        <p className="eyebrow">CERITA KAMI</p>
        <h1>Kopi jadi alasan.<br /><em>Orang-orang jadi cerita.</em></h1>
        <p>Coffe Abidzar adalah tempat untuk menikmati kopi dan bertemu dengan orang-orang terdekat.</p>
      </header>
      <AtmosphereGallery />
      <section className="about-end">
        <p className="eyebrow">KUNJUNGAN BERIKUTNYA</p>
        <h2>Sampai jumpa <em>di meja kami.</em></h2>
        <Link className="button button-dark" href="/contact">Rencanakan kunjungan <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
