import Link from "next/link";
import { CornerOrnament, GoldDivider } from "@/components/StationeryOrnaments";
import { ARABIC_TEXTS } from "@/lib/constants";

export default function NotFound() {
  return (
    <main className="stationery-ivory-surface flex min-h-screen items-center justify-center px-4 py-16">
      <div className="stationery-card-shadow relative w-full max-w-lg border border-burgundy/70 bg-ivory p-2.5 text-center">
        <div className="relative border border-gold/80 px-6 py-12 sm:px-10">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-xl text-burgundy sm:text-2xl"
          >
            {ARABIC_TEXTS.bismillah}
          </p>
          <p className="mt-4 font-display text-xs font-semibold tracking-[0.28em] text-ink-muted uppercase">
            404 · Page Not Found
          </p>
          <h1 className="mt-2 font-display text-2xl font-medium text-burgundy sm:text-3xl">
            Invitation Page Not Found
          </h1>
          <GoldDivider className="my-5" animated={false} />
          <p className="font-serif text-lg leading-relaxed text-ink-muted">
            The requested link could not be found. Return to the main wedding invitation for Mohammed Attaulla &amp; Amera Hiba Shadmani.
          </p>

          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-burgundy bg-burgundy px-7 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-wine"
            >
              Open Wedding Invitation
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
