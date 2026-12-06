"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FAMILY_INVITATION } from "@/lib/constants";
import { CornerOrnament, CrystalSheenOverlay, GoldDivider } from "./StationeryOrnaments";

export function FamilySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="family"
      aria-label="Family Invitation"
      className="stationery-cream-surface relative overflow-hidden border-t border-gold/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="stationery-card-shadow relative mx-auto max-w-4xl border border-burgundy/65 bg-ivory p-2 sm:p-3"
      >
        <div className="relative overflow-hidden border border-gold/80 px-5 py-12 text-center sm:px-12 sm:py-16">
          <CrystalSheenOverlay mode="ambient" tone="ivory" />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <p className="font-display text-xs font-semibold tracking-[0.3em] text-ink-muted uppercase sm:text-sm">
            {FAMILY_INVITATION.eyebrow}
          </p>

          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[0.08em] text-burgundy uppercase sm:text-3xl md:text-4xl">
            {FAMILY_INVITATION.familyName}
          </h2>

          <GoldDivider className="my-7" />

          <p className="mx-auto max-w-2xl font-serif text-lg italic leading-relaxed text-ink sm:text-xl md:text-[1.35rem]">
            &ldquo;{FAMILY_INVITATION.closingMessage}&rdquo;
          </p>
        </div>
      </motion.div>
    </section>
  );
}
