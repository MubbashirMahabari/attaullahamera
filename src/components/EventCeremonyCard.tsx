"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, ExternalLink, MapPin } from "lucide-react";
import { downloadIcsFile } from "@/lib/calendar";
import type { WeddingEvent } from "@/lib/constants";
import { CornerOrnament, CrystalSheenOverlay } from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EventCeremonyCardProps {
  event: WeddingEvent;
  variant: "ivory" | "burgundy";
}

export function EventCeremonyCard({ event, variant }: EventCeremonyCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isBurgundy = variant === "burgundy";

  return (
    <motion.article
      id={event.id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: EASE_LUXURY }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      className={`group relative flex h-full flex-col p-2 transition-shadow duration-300 sm:p-2.5 ${
        isBurgundy
          ? "burgundy-card-shadow border border-gold/65 bg-gradient-to-b from-burgundy via-burgundy to-wine text-ivory"
          : "stationery-card-shadow border border-burgundy/65 bg-ivory text-ink"
      }`}
    >
      <div
        className={`relative flex h-full flex-col justify-between overflow-hidden border px-5 py-8 text-center sm:px-8 sm:py-10 ${
          isBurgundy ? "border-gold/45" : "border-gold/80"
        }`}
      >
        <CrystalSheenOverlay
          mode="hover"
          tone={isBurgundy ? "burgundy" : "ivory"}
        />
        <CornerOrnament position="tl" tone={isBurgundy ? "light" : "gold"} />
        <CornerOrnament position="tr" tone={isBurgundy ? "light" : "gold"} />
        <CornerOrnament position="bl" tone={isBurgundy ? "light" : "gold"} />
        <CornerOrnament position="br" tone={isBurgundy ? "light" : "gold"} />

        {/* Top Header */}
        <div>
          <p
            className={`font-display text-[11px] font-semibold tracking-[0.28em] uppercase ${
              isBurgundy ? "text-gold-muted" : "text-ink-muted"
            }`}
          >
            {event.id === "nikah" ? "Sacred Solemnization" : "Wedding Feast"}
          </p>

          <h3
            className={`mt-2 font-display text-2xl font-semibold tracking-[0.08em] uppercase sm:text-[1.85rem] ${
              isBurgundy ? "text-gold-muted" : "text-burgundy"
            }`}
          >
            {event.title}
          </h3>

          {/* Gold date separator */}
          <div className="my-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span
              className={`h-px w-14 ${
                isBurgundy
                  ? "bg-gradient-to-r from-transparent to-gold-muted/80"
                  : "bg-gradient-to-r from-transparent to-gold"
              }`}
            />
            <span
              className={`h-2 w-2 rotate-45 border ${
                isBurgundy ? "border-gold-muted bg-wine" : "border-gold bg-ivory"
              }`}
            />
            <span
              className={`h-px w-14 ${
                isBurgundy
                  ? "bg-gradient-to-l from-transparent to-gold-muted/80"
                  : "bg-gradient-to-l from-transparent to-gold"
              }`}
            />
          </div>
        </div>

        {/* Structured Schedule & Venue Info */}
        <div className="flex flex-1 flex-col justify-center space-y-4 py-2">
          <div
            className={`flex flex-col items-center gap-1 border-b pb-4 ${
              isBurgundy ? "border-gold/25" : "border-gold/35"
            }`}
          >
            <div className="flex items-center gap-2">
              <Calendar
                className={`h-4 w-4 shrink-0 ${
                  isBurgundy ? "text-gold-muted" : "text-gold"
                }`}
                aria-hidden="true"
              />
              <span className="font-display text-lg font-medium sm:text-xl">
                {event.dateDisplay}
              </span>
            </div>
            <p
              className={`font-serif text-base italic tracking-wide ${
                isBurgundy ? "text-gold-muted/90" : "text-burgundy"
              }`}
            >
              {event.hijriDate}
            </p>
          </div>

          <div
            className={`flex items-center justify-center gap-2 border-b pb-4 ${
              isBurgundy ? "border-gold/25" : "border-gold/35"
            }`}
          >
            <Clock
              className={`h-4 w-4 shrink-0 ${
                isBurgundy ? "text-gold-muted" : "text-gold"
              }`}
              aria-hidden="true"
            />
            <span className="font-serif text-lg font-medium sm:text-xl">
              {event.timeDisplay}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5 pt-1">
            <div className="flex items-center justify-center gap-2">
              <MapPin
                className={`h-4 w-4 shrink-0 ${
                  isBurgundy ? "text-gold-muted" : "text-burgundy"
                }`}
                aria-hidden="true"
              />
              <span
                className={`font-display text-lg font-semibold ${
                  isBurgundy ? "text-ivory" : "text-burgundy"
                }`}
              >
                {event.venue}
              </span>
            </div>
            <p
              className={`max-w-xs font-serif text-base leading-relaxed sm:text-lg ${
                isBurgundy ? "text-ivory/85" : "text-ink-muted"
              }`}
            >
              {event.location}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border px-4 py-2.5 text-center font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors sm:px-5 sm:text-xs sm:tracking-[0.16em] ${
              isBurgundy
                ? "border-gold-muted bg-gold text-wine hover:bg-ivory hover:text-wine"
                : "border-burgundy bg-burgundy text-ivory hover:bg-wine"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Get Directions</span>
            <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => downloadIcsFile(event.id)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-4 py-2.5 text-center font-display text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors sm:px-5 sm:text-xs sm:tracking-[0.16em] ${
              isBurgundy
                ? "border-gold-muted/70 text-gold-muted hover:border-ivory hover:bg-ivory/10 hover:text-ivory"
                : "border-gold text-burgundy hover:border-burgundy hover:bg-cream"
            }`}
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Save to Calendar</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
