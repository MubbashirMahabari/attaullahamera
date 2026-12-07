"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { COUPLE_INFO } from "@/lib/constants";
import { CornerOrnament, CrystalSheenOverlay, SectionHeading } from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialSealProps {
  initials: string;
  caption: string;
  photoSrc?: string;
  photoAlt?: string;
}

/**
 * Architectural monogram crest serving as a dignified placeholder frame
 * if couple photographs are added later — avoids artificial portraits.
 */
function EditorialMonogramSeal({
  initials,
  caption,
  photoSrc,
  photoAlt,
}: EditorialSealProps) {
  if (photoSrc) {
    return (
      <div className="relative mx-auto h-36 w-28 overflow-hidden border border-gold/75 bg-cream/65 p-1.5 sm:h-40 sm:w-32">
        <div className="relative h-full w-full overflow-hidden border border-burgundy/25">
          <Image
            src={photoSrc}
            alt={photoAlt ?? caption}
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={caption}
      className="relative mx-auto flex h-28 w-24 items-center justify-center border border-gold/75 bg-cream/65 p-1.5 sm:h-32 sm:w-28"
    >
      <div className="crystal-facet-tile relative flex h-full w-full flex-col items-center justify-center border border-burgundy/25">
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-gold"
        />
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-gold"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-gold"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-gold"
        />
        <span className="font-script text-2xl text-burgundy sm:text-[1.75rem]">
          {initials}
        </span>
        <span className="mt-1 h-px w-8 bg-gold/65" aria-hidden="true" />
        <span className="mt-1 font-display text-[9px] tracking-[0.22em] text-ink-muted uppercase">
          {caption}
        </span>
      </div>
    </div>
  );
}

export function CoupleSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="couple"
      aria-labelledby="couple-heading"
      className="stationery-ivory-surface relative overflow-hidden border-t border-gold/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div id="couple-heading">
          <SectionHeading
            eyebrow="A Sacred Union"
            title="The Groom & The Bride"
            subtitle="Two families united in faith, grace, and heartfelt prayers."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:mt-16 md:grid-cols-[1fr_auto_1fr] md:gap-6 lg:gap-10">
          {/* Groom Vertical Editorial Panel */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_LUXURY }}
            className="group stationery-card-shadow relative flex flex-col items-center justify-between overflow-hidden border border-gold/65 bg-ivory px-6 py-10 text-center sm:px-9 sm:py-12"
          >
            <CrystalSheenOverlay mode="hover" tone="ivory" />
            <CornerOrnament position="tl" />
            <CornerOrnament position="br" />

            <div className="w-full space-y-5">
              <p className="font-display text-[11px] font-semibold tracking-[0.3em] text-ink-muted uppercase">
                {COUPLE_INFO.groom.roleLabel}
              </p>

              <EditorialMonogramSeal initials="M · A" caption="Groom" />

              <div className="pt-1">
                <h3 className="font-display text-2xl font-semibold tracking-[0.06em] text-burgundy sm:text-[1.75rem]">
                  {COUPLE_INFO.groom.uppercaseName}
                </h3>
                <p className="mt-1.5 font-serif text-lg font-medium tracking-[0.08em] text-gold">
                  {COUPLE_INFO.groom.qualification}
                </p>
              </div>

              <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

              <p className="mx-auto max-w-xs font-serif text-lg leading-relaxed text-ink">
                {COUPLE_INFO.groom.parentage}
              </p>
            </div>

            <p className="mt-8 font-display text-[11px] tracking-[0.24em] text-ink-muted uppercase">
              {COUPLE_INFO.groom.origin}
            </p>
          </motion.article>

          {/* Ornamental Ampersand */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_LUXURY }}
            aria-hidden="true"
            className="flex flex-row items-center justify-center gap-4 py-1 md:flex-col md:gap-5 md:py-8"
          >
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold md:h-24 md:w-px md:bg-gradient-to-b" />
            <div className="crystal-facet-tile flex h-16 w-16 items-center justify-center rounded-full border border-gold/80 sm:h-20 sm:w-20">
              <span className="font-script text-4xl text-gold drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] sm:text-5xl">&amp;</span>
            </div>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold md:h-24 md:w-px md:bg-gradient-to-t" />
          </motion.div>

          {/* Bride Vertical Editorial Panel */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_LUXURY }}
            className="group stationery-card-shadow relative flex flex-col items-center justify-between overflow-hidden border border-gold/65 bg-ivory px-6 py-10 text-center sm:px-9 sm:py-12"
          >
            <CrystalSheenOverlay mode="hover" tone="ivory" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />

            <div className="w-full space-y-5">
              <p className="font-display text-[11px] font-semibold tracking-[0.3em] text-ink-muted uppercase">
                {COUPLE_INFO.bride.roleLabel}
              </p>

              <EditorialMonogramSeal initials="A · H" caption="Bride" />

              <div className="pt-1">
                <h3 className="font-display text-2xl font-semibold tracking-[0.06em] text-burgundy sm:text-[1.75rem]">
                  {COUPLE_INFO.bride.uppercaseName}
                </h3>
                <p className="mt-1.5 font-serif text-lg font-medium tracking-[0.08em] text-gold">
                  {COUPLE_INFO.bride.qualification}
                </p>
              </div>

              <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

              <p className="mx-auto max-w-xs font-serif text-lg leading-relaxed text-ink">
                {/* {COUPLE_INFO.bride.parentagePrefix} (
                <span
                  // dir="rtl"
                  // lang="ar"
                  className="font-arabic inline-block px-0.5 text-[1.08em] text-burgundy"
                >
                  {COUPLE_INFO.bride.parentageArabic}
                </span>
                ){COUPLE_INFO.bride.parentageSuffix} */}
                  {COUPLE_INFO.bride.parentagePrefix} ({COUPLE_INFO.bride.parentageArabic}) {COUPLE_INFO.bride.parentageSuffix} 

              </p>
            </div>

            <p className="mt-8 font-display text-[11px] tracking-[0.24em] text-ink-muted uppercase">
              {COUPLE_INFO.bride.origin}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
