"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { startTransition, useEffect, useState } from "react";
import { WEDDING_EVENTS, type WeddingEvent } from "@/lib/constants";
import { SectionHeading } from "./StationeryOrnaments";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: "upcoming" | "ongoing" | "completed";
}

function getCountdownParts(
  nowMs: number | null,
  startIso: string,
  durationHours = 4
): CountdownParts | null {
  if (nowMs === null) {
    return null;
  }
  const targetMs = Date.parse(startIso);
  const endMs = targetMs + durationHours * 60 * 60 * 1000;
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status: nowMs < endMs ? "ongoing" : "completed",
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, status: "upcoming" };
}

function padTwo(value: number): string {
  return value.toString().padStart(2, "0");
}

interface EventCountdownBoardProps {
  event: WeddingEvent;
  nowMs: number | null;
  isPrimary?: boolean;
}

function EventCountdownBoard({
  event,
  nowMs,
  isPrimary = false,
}: EventCountdownBoardProps) {
  const prefersReducedMotion = useReducedMotion();
  const parts = getCountdownParts(nowMs, event.isoStart);

  const units = [
    { label: "Days", value: parts ? padTwo(parts.days) : "--" },
    { label: "Hours", value: parts ? padTwo(parts.hours) : "--" },
    { label: "Minutes", value: parts ? padTwo(parts.minutes) : "--" },
    // { label: "Seconds", value: parts ? padTwo(parts.seconds) : "--" },
  ];

  const celebrationMessage =
    parts?.status === "ongoing"
      ? `Alhamdulillah — ${event.shortTitle} celebrations are currently underway! May Allah bless this gathering.`
      : `Alhamdulillah — The ${event.shortTitle} has been blessedly celebrated. Thank you for your prayers and presence.`;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`stationery-card-shadow relative border bg-ivory px-4 py-7 text-center sm:px-8 sm:py-9 ${
        isPrimary ? "border-burgundy/65" : "border-gold/75"
      }`}
    >
      <div className="pointer-events-none absolute inset-1.5 border border-gold/45" />

      <div className="relative">
        <p className="font-display text-[11px] font-semibold tracking-[0.26em] text-ink-muted uppercase">
          {event.dateDisplay} · {event.timeDisplay} (IST)
        </p>
        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.06em] text-burgundy sm:text-2xl">
          {event.title}
        </h3>

        {parts && parts.status !== "upcoming" ? (
          <div className="mt-6 border border-gold/65 bg-cream/75 px-5 py-6">
            <p className="font-serif text-lg italic leading-relaxed text-burgundy sm:text-xl">
              {celebrationMessage}
            </p>
          </div>
        ) : (
          <div
            aria-live="off"
            className={`mx-auto mt-6 grid gap-2 sm:gap-4 ${
              units.length === 3 ? "max-w-md grid-cols-3" : "max-w-xl grid-cols-4"
            }`}
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="crystal-facet-tile flex flex-col items-center justify-center border border-gold/75 px-1.5 py-3 sm:px-3 sm:py-5"
              >
                <div className="relative flex h-9 items-center justify-center overflow-hidden sm:h-12">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: 8, opacity: 0 }
                      }
                      animate={{ y: 0, opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { y: -8, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="font-display text-2xl font-semibold tabular-nums text-burgundy sm:text-4xl"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="mt-1 font-display text-[9px] font-semibold tracking-[0.14em] text-ink-muted uppercase sm:text-[11px] sm:tracking-[0.22em]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function CountdownTimer() {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setNowMs(Date.now());
    });
    const timer = window.setInterval(() => {
      startTransition(() => {
        setNowMs(Date.now());
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="stationery-cream-surface relative overflow-hidden border-y border-gold/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div id="countdown-heading">
          <SectionHeading
            eyebrow="Counting The Moments"
            title="Countdown to the Blessed Occasions"
            subtitle="Time remaining until we gather in prayer and celebration (Asia/Kolkata)."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <EventCountdownBoard
            event={WEDDING_EVENTS.nikah}
            nowMs={nowMs}
            isPrimary
          />
          <EventCountdownBoard
            event={WEDDING_EVENTS.valima}
            nowMs={nowMs}
          />
        </div>
      </div>
    </section>
  );
}
