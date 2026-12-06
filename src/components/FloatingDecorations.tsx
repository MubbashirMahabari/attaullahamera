"use client";

import { motion, useReducedMotion } from "framer-motion";

interface CrystalGlint {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  kind: "star" | "prism";
}

const CRYSTAL_GLINTS: CrystalGlint[] = [
  { id: 1, left: "5%", top: "14%", size: 16, duration: 8.5, delay: 0, driftX: 6, driftY: -18, kind: "star" },
  { id: 2, left: "14%", top: "64%", size: 12, duration: 10.5, delay: 1.2, driftX: -5, driftY: -16, kind: "prism" },
  { id: 3, left: "88%", top: "16%", size: 17, duration: 9.2, delay: 0.6, driftX: -7, driftY: -20, kind: "star" },
  { id: 4, left: "92%", top: "72%", size: 13, duration: 11.4, delay: 2.0, driftX: 5, driftY: -16, kind: "prism" },
  { id: 5, left: "48%", top: "10%", size: 12, duration: 12.2, delay: 1.0, driftX: 4, driftY: -12, kind: "star" },
  { id: 6, left: "24%", top: "32%", size: 11, duration: 9.8, delay: 2.6, driftX: -6, driftY: -15, kind: "prism" },
  { id: 7, left: "78%", top: "46%", size: 15, duration: 10.6, delay: 0.3, driftX: 6, driftY: -17, kind: "star" },
  { id: 8, left: "9%", top: "42%", size: 11, duration: 11.2, delay: 3.1, driftX: 4, driftY: -14, kind: "prism" },
  { id: 9, left: "89%", top: "38%", size: 12, duration: 9.5, delay: 1.8, driftX: -5, driftY: -15, kind: "star" },
  { id: 10, left: "34%", top: "82%", size: 13, duration: 11.8, delay: 0.9, driftX: 5, driftY: -14, kind: "star" },
  { id: 11, left: "66%", top: "80%", size: 11, duration: 10.1, delay: 2.4, driftX: -6, driftY: -16, kind: "prism" },
  { id: 12, left: "62%", top: "24%", size: 10, duration: 12.6, delay: 1.5, driftX: 4, driftY: -12, kind: "prism" },
  { id: 13, left: "38%", top: "52%", size: 10, duration: 13.0, delay: 3.5, driftX: -4, driftY: -12, kind: "star" },
  { id: 14, left: "72%", top: "63%", size: 12, duration: 9.9, delay: 2.2, driftX: 5, driftY: -15, kind: "star" },
];

export function FloatingDecorations() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="print-hidden pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {CRYSTAL_GLINTS.map((glint) => (
        <motion.div
          key={glint.id}
          style={{
            left: glint.left,
            top: glint.top,
            width: glint.size,
            height: glint.size,
          }}
          initial={{ opacity: 0.32 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.3 }
              : {
                  x: [0, glint.driftX, 0],
                  y: [0, glint.driftY, 0],
                  opacity: [0.22, 0.85, 0.22],
                  scale: [0.85, 1.18, 0.85],
                  rotate: glint.kind === "prism" ? [0, 38, 0] : [0, 15, 0],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: glint.duration,
                  delay: glint.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="absolute drop-shadow-[0_0_7px_rgba(197,164,109,0.55)]"
        >
          {glint.kind === "star" ? (
            <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
              <path
                d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7Z"
                fill="rgba(255, 253, 245, 0.88)"
                stroke="#C5A46D"
                strokeWidth="1.05"
              />
              <circle cx="12" cy="12" r="1.6" fill="#C5A46D" fillOpacity="0.65" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
              <path d="M12 2L20 12L12 12Z" fill="rgba(255, 255, 255, 0.88)" />
              <path d="M12 2L4 12L12 12Z" fill="rgba(217, 196, 155, 0.55)" />
              <path d="M4 12L12 22L12 12Z" fill="rgba(255, 253, 245, 0.78)" />
              <path d="M20 12L12 22L12 12Z" fill="rgba(197, 164, 109, 0.45)" />
              <path
                d="M12 2L20 12L12 22L4 12Z"
                stroke="#C5A46D"
                strokeWidth="1.05"
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
