import {
  ARABIC_TEXTS,
  COUPLE_INFO,
  FAMILY_INVITATION,
  WEDDING_EVENTS,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/45 bg-wine px-4 pt-14 pb-20 text-center text-ivory sm:px-6 sm:pt-16 sm:pb-16">
      <div
        aria-hidden="true"
        className="star-lattice-overlay pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-xl text-gold-muted sm:text-2xl"
        >
          {ARABIC_TEXTS.bismillah}
        </p> */}

        <p className="mt-4 font-script text-3xl text-ivory sm:text-4xl">
          {COUPLE_INFO.groom.displayName}
        </p>
         <p className="mt-4 font-script text-3xl text-ivory sm:text-4xl">
          &amp;
        </p>
         <p className="mt-4 font-script text-3xl text-ivory sm:text-4xl">
          {COUPLE_INFO.bride.displayName}
        </p>

        <div className="mx-auto my-5 flex max-w-md items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="h-2 w-2 rotate-45 border border-gold-muted bg-burgundy" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p className="mt-6 font-display text-[11px] font-semibold tracking-[0.26em] text-gold-muted/85 uppercase">
          {FAMILY_INVITATION.eyebrow} · {FAMILY_INVITATION.familyName}
        </p>

        <p className="mt-4 font-serif text-sm tracking-wide text-ivory/65">
          © 2026 Mohammed Attaulla &amp; Amera Hiba Shadmani · Digital Wedding Invitation
        </p>
      </div>
    </footer>
  );
}
