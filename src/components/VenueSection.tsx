"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import { WEDDING_EVENTS, type WeddingEvent } from "@/lib/constants";
import {
  CornerOrnament,
  CrystalSheenOverlay,
  SectionHeading,
} from "./StationeryOrnaments";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface VenueCardProps {
  event: WeddingEvent;
  index: number;
}

function VenueCard({ event, index }: VenueCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: EASE_LUXURY }}
      className="group stationery-card-shadow flex h-full flex-col justify-between border border-gold/75 bg-ivory p-2 sm:p-2.5"
    >
      <div className="relative flex h-full flex-col justify-between overflow-hidden border border-burgundy/20 px-4 pt-10 pb-10 sm:px-8 sm:pt-11 sm:pb-11">
        <CrystalSheenOverlay mode="hover" tone="ivory" />
        <CornerOrnament position="tl" />
        <CornerOrnament position="br" />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/45 pb-3.5">
            <span className="font-display text-[11px] font-semibold tracking-[0.22em] text-burgundy uppercase sm:tracking-[0.26em]">
              {event.title}
            </span>
            <span className="font-serif text-sm italic text-ink-muted">
              {event.hijriDate}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-semibold text-burgundy sm:text-2xl">
            {event.venue}
          </h3>
          <p className="mt-1.5 flex items-start gap-2 font-serif text-base leading-relaxed text-ink sm:text-lg">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{event.location}</span>
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted sm:text-base">
            <span className="inline-flex items-center gap-1.5 font-serif">
              <Calendar className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {event.dateDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5 font-serif">
              <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {event.timeDisplay}
            </span>
          </div>
        </div>

        {/* Full-Bleed Responsive Map Preview */}
        <div className="mt-6 space-y-4">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open Google Maps for ${event.venue}, ${event.location}`}
            className="group/map relative block w-full overflow-hidden border border-gold/75 bg-cream pt-[62.5%]"
          >
            <Image
              src={event.mapImage}
              alt={`Map location of ${event.venue}, ${event.location}`}
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover transition-transform duration-500 group-hover/map:scale-[1.02]"
            />
          </a>

          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-burgundy bg-burgundy px-3.5 py-2.5 text-center font-display text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-wine sm:px-5 sm:text-xs sm:tracking-[0.18em]"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Open in Google Maps</span>
            <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function VenueSection() {
  const venues = [WEDDING_EVENTS.nikah, WEDDING_EVENTS.valima];

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="stationery-ivory-surface relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div id="venues-heading">
          <SectionHeading
            eyebrow="Locations & Directions"
            title="Venues & Travel Guide"
            subtitle="Kindly plan your journey to join us in Bhadravathi and Vijayapura."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {venues.map((event, index) => (
            <VenueCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
