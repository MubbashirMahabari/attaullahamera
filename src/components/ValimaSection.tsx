"use client";

import { WEDDING_EVENTS } from "@/lib/constants";
import { EventCeremonyCard } from "./EventCeremonyCard";

export function ValimaSection() {
  return <EventCeremonyCard event={WEDDING_EVENTS.valima} variant="burgundy" />;
}
