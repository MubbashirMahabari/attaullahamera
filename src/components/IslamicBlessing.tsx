"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ARABIC_TEXTS } from "@/lib/constants";
import { CornerOrnament, CrystalSheenOverlay, GoldDivider } from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IslamicBlessing() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="blessing"
      aria-label="Islamic Marriage Blessing"
      className="relative overflow-hidden bg-gradient-to-b from-wine via-burgundy to-wine px-4 py-16 text-ivory sm:px-6 sm:py-24 lg:px-10"
    >
      {/* Subtle geometric lattice */}
      <div
        aria-hidden="true"
        className="star-lattice-overlay pointer-events-none absolute inset-0 opacity-65"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 0.85, ease: EASE_LUXURY }}
        className="relative z-20 mx-auto max-w-4xl border border-gold/55 bg-wine/50 p-2 backdrop-blur-[2px] sm:p-3"
      >
        <div className="relative overflow-hidden border border-gold/35 px-5 py-12 text-center sm:px-12 sm:py-16">
          <CrystalSheenOverlay mode="ambient" tone="burgundy" />
          <CornerOrnament position="tl" tone="light" />
          <CornerOrnament position="tr" tone="light" />
          <CornerOrnament position="bl" tone="light" />
          <CornerOrnament position="br" tone="light" />

          <p className="font-display text-[11px] font-semibold tracking-[0.32em] text-gold-muted uppercase sm:text-xs">
            Sacred Supplication
          </p>

          <p
            dir="rtl"
            lang="ar"
            className="mt-6 font-arabic text-2xl leading-[1.95] text-cream sm:text-4xl sm:leading-[1.9] md:text-[2.65rem]"
          >
            {ARABIC_TEXTS.blessingDua}
          </p>

          <GoldDivider tone="light" className="my-7 sm:my-8" />

          <blockquote className="mx-auto max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/95 sm:text-2xl">
            &ldquo;{ARABIC_TEXTS.blessingTranslation}&rdquo;
          </blockquote>
        </div>
      </motion.div>
    </section>
  );
}
