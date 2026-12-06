import fs from "node:fs";
import path from "node:path";
import { CountdownTimer } from "@/components/CountdownTimer";
import { CoupleSection } from "@/components/CoupleSection";
import { FamilySection } from "@/components/FamilySection";
import { FloatingDecorations } from "@/components/FloatingDecorations";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { IslamicBlessing } from "@/components/IslamicBlessing";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MusicControl } from "@/components/MusicControl";
import { Navigation } from "@/components/Navigation";
import { NikahSection } from "@/components/NikahSection";
import { QuranVerseSection } from "@/components/QuranVerseSection";
import { ShareInvitation } from "@/components/ShareInvitation";
import { SectionHeading } from "@/components/StationeryOrnaments";
import { ValimaSection } from "@/components/ValimaSection";
import { VenueSection } from "@/components/VenueSection";
import {
  BACKGROUND_AUDIO,
  SITE_METADATA,
  WEDDING_EVENTS,
} from "@/lib/constants";

function resolveCustomLocalAudioSrc(): string | null {
  const musicDir = path.join(process.cwd(), "public", "music");
  if (!fs.existsSync(musicDir)) {
    return null;
  }

  for (const filename of BACKGROUND_AUDIO.preferredFilenames) {
    if (fs.existsSync(path.join(musicDir, filename))) {
      return `/music/${filename}`;
    }
  }

  const customAudio = fs
    .readdirSync(musicDir)
    .find(
      (file) =>
        file !== "wedding-ambience.wav" &&
        /\.(mp3|m4a|ogg|wav|aac)$/i.test(file)
    );

  return customAudio ? `/music/${customAudio}` : null;
}

export default function HomePage() {
  const customLocalAudioSrc = resolveCustomLocalAudioSrc();
  const weddingJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Event",
        name: "Nikah Ceremony - Mohammed Attaulla & Amera Hiba Shadmani",
        startDate: WEDDING_EVENTS.nikah.isoStart,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          name: WEDDING_EVENTS.nikah.venue,
          address: WEDDING_EVENTS.nikah.location,
        },
        description: WEDDING_EVENTS.nikah.description,
        image: `${SITE_METADATA.siteUrl}${SITE_METADATA.ogImage}`,
      },
      {
        "@type": "Event",
        name: "Valima Reception - Mohammed Attaulla & Amera Hiba Shadmani",
        startDate: WEDDING_EVENTS.valima.isoStart,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          name: WEDDING_EVENTS.valima.venue,
          address: WEDDING_EVENTS.valima.location,
        },
        description: WEDDING_EVENTS.valima.description,
        image: `${SITE_METADATA.siteUrl}${SITE_METADATA.ogImage}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(weddingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LoadingScreen />
      <FloatingDecorations />
      <Navigation />

      <main id="main-content" className="relative z-20">
        <HeroSection />
        <QuranVerseSection />
        <CoupleSection />
        <IslamicBlessing />

        <section
          id="ceremonies"
          aria-labelledby="ceremonies-heading"
          className="stationery-ivory-surface relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <div id="ceremonies-heading">
              <SectionHeading
                eyebrow="Ceremony Schedule"
                title="Nikah & Valima Ceremonies"
                subtitle="Your presence and heartfelt duas are sincerely requested at both blessed gatherings."
              />
            </div>

            <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
              <NikahSection />
              <ValimaSection />
            </div>
          </div>
        </section>

        <CountdownTimer />
        <VenueSection />
        <FamilySection />
        <ShareInvitation />
      </main>

      <Footer />
      <MusicControl
        customAudioSrc={customLocalAudioSrc ?? undefined}
        fallbackAudioSrc={BACKGROUND_AUDIO.fallbackSrc}
        youtubeVideoId={BACKGROUND_AUDIO.youtubeVideoId}
        trackTitle={BACKGROUND_AUDIO.trackTitle}
      />
    </>
  );
}
