"use client";

import { motion, useReducedMotion } from "framer-motion";

interface CornerOrnamentProps {
  position: "tl" | "tr" | "bl" | "br";
  tone?: "gold" | "burgundy" | "light";
  className?: string;
}

const POSITION_CLASSES: Record<CornerOrnamentProps["position"], string> = {
  tl: "top-2.5 left-2.5 sm:top-3.5 sm:left-3.5",
  tr: "top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 -scale-x-100",
  bl: "bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 -scale-y-100",
  br: "bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 -scale-100",
};

export function CornerOrnament({
  position,
  tone = "gold",
  className = "",
}: CornerOrnamentProps) {
  const primaryStroke =
    tone === "light" ? "#D9C49B" : tone === "burgundy" ? "#702334" : "#702334";
  const accentStroke = tone === "light" ? "#FFFDF5" : "#C5A46D";
  const facetLight = tone === "light" ? "rgba(255,253,245,0.34)" : "rgba(255,255,255,0.85)";
  const facetShade = tone === "light" ? "rgba(217,196,155,0.22)" : "rgba(197,164,109,0.28)";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none absolute h-8 w-8 sm:h-11 sm:w-11 ${POSITION_CLASSES[position]} ${className}`}
    >
      <path
        d="M2 42V2H42"
        stroke={primaryStroke}
        strokeOpacity={tone === "light" ? 0.65 : 0.75}
        strokeWidth="1.25"
      />
      <path
        d="M8 32V8H32"
        stroke={accentStroke}
        strokeOpacity={0.85}
        strokeWidth="0.9"
      />
      <path
        d="M2 2L15 15"
        stroke={accentStroke}
        strokeOpacity={0.7}
        strokeWidth="0.85"
      />
      {/* Beveled crystal-cut diamond jewel */}
      <path d="M15 9L21 15L15 15Z" fill={facetLight} />
      <path d="M15 9L9 15L15 15Z" fill={facetShade} />
      <path d="M9 15L15 21L15 15Z" fill={facetLight} />
      <path d="M21 15L15 21L15 15Z" fill={facetShade} />
      <path
        d="M15 9L21 15L15 21L9 15Z"
        stroke={accentStroke}
        strokeWidth="1"
      />
      <circle cx="15" cy="15" r="1.2" fill={tone === "light" ? "#FFFDF5" : "#702334"} />
    </svg>
  );
}

interface CrystalSheenOverlayProps {
  mode?: "ambient" | "hover";
  tone?: "ivory" | "burgundy";
}

/**
 * Subtle oblique pearlescent crystal sheen gliding across stationery cards.
 */
export function CrystalSheenOverlay({
  mode = "hover",
  tone = "ivory",
}: CrystalSheenOverlayProps) {
  const beamGradient =
    tone === "burgundy"
      ? "bg-gradient-to-r from-transparent via-gold-muted/20 to-transparent"
      : "bg-gradient-to-r from-transparent via-white/55 to-transparent";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={`absolute inset-y-0 left-0 w-1/3 ${beamGradient} ${
          mode === "ambient" ? "crystal-sweep-beam" : "crystal-hover-beam"
        }`}
      />
    </div>
  );
}

interface GoldDividerProps {
  tone?: "gold" | "light";
  animated?: boolean;
  className?: string;
}

export function GoldDivider({
  tone = "gold",
  animated = true,
  className = "",
}: GoldDividerProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;
  const strokeColor = tone === "light" ? "#D9C49B" : "#C5A46D";
  const centerFill = tone === "light" ? "#FFFDF5" : "#702334";
  const crystalHighlight =
    tone === "light" ? "rgba(255,253,245,0.32)" : "rgba(255,255,255,0.85)";
  const crystalFacet =
    tone === "light" ? "rgba(217,196,155,0.22)" : "rgba(197,164,109,0.25)";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}
    >
      <motion.span
        initial={shouldAnimate ? { scaleX: 0, opacity: 0 } : false}
        whileInView={shouldAnimate ? { scaleX: 1, opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-14 origin-right sm:w-24 ${
          tone === "light"
            ? "bg-gradient-to-r from-transparent via-gold-muted/80 to-gold-muted"
            : "bg-gradient-to-r from-transparent via-gold/75 to-gold"
        }`}
      />
      <motion.svg
        initial={shouldAnimate ? { scale: 0.7, rotate: -45, opacity: 0 } : false}
        whileInView={shouldAnimate ? { scale: 1, rotate: 0, opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 drop-shadow-[0_0_6px_rgba(197,164,109,0.38)]"
      >
        {/* Crystal-cut starlight facets */}
        <path d="M12 2L14.8 9.2L12 12Z" fill={crystalHighlight} />
        <path d="M12 2L9.2 9.2L12 12Z" fill={crystalFacet} />
        <path d="M22 12L14.8 14.8L12 12Z" fill={crystalFacet} />
        <path d="M2 12L9.2 9.2L12 12Z" fill={crystalHighlight} />
        <path d="M12 22L14.8 14.8L12 12Z" fill={crystalHighlight} />
        <path d="M12 22L9.2 14.8L12 12Z" fill={crystalFacet} />
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="12" cy="12" r="2.1" fill={centerFill} />
      </motion.svg>
      <motion.span
        initial={shouldAnimate ? { scaleX: 0, opacity: 0 } : false}
        whileInView={shouldAnimate ? { scaleX: 1, opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-14 origin-left sm:w-24 ${
          tone === "light"
            ? "bg-gradient-to-l from-transparent via-gold-muted/80 to-gold-muted"
            : "bg-gradient-to-l from-transparent via-gold/75 to-gold"
        }`}
      />
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "default" | "light";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "default",
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl text-center"
    >
      <p
        className={`font-display text-[11px] font-semibold tracking-[0.28em] uppercase sm:text-xs ${
          tone === "light" ? "text-gold-muted" : "text-ink-muted"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-display text-2xl font-medium tracking-[0.04em] sm:text-3xl md:text-4xl ${
          tone === "light" ? "text-ivory" : "text-burgundy"
        }`}
      >
        {title}
      </h2>
      <GoldDivider tone={tone === "light" ? "light" : "gold"} className="mt-4" />
      {subtitle ? (
        <p
          className={`mt-4 font-serif text-base leading-relaxed sm:text-lg ${
            tone === "light" ? "text-gold-muted/90" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
