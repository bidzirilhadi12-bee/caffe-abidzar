"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AtmosphereGallery() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const largeY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? "0%" : "7%", reduceMotion ? "0%" : "-7%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? "0%" : "-6%", reduceMotion ? "0%" : "6%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.06, reduceMotion ? 1.06 : 1.1]);

  return (
    <section ref={ref} className="about-mosaic">
      <div className="about-photo about-photo-large">
        <motion.div className="about-parallax-layer" style={{ y: largeY, scale: photoScale }}>
          <Image
            src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1400&q=85"
            alt="Kopi yang disajikan di ruang kafe"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 56vw"
          />
        </motion.div>
      </div>
      <div className="about-note">
        <span className="eyebrow">KOPI • MAKANAN • TEMAN</span>
        <p>Kami meracik minuman yang akrab, menyiapkan sajian ringan, dan menyediakan ruang untuk menikmati waktu bersama.</p>
      </div>
      <div className="about-photo about-photo-small">
        <motion.div className="about-parallax-layer" style={{ y: smallY, scale: photoScale }}>
          <Image
            src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85"
            alt="Matcha latte yang disajikan di meja"
            fill
            sizes="(max-width: 700px) 75vw, 34vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
