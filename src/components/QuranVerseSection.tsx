"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ARABIC_TEXTS } from "@/lib/constants";
import {
  CornerOrnament,
  CrystalSheenOverlay,
  GoldDivider,
} from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function QuranVerseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="quran"
      aria-labelledby="quran-verse-heading"
      className="stationery-cream-surface relative overflow-hidden border-t border-gold/30 px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div
        aria-hidden="true"
        className="diamond-lattice-overlay pointer-events-none absolute inset-0 opacity-45"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EASE_LUXURY }}
        className="stationery-card-shadow relative z-20 mx-auto max-w-3xl border border-burgundy/60 bg-ivory/95 p-2 sm:p-2.5"
      >
        <div className="relative overflow-hidden border border-gold/80 px-5 py-10 text-center sm:px-12 sm:py-14">
          <CrystalSheenOverlay mode="ambient" tone="ivory" />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <h2
            id="quran-verse-heading"
            className="font-display text-[11px] font-semibold tracking-[0.3em] text-ink-muted uppercase sm:text-xs"
          >
            {ARABIC_TEXTS.quranVerseSurah}
          </h2>

          <p
            dir="rtl"
            lang="ar"
            className="mt-5 font-arabic text-3xl leading-[1.9] text-burgundy sm:text-4xl md:text-[2.75rem]"
          >
            {ARABIC_TEXTS.quranVerseArabic}{" "}
            <span className="inline-block text-gold" aria-label="Verse 8">
              ﴿{ARABIC_TEXTS.quranVerseNumber}﴾
            </span>
          </p>

          <GoldDivider className="my-6 sm:my-7" />

          <blockquote className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
            &ldquo;{ARABIC_TEXTS.quranVerseTranslation}&rdquo;
          </blockquote>

          <p className="mt-3 font-display text-sm font-medium tracking-[0.14em] text-burgundy sm:text-base">
            {ARABIC_TEXTS.quranVerseReference}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
