"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ARABIC_TEXTS, COUPLE_INFO } from "@/lib/constants";
import {
  CornerOrnament,
  CrystalSheenOverlay,
  GoldDivider,
} from "./StationeryOrnaments";

const SPLASH_DURATION_MS = 3000;

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 250 : SPLASH_DURATION_MS;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quranic Blessing Splash Screen"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setVisible(false);
            }
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="print-hidden fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-wine/25 p-5 backdrop-blur-[3px] sm:p-8"
        >
          <motion.div
            initial={false}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="stationery-card-shadow relative z-10 w-full max-w-lg border border-burgundy/75 bg-ivory/96 p-2 sm:p-2.5"
          >
            <div className="relative overflow-hidden border border-gold/80 px-5 py-6 text-center sm:px-8 sm:py-9">
              <CrystalSheenOverlay mode="ambient" tone="ivory" />
              <CornerOrnament position="tl" />
              <CornerOrnament position="tr" />
              <CornerOrnament position="bl" />
              <CornerOrnament position="br" />

              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-base text-burgundy/85 sm:text-lg"
              >
                {ARABIC_TEXTS.bismillah}
              </p>

              <p className="mt-3.5 font-display text-[10px] font-semibold tracking-[0.26em] text-ink-muted uppercase sm:text-xs">
                {ARABIC_TEXTS.quranVerseSurah}
              </p>

              <p
                dir="rtl"
                lang="ar"
                className="mt-2.5 font-arabic text-2xl leading-[1.85] text-burgundy sm:text-3xl md:text-4xl"
              >
                {ARABIC_TEXTS.quranVerseArabic}{" "}
                <span className="inline-block text-gold" aria-label="Verse 8">
                  ﴿{ARABIC_TEXTS.quranVerseNumber}﴾
                </span>
              </p>

              <GoldDivider className="my-4 sm:my-5" animated={false} />

              <blockquote className="mx-auto max-w-md font-serif text-lg italic leading-relaxed text-ink sm:text-xl">
                &ldquo;{ARABIC_TEXTS.quranVerseTranslation}&rdquo;
              </blockquote>

              <p className="mt-1.5 font-display text-xs font-medium tracking-[0.14em] text-burgundy sm:text-sm">
                {ARABIC_TEXTS.quranVerseReference}
              </p>

              <p className="mt-4 font-script text-xl text-wine sm:text-2xl">
                {COUPLE_INFO.groom.displayName} &amp; {COUPLE_INFO.bride.displayName}
              </p>

              <div className="mt-5 flex flex-col items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setVisible(false)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-burgundy bg-burgundy px-7 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-wine"
                >
                  <span>Open Invitation</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {!prefersReducedMotion ? (
                  <div
                    aria-hidden="true"
                    className="h-0.5 w-36 overflow-hidden rounded-full bg-cream"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SPLASH_DURATION_MS / 3000,
                        ease: "linear",
                      }}
                      className="h-full w-full origin-left bg-gradient-to-r from-gold to-burgundy"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
