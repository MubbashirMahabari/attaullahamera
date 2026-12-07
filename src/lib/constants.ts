export interface WeddingEvent {
  id: "nikah" | "valima";
  title: string;
  shortTitle: string;
  dateDisplay: string;
  hijriDate: string;
  timeDisplay: string;
  venue: string;
  location: string;
  isoStart: string;
  icsStartUtc: string;
  icsEndUtc: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  mapImage: string;
  description: string;
}

export const THEME_COLORS = {
  primaryBurgundy: "#702334",
  deepWine: "#511725",
  ivory: "#FFFDF5",
  warmCream: "#F7F0E3",
  champagneGold: "#C5A46D",
  mutedGold: "#D9C49B",
  darkText: "#493B37",
  secondaryText: "#8A7770",
} as const;

export const ARABIC_TEXTS = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  quranVerseArabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
  quranVerseNumber: "٨",
  quranVerseTranslation: "And We created you in pairs.",
  quranVerseReference: "Quran [78:8]",
  quranVerseSurah: "Surah An-Naba",
  blessingDua: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  blessingTranslation:
    "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
  rahmatullah: "رحمة الله عليه",
} as const;

export const HERO_INVITATION = {
  bismillah: ARABIC_TEXTS.bismillah,
  subBlessing: "With the blessings of Almighty Allah",
  ceremonyBanner: "NIKAH & VALIMA INVITATION",
  hostsLine: "Together with their beloved families",
  solicitLine:
    "We cordially invite you and your family to share in our joy and bless the sacred union of",
  connector: "WITH",
} as const;

export const COUPLE_INFO = {
  groom: {
    roleLabel: "THE GROOM",
    displayName: "Mohammed Attaulla Killedar",
    uppercaseName: "MOHAMMED ATTAULLA KILLEDAR",
    qualification: "B.Com",
    parentage: "Son of Mohammad Zaheer Killedar",
    origin: "Vijayapura, Karnataka",
  },
  bride: {
    roleLabel: "THE BRIDE",
    displayName: "Amera Hiba Shadmani",
    uppercaseName: "AMERA HIBA SHADMANI",
    qualification: "M.A, B.Ed",
    parentagePrefix: "Daughter of Marhoom Anees Ahmed",
    parentageArabic: ARABIC_TEXTS.rahmatullah,
    parentageSuffix: ", of Bhadravathi.",
    origin: "Bhadravathi, Karnataka",
  },
} as const;

export const WEDDING_EVENTS: Record<"nikah" | "valima", WeddingEvent> = {
  nikah: {
    id: "nikah",
    title: "NIKAH CEREMONY",
    shortTitle: "Nikah",
    dateDisplay: "Sunday, 20th December 2026",
    hijriDate: "11 Rajab 1448 H",
    timeDisplay: "11:30 AM",
    venue: "MPM Kalyana Mantapa",
    location: "Bhadravathi, Karnataka, India.",
    isoStart: "2026-12-20T11:30:00+05:30",
    icsStartUtc: "20261220T060000Z",
    icsEndUtc: "20261220T090000Z",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MPM+Kalyana+Mantapa,+Bhadravathi,+Karnataka,+India",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=MPM+Kalyana+Mantapa,+Bhadravathi,+Karnataka,+India&output=embed",
    mapImage: "/images/nikah-venue-map.jpg",
    description:
      "Nikah Ceremony of Mohammed Attaulla (B.Com) & Amera Hiba Shadmani (M.A B.Ed). 11 Rajab 1448 H.",
  },
  valima: {
    id: "valima",
    title: "VALIMA RECEPTION",
    shortTitle: "Valima",
    dateDisplay: "Tuesday, 22nd December 2026",
    hijriDate: "13 Rajab 1448 H",
    timeDisplay: "1:30 PM onwards",
    venue: "Alamgeer Function Hall",
    location: "Near Central Bus Stand, Vijayapura, Karnataka, India.",
    isoStart: "2026-12-22T13:30:00+05:30",
    icsStartUtc: "20261222T080000Z",
    icsEndUtc: "20261222T110000Z",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Alamgeer+Function+Hall,+Near+Central+Bus+Stand,+Vijayapura,+Karnataka,+India",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Alamgeer+Function+Hall,+Near+Central+Bus+Stand,+Vijayapura,+Karnataka,+India&output=embed",
    mapImage: "/images/valima-venue-map.jpg",
    description:
      "Valima Reception of Mohammed Attaulla (B.Com) & Amera Hiba Shadmani (M.A B.Ed) at Alamgeer Function Hall, Vijayapura. 13 Rajab 1448 H.",
  },
};

export const FAMILY_INVITATION = {
  eyebrow: "WITH BEST COMPLIMENTS FROM",
  familyName: "BOTH FAMILIES, RELATIVES & FRIENDS",
  closingMessage:
    "Your gracious presence and duas will make this auspicious occasion truly memorable. We warmly invite you and your family to join us and bless the couple.",
} as const;

export const WHATSAPP_INVITATION_MESSAGE = `Assalamu Alaikum wa Rahmatullahi wa Barakatuh.

With the blessings of Almighty Allah, we cordially invite you and your family to the Nikah and Valima ceremonies of Mohammed Attaulla & Amera Hiba Shadmani.

NIKAH
Sunday, 20th December 2026
11:30 AM
MPM Kalyana Mantapa, Bhadravathi.

VALIMA
Tuesday, 22nd December 2026
1:30 PM onwards
Alamgeer Function Hall, Near Central Bus Stand, Vijayapura.

Your gracious presence and duas will be our greatest happiness.

With Best Compliments From:
Both Families, Relatives & Friends.

JazakAllahu Khairan!`;

export const NAV_LINKS = [
  { label: "Invitation", href: "#hero" },
  { label: "Quran", href: "#quran" },
  { label: "Couple", href: "#couple" },
  { label: "Blessing", href: "#blessing" },
  { label: "Ceremonies", href: "#ceremonies" },
  { label: "Countdown", href: "#countdown" },
  { label: "Venues", href: "#venues" },
  { label: "Share", href: "#share" },
] as const;

export const BACKGROUND_AUDIO = {
  trackTitle: "Wedding - Muhammad Al Muqit - Nasheed",
  shortLabel: "Nasheed · Al Muqit",
  youtubeVideoId: "ebUDKQrCPFE",
  youtubeUrl: "https://www.youtube.com/watch?v=ebUDKQrCPFE",
  preferredFilenames: [
    "wedding-muhammad-al-muqit.mp3",
    "wedding-muhammad-al-muqit.m4a",
    "wedding-muhammad-al-muqit.wav",
  ],
  fallbackSrc: "/music/wedding-ambience.wav",
} as const;

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://attaulla-amera-nikah.vercel.app";
}

export const SITE_METADATA = {
  title: "Nikah & Valima Invitation | Mohammed Attaulla & Amera Hiba Shadmani",
  shortTitle: "Mohammed Attaulla & Amera Hiba Shadmani",
  description:
    "With the blessings of Almighty Allah, both families cordially invite you to the Nikah (20 Dec 2026, Bhadravathi) and Valima Reception (22 Dec 2026, Vijayapura) of Mohammed Attaulla & Amera Hiba Shadmani.",
  ogImage: "/images/wedding-og-preview.jpg",
  siteUrl: resolveSiteUrl(),
} as const;
