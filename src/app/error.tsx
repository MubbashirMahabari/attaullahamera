"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CornerOrnament, GoldDivider } from "@/components/StationeryOrnaments";

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Wedding invitation route error:", error);
  }, [error]);

  return (
    <main className="stationery-ivory-surface flex min-h-screen items-center justify-center px-4 py-16">
      <div className="stationery-card-shadow relative w-full max-w-lg border border-burgundy/70 bg-ivory p-2.5 text-center">
        <div className="relative border border-gold/80 px-6 py-12 sm:px-10">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <p className="font-display text-xs font-semibold tracking-[0.28em] text-ink-muted uppercase">
            Temporary Interruption
          </p>
          <h1 className="mt-2 font-display text-2xl font-medium text-burgundy sm:text-3xl">
            Unable to Load Invitation
          </h1>
          <GoldDivider className="my-5" animated={false} />
          <p className="font-serif text-lg leading-relaxed text-ink-muted">
            Please try refreshing the invitation card or returning to the main page.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => retry()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border border-burgundy bg-burgundy px-6 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-wine"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-gold bg-cream/75 px-6 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-burgundy uppercase transition-colors hover:border-burgundy"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
