"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const photos = [
  ["/images/kopi.avif", "Kopi racikan Coffe Abidzar"],
  ["/images/cofi.avif", "Suasana Coffe Abidzar"],
  ["/images/cofeee.avif", "Sajian kopi Coffe Abidzar"],
];

export default function HeroParallax() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "12%"]);
  const frontTopY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "-9%"]);
  const frontBottomY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "9%"]);
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 42]);
  const stampY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "-18%"]);

  return (
    <section ref={ref} className="hero-section" id="top">
      <div className="hero-copy" id="parallax-hero-copy" data-enter>
        <p className="eyebrow"><span className="eyebrow-dot" /> Coffee, comfort & good company</p>
        <h1 className="hero-title">Where every cup <em>tells a story.</em></h1>
        <p className="hero-lede">Kami percaya jeda kecil bisa mengubah hari. Temukan kopi yang diracik dengan teliti, ruang yang terasa akrab, dan cerita yang ingin kamu ulangi.</p>
        <div className="hero-actions">
          <Link className="button" href="/menu">Jelajahi menu <span aria-hidden="true">→</span></Link>
          <Link className="text-link" href="/about">Cerita kami <span aria-hidden="true">→</span></Link>
        </div>
        <div className="hero-proof">
          <div className="proof-stars" aria-label="Peringkat 4.9 dari 5">★★★★★</div>
          <div className="proof-copy"><strong>4.9 / 5.0</strong>Disukai pencinta kopi lokal</div>
          <span className="proof-separator" />
          <div className="proof-copy"><strong>08.00 — 22.00</strong>Buka setiap hari</div>
        </div>
      </div>
      <div className="hero-mosaic" aria-label="Suasana Coffe Abidzar">
        <div className="mosaic-photo mosaic-photo-main">
          <motion.div className="mosaic-parallax-layer" style={{ y: backY }}>
            <Image
              id="parallax-hero-main-img"
              src={photos[0][0]}
              alt={photos[0][1]}
              fill
              preload
              fetchPriority="high"
              quality={95}
              sizes="(max-width: 700px) 100vw, 533px"
            />
          </motion.div>
          <div className="hero-photo-label"><span>Ritual pagi di Abidzar</span><strong>Slow down, sip slowly.</strong></div>
        </div>
        <div className="mosaic-photo mosaic-photo-top" id="parallax-hero-top">
          <motion.div className="mosaic-parallax-layer" style={{ y: frontTopY }}>
            <Image
              src={photos[1][0]}
              alt={photos[1][1]}
              fill
              quality={95}
              sizes="(max-width: 700px) 100vw, 515px"
            />
          </motion.div>
        </div>
        <div className="mosaic-photo mosaic-photo-bottom" id="parallax-hero-bottom">
          <motion.div className="mosaic-parallax-layer" style={{ y: frontBottomY }}>
            <Image
              src={photos[2][0]}
              alt={photos[2][1]}
              fill
              quality={95}
              sizes="(max-width: 700px) 100vw, 515px"
            />
          </motion.div>
        </div>
        <motion.div className="hero-stamp" id="parallax-hero-stamp" style={{ rotate: stampRotate, y: stampY }} aria-hidden="true">
          <span>Made slowly<br />with love</span>
        </motion.div>
      </div>
    </section>
  );
}
