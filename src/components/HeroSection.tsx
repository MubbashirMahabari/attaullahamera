"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { COUPLE_INFO, HERO_INVITATION } from "@/lib/constants";
import { CornerOrnament, CrystalSheenOverlay, GoldDivider } from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const itemAnimation = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: EASE_LUXURY },
        };

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation"
      className="stationery-ivory-surface relative flex min-h-[100svh] items-center justify-center overflow-hidden px-3.5 pt-20 pb-8 sm:px-6 sm:pt-22 sm:pb-8 lg:px-10"
    >
      {/* Subtle Islamic geometric diamond background lattice */}
      <div
        aria-hidden="true"
        className="diamond-lattice-overlay pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,253,245,0.22)_0%,rgba(247,240,227,0.78)_100%)]"
      />

      {/* Printed Stationery Invitation Card */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.975, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, ease: EASE_LUXURY }}
        className="stationery-card-shadow relative z-20 w-full max-w-4xl border border-burgundy/75 bg-ivory/95 p-2 sm:p-2.5"
      >
        {/* Inner champagne-gold hairline stationery frame */}
        <div className="relative overflow-hidden border border-gold/80 px-4 py-7 text-center sm:px-10 sm:py-8 md:px-14 md:py-8">
          <CrystalSheenOverlay mode="ambient" tone="ivory" />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          {/* Bismillah */}
          <motion.p
            {...itemAnimation(0.15)}
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl leading-relaxed text-burgundy sm:text-3xl md:text-[2rem]"
          >
            {HERO_INVITATION.bismillah}
          </motion.p>

          <motion.p
            {...itemAnimation(0.25)}
            className="mt-1.5 font-serif text-base italic tracking-wide text-ink-muted sm:text-lg"
          >
            {HERO_INVITATION.subBlessing}
          </motion.p>

          {/* Valima Ceremony Engraved Banner */}
          

          {/* Parents & Invitation Lead-In */}
          <motion.div
            {...itemAnimation(0.45)}
            className="mx-auto mt-4 max-w-2xl space-y-1.5 sm:mt-5"
          >
            <p className="font-display text-base font-medium tracking-[0.03em] text-ink sm:text-xl">
              {HERO_INVITATION.hostsLine}
            </p>
            <p className="font-serif text-base leading-relaxed text-ink-muted sm:text-lg">
              {HERO_INVITATION.solicitLine}
            </p>
          </motion.div>

          {/* Couple Names — Primary Visual Focus */}
          <motion.div {...itemAnimation(0.58)} className="mt-5 sm:mt-6">
            <h1 className="sr-only">
              Wedding Invitation of Mohammed Attaulla and Amera Hiba Shadmani
            </h1>

            {/* Groom */}
            <div className="space-y-0.5">
              <p
                className="font-script text-[clamp(2.25rem,7vw,4rem)] leading-[1.15] text-wine"
                aria-label={COUPLE_INFO.groom.uppercaseName}
              >
                {COUPLE_INFO.groom.displayName}
              </p>
              {/* <p className="font-serif text-sm font-medium tracking-[0.14em] text-ink-muted sm:text-base">
                {COUPLE_INFO.groom.qualification}
              </p> */}
            </div>

            {/* WITH Connector */}
            <div className="my-2.5 flex items-center justify-center gap-4 sm:my-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold sm:w-20" />
              <span className="crystal-facet-tile border border-gold/75 px-4 py-0.5 font-display text-[11px] font-semibold tracking-[0.34em] text-burgundy uppercase sm:text-xs">
                {HERO_INVITATION.connector}
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold sm:w-20" />
            </div>

            {/* Bride */}
            <div className="space-y-0.5">
              <p
                className="font-script text-[clamp(2.25rem,7vw,4rem)] leading-[1.15] text-wine"
                aria-label={COUPLE_INFO.bride.uppercaseName}
              >
                {COUPLE_INFO.bride.displayName}
              </p>
              {/* <p className="font-serif text-sm font-medium tracking-[0.14em] text-ink-muted sm:text-base">
                {COUPLE_INFO.bride.qualification}
              </p> */}
            </div>
          </motion.div>

          <GoldDivider className="mt-5 sm:mt-6" animated={false} />

          {/* Summary Strip & Scroll Invitation Cue */}
          <motion.div {...itemAnimation(0.72)} className="mt-4 space-y-4 sm:mt-5">
            {/* <div className="flex flex-col items-center justify-center gap-1 font-serif text-sm tracking-[0.06em] text-ink sm:flex-row sm:gap-4 sm:text-base">
              <span>Nikah · Sunday, 20th December 2026</span>
              <span className="hidden text-gold sm:inline" aria-hidden="true">
                ✦
              </span>
              <span>Valima · Tuesday, 22nd December 2026</span>
            </div> */}

            <div>
              <a
                href="#couple"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/75 bg-cream/70 px-6 py-2 font-display text-xs font-medium tracking-[0.2em] text-burgundy uppercase transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
              >
                <span>View Invitation Details</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
