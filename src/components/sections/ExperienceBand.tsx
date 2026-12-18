"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function ExperienceBand() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? "0%" : "-8%", reduceMotion ? "0%" : "8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, reduceMotion ? 1.08 : 1.14]);

  return (
    <section ref={ref} className="experience-band">
      <motion.div className="experience-image" style={{ y: imageY, scale: imageScale }} role="img" aria-label="Interior kedai kopi dengan cahaya matahari" />
      <div className="experience-content">
        <p className="eyebrow eyebrow-light">LEBIH DARI SECANGKIR KOPI</p>
        <h2>Ruang untuk<br /><em>bertemu dan tinggal.</em></h2>
        <p>Datang untuk kopi favoritmu. Tinggal untuk cerita yang belum selesai.</p>
        <Link className="button button-light" href="/contact">Rencanakan kunjungan <span aria-hidden="true">↗</span></Link>
      </div>
      <span className="band-index">AB / 01</span>
    </section>
  );
}
