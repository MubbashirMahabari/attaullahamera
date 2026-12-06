import { WEDDING_EVENTS, type WeddingEvent } from "./constants";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function formatVEvent(event: WeddingEvent): string {
  const fullLocation = `${event.venue}, ${event.location}`;
  const summary = `${event.title} - Mohammed Attaulla & Amera Hiba Shadmani`;

  return [
    "BEGIN:VEVENT",
    `UID:${event.id}-attaulla-amera-2026@nikah-valima`,
    "DTSTAMP:20261206T000000Z",
    `DTSTART:${event.icsStartUtc}`,
    `DTEND:${event.icsEndUtc}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(fullLocation)}`,
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "END:VEVENT",
  ].join("\r\n");
}

export function generateIcsContent(events: WeddingEvent[]): string {
  const vevents = events.map(formatVEvent).join("\r\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Attaulla & Amera//Islamic Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Mohammed Attaulla & Amera Hiba Shadmani Wedding",
    "X-WR-TIMEZONE:Asia/Kolkata",
    vevents,
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(
  target: "nikah" | "valima" | "all",
  filename?: string
): void {
  const events =
    target === "all"
      ? [WEDDING_EVENTS.nikah, WEDDING_EVENTS.valima]
      : [WEDDING_EVENTS[target]];

  const content = generateIcsContent(events);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download =
    filename ??
    (target === "all"
      ? "Attaulla-Amera-Nikah-and-Valima.ics"
      : target === "nikah"
        ? "Attaulla-Amera-Nikah-20-Dec-2026.ics"
        : "Attaulla-Amera-Valima-22-Dec-2026.ics");

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
