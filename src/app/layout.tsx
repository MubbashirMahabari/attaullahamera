import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Great_Vibes,
  Playfair_Display,
} from "next/font/google";
import { SITE_METADATA } from "@/lib/constants";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-script",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-arabic",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#702334",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_METADATA.siteUrl),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  applicationName: "Attaulla & Amera Wedding Invitation",
  keywords: [
    "Mohammed Attaulla",
    "Amera Hiba Shadmani",
    "Islamic Wedding Invitation",
    "Nikah Ceremony",
    "Valima Reception",
    "MPM Kalyana Mantapa Bhadravathi",
    "Alamgeer Function Hall Vijayapura",
  ],
  authors: [{ name: "Families of Mohammed Attaulla & Amera Hiba Shadmani" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Mohammed Attaulla & Amera Hiba Shadmani",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: SITE_METADATA.ogImage,
        width: 1200,
        height: 630,
        alt: "Nikah and Valima Wedding Invitation for Mohammed Attaulla and Amera Hiba Shadmani",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [SITE_METADATA.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-ivory text-ink antialiased selection:bg-burgundy/15 selection:text-wine">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:border focus:border-gold focus:bg-burgundy focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:tracking-widest focus:text-ivory focus:uppercase"
        >
          Skip to invitation
        </a>
        {children}
      </body>
    </html>
  );
}
