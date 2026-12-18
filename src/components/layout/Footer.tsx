import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">CA</span>
            <span className="brand-copy"><strong>Coffe Abidzar</strong><small>COFFEE · SLOW LIVING</small></span>
          </Link>
          <p>Ruang kecil untuk kopi yang diracik dengan teliti, percakapan yang hangat, dan jeda yang berarti.</p>
        </div>
        <div className="footer-column">
          <h3>Jelajahi</h3>
          <Link href="/">Beranda</Link><Link href="/menu">Menu kami</Link><Link href="/about">Tentang kami</Link><Link href="/contact">Kontak</Link>
        </div>
        <div className="footer-column">
          <h3>Kunjungi</h3>
          <p>Jl. Wijaya Kusuma No. 24<br />Bandung, Jawa Barat</p>
          <p>Setiap hari · 08.00–22.00</p>
        </div>
        <div className="footer-column">
          <h3>Hubungi kami</h3>
          <a href="tel:+62225550124">+62 22 555 0124</a>
          <a href="mailto:halo@caffeabidzar.id">halo@caffeabidzar.id</a>
          <Link href="/admin/login">Masuk sebagai admin</Link>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Coffe Abidzar. Dibuat dengan hangat.</span><span>Specialty coffee · Bandung, Indonesia</span></div>
    </footer>
  );
}
