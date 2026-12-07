"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronsDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ARABIC_TEXTS } from "@/lib/constants";

const SPLASH_DURATION_MS = 3000;

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const touchStartYRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    const duration = prefersReducedMotion ? 250 : SPLASH_DURATION_MS;
    const timer = window.setTimeout(dismiss, duration);
    return () => window.clearTimeout(timer);
  }, [dismiss, prefersReducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown" ||
        event.key === "PageDown"
      ) {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss, visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quranic Blessing Splash Screen"
          onClick={dismiss}
          onWheel={() => dismiss()}
          onTouchStart={(e) => {
            touchStartYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchMove={(e) => {
            const startY = touchStartYRef.current;
            const currentY = e.touches[0]?.clientY;
            if (startY !== null && currentY !== undefined && Math.abs(startY - currentY) > 10) {
              dismiss();
            }
          }}
          initial={false}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(36, 10, 17, 0.36) 0%, rgba(30, 8, 14, 0.48) 38%, rgba(22, 5, 10, 0.84) 56%, rgba(16, 4, 8, 0.95) 76%, rgba(12, 3, 6, 0.99) 100%)",
          }}
          className="print-hidden fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-end px-5 pt-16 pb-6 text-center select-none sm:px-8 sm:pb-10"
        >
          <div className="mx-auto flex w-full max-w-lg flex-col items-center">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-base text-gold-muted/95 drop-shadow-[0_2px_10px_rgba(12,3,6,0.9)] sm:text-lg"
            >
              {ARABIC_TEXTS.bismillah}
            </p>

            <p
              dir="rtl"
              lang="ar"
              className="mt-2 font-arabic text-xl leading-[1.8] text-ivory drop-shadow-[0_2px_12px_rgba(12,3,6,0.95)] sm:text-2xl md:text-3xl"
            >
              {ARABIC_TEXTS.quranVerseArabic}{" "}
              <span className="inline-block text-gold-muted" aria-label="Verse 8">
                ﴿{ARABIC_TEXTS.quranVerseNumber}﴾
              </span>
            </p>

            <blockquote className="mt-2 max-w-md font-serif text-base italic leading-relaxed text-ivory/95 drop-shadow-[0_2px_8px_rgba(12,3,6,0.95)] sm:text-lg">
              &ldquo;{ARABIC_TEXTS.quranVerseTranslation}&rdquo;
            </blockquote>

            <p className="mt-1.5 font-display text-[10px] font-semibold tracking-[0.26em] text-gold-muted uppercase drop-shadow-[0_1px_6px_rgba(12,3,6,0.9)] sm:text-[11px]">
              &mdash; Quran [78:8]
            </p>

            <p className="mt-4 flex flex-wrap items-center justify-center gap-2 font-display text-xl font-bold tracking-[0.04em] text-ivory drop-shadow-[0_2px_12px_rgba(12,3,6,0.95)] sm:text-2xl">
              <span>Attaulla</span>
              <span className="text-sm text-gold sm:text-base" aria-hidden="true">
                ✦
              </span>
              <span>Amera</span>
            </p>

            <p className="mt-1 font-serif text-xs italic tracking-wide text-gold-muted/95 drop-shadow-[0_1px_8px_rgba(12,3,6,0.95)] sm:text-sm">
              Nikah - 20 Dec 2026 &nbsp;|&nbsp; Valima - 22 Dec 2026
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                dismiss();
              }}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer flex-col items-center gap-1.5 px-4 py-1.5 text-gold-muted transition-colors hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-muted"
              aria-label="Scroll or tap to explore invitation"
            >
              <span className="font-display text-[10px] font-semibold tracking-[0.34em] uppercase drop-shadow-[0_1px_6px_rgba(12,3,6,0.95)] sm:text-[11px]">
                Scroll To Explore
              </span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ChevronsDown className="h-4 w-4 text-gold" aria-hidden="true" />
              </motion.span>
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
