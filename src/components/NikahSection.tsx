"use client";

import { WEDDING_EVENTS } from "@/lib/constants";
import { EventCeremonyCard } from "./EventCeremonyCard";

export function NikahSection() {
  return <EventCeremonyCard event={WEDDING_EVENTS.nikah} variant="ivory" />;
}
