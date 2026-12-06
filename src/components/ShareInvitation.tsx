"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarPlus,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  MessageCircle,
  Share2,
} from "lucide-react";
import Image from "next/image";
import { startTransition, useEffect, useRef, useState } from "react";
import { downloadIcsFile } from "@/lib/calendar";
import { SITE_METADATA, WHATSAPP_INVITATION_MESSAGE } from "@/lib/constants";
import {
  buildWhatsAppShareUrl,
  copyToClipboard,
  triggerNativeShare,
} from "@/lib/whatsapp";
import {
  CornerOrnament,
  CrystalSheenOverlay,
  SectionHeading,
} from "./StationeryOrnaments";

type CopyState = "idle" | "link" | "message" | "native-fallback";

export function ShareInvitation() {
  const prefersReducedMotion = useReducedMotion();
  const messagePreviewRef = useRef<HTMLPreElement | null>(null);
  const [shareUrl, setShareUrl] = useState<string>(SITE_METADATA.siteUrl);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [canNativeShare, setCanNativeShare] = useState<boolean>(false);

  useEffect(() => {
    const resolvedUrl =
      typeof window !== "undefined"
        ? window.location.href.split("#")[0]
        : SITE_METADATA.siteUrl;
    const supportsShare =
      typeof navigator !== "undefined" && typeof navigator.share === "function";

    startTransition(() => {
      setShareUrl(resolvedUrl);
      setCanNativeShare(supportsShare);
    });
  }, []);

  function flashState(nextState: CopyState) {
    setCopyState(nextState);
    window.setTimeout(() => {
      setCopyState((prev) => (prev === nextState ? "idle" : prev));
    }, 2400);
  }

  async function handleCopyLink() {
    const ok = await copyToClipboard(shareUrl);
    if (ok) flashState("link");
  }

  async function handleCopyMessage() {
    const ok = await copyToClipboard(WHATSAPP_INVITATION_MESSAGE);
    if (ok) {
      flashState("message");
      return;
    }
    if (messagePreviewRef.current) {
      const range = document.createRange();
      range.selectNodeContents(messagePreviewRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      flashState("message");
    }
  }

  async function handleNativeShare() {
    const result = await triggerNativeShare(shareUrl);
    if (result === "unsupported") {
      const ok = await copyToClipboard(
        `${WHATSAPP_INVITATION_MESSAGE}\n\n${shareUrl}`
      );
      if (ok) flashState("native-fallback");
    }
  }

  const whatsappHref = buildWhatsAppShareUrl(shareUrl);

  return (
    <section
      id="share"
      aria-labelledby="share-heading"
      className="stationery-ivory-surface relative overflow-hidden border-t border-gold/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div id="share-heading">
          <SectionHeading
            eyebrow="Share The Joy"
            title="Share & Save Invitation"
            subtitle="Extend this invitation to family and friends or save the invitation card and ceremony dates."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Left Panel: WhatsApp, Native Share, Copy Link, Copy Message & Calendar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group stationery-card-shadow relative flex flex-col justify-between overflow-hidden border border-gold/75 bg-ivory px-5 pt-11 pb-6 sm:px-9 sm:pt-11 sm:pb-9"
          >
            <CrystalSheenOverlay mode="hover" tone="ivory" />
            <CornerOrnament position="tl" />
            <CornerOrnament position="br" />

            <div>
              <h3 className="font-display text-xl font-semibold text-burgundy sm:text-2xl">
                Send Digital Invitation
              </h3>
              <p className="mt-1.5 font-serif text-base text-ink-muted sm:text-lg">
                Share via WhatsApp, your device&apos;s share sheet, or copy the invitation text.
              </p>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm border border-burgundy bg-burgundy px-4 py-2.5 font-display text-xs font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-wine"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">Share on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-gold bg-cream/75 px-4 py-2.5 font-display text-xs font-semibold tracking-[0.16em] text-burgundy uppercase transition-colors hover:border-burgundy hover:bg-cream"
                >
                  <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">
                    {copyState === "native-fallback"
                      ? "Copied for Sharing"
                      : canNativeShare
                        ? "Mobile Share"
                        : "Share / Copy Invite"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-gold/75 bg-ivory px-4 py-2.5 font-display text-xs font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  {copyState === "link" ? (
                    <Check className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  )}
                  <span className="whitespace-nowrap">
                    {copyState === "link" ? "Link Copied" : "Copy Invitation Link"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-gold/75 bg-ivory px-4 py-2.5 font-display text-xs font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  {copyState === "message" ? (
                    <Check className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  )}
                  <span className="whitespace-nowrap">
                    {copyState === "message" ? "Message Copied" : "Copy Message Text"}
                  </span>
                </button>
              </div>

              {/* Printed Message Preview */}
              <div className="mt-6 border border-gold/55 bg-cream/45 p-4 sm:p-5">
                <p className="font-display text-[10px] font-semibold tracking-[0.26em] text-ink-muted uppercase">
                  Invitation Message Preview
                </p>
                <pre
                  ref={messagePreviewRef}
                  className="mt-2.5 max-h-48 overflow-y-auto whitespace-pre-wrap font-serif text-sm leading-relaxed text-ink sm:text-[15px]"
                >
                  {WHATSAPP_INVITATION_MESSAGE}
                </pre>
              </div>
            </div>

            {/* Calendar ICS Downloads */}
            <div className="mt-6 border-t border-gold/45 pt-5">
              <p className="font-display text-[11px] font-semibold tracking-[0.24em] text-burgundy uppercase">
                Add To Calendar (.ics)
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => downloadIcsFile("nikah")}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-gold/75 bg-ivory px-3.5 py-2 font-display text-[11px] font-semibold tracking-[0.14em] text-burgundy uppercase transition-colors hover:border-burgundy hover:bg-cream"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Nikah (20 Dec)</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadIcsFile("valima")}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-gold/75 bg-ivory px-3.5 py-2 font-display text-[11px] font-semibold tracking-[0.14em] text-burgundy uppercase transition-colors hover:border-burgundy hover:bg-cream"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Valima (22 Dec)</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadIcsFile("all")}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-sm border border-burgundy/75 bg-cream/70 px-3.5 py-2 font-display text-[11px] font-semibold tracking-[0.14em] text-burgundy uppercase transition-colors hover:bg-burgundy hover:text-ivory"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Both Events</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Invitation Preview Card & Download */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group stationery-card-shadow relative flex flex-col items-center justify-between overflow-hidden border border-burgundy/60 bg-ivory px-5 pt-11 pb-8 text-center sm:px-9 sm:pt-11 sm:pb-10"
          >
            <CrystalSheenOverlay mode="hover" tone="ivory" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />

            <div className="flex w-full flex-col items-center">
              <div className="inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.24em] text-burgundy uppercase">
                <ImageIcon className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Invitation Preview Card</span>
              </div>

              <h3 className="mt-2 font-display text-xl font-semibold text-burgundy sm:text-2xl">
                Download Keepsake Card
              </h3>
              <p className="mt-1.5 max-w-xs font-serif text-base text-ink-muted">
                Save the official digital invitation preview image to keep or share with loved ones.
              </p>

              {/* Official Share Preview Card using next/image */}
              <div className="mt-6 w-full border border-gold/80 bg-cream/45 p-2 shadow-sm">
                <div className="relative w-full overflow-hidden border border-burgundy/25">
                  <Image
                    src={SITE_METADATA.ogImage}
                    alt="Digital invitation card preview for Mohammed Attaulla and Amera Hiba Shadmani"
                    width={1200}
                    height={630}
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 w-full space-y-3">
              <a
                href={SITE_METADATA.ogImage}
                download="Attaulla-Amera-Wedding-Invitation.jpg"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-burgundy bg-burgundy px-3 py-2.5 text-center font-display text-[10px] font-semibold tracking-[0.11em] text-ivory uppercase transition-colors hover:bg-wine sm:px-4 sm:text-xs sm:tracking-[0.16em]"
              >
                <Download className="text-xl w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap text-md">Download Invitation</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
