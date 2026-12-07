"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Menu, Share2, X } from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

const FIXED_HEADER_OFFSET_PX = 68;

export function Navigation() {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBackToTop(y > 380);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function scrollToTop() {
    setMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setMenuOpen(false);

    if (!href.startsWith("#")) return;
    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    event.preventDefault();
    const targetTop = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - FIXED_HEADER_OFFSET_PX
    );

    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }

    // Defer slightly so Framer Motion's drawer exit transition cannot abort scroll on mobile browsers.
    window.setTimeout(() => {
      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }, 60);
  }

  return (
    <>
      <header
        className={`print-hidden fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-gold/45 bg-ivory/95 shadow-[0_6px_24px_-14px_rgba(81,23,37,0.22)] backdrop-blur-md"
            : "border-b border-gold/20 bg-ivory/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3.5 sm:px-6 lg:px-8">
          {/* Brand Monogram */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 py-1"
            onClick={(e) => handleNavClick(e, "#hero")}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold bg-burgundy font-display text-xs font-semibold tracking-wider text-ivory transition-colors group-hover:bg-wine">
              A&amp;A
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-xs font-semibold tracking-[0.14em] text-burgundy uppercase sm:text-sm">
                Attaulla &amp; Amera
              </p>
              <p className="font-serif text-[11px] tracking-[0.12em] text-ink-muted">
                20 &amp; 22 Dec 2026
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative py-1.5 font-display text-xs font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:text-burgundy after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Quick Actions + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <a
              href="#share"
              onClick={(e) => handleNavClick(e, "#share")}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-sm border border-gold/75 bg-cream/70 px-3.5 py-1.5 font-display text-[11px] font-semibold tracking-[0.16em] text-burgundy uppercase transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory sm:inline-flex"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Share</span>
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-gold/65 bg-ivory text-burgundy transition-colors hover:border-burgundy hover:bg-cream lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-gold/45 bg-ivory/98 shadow-lg lg:hidden"
            >
              <div className="mx-auto flex max-h-[calc(100svh-4rem)] max-w-6xl flex-col divide-y divide-gold/25 overflow-y-auto px-4 py-2">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex min-h-[46px] items-center justify-between font-display text-xs font-medium tracking-[0.2em] text-burgundy uppercase transition-colors hover:text-wine"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold/75" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Back to Top Medallion Button */}
      <AnimatePresence>
        {showBackToTop ? (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="print-hidden fixed right-3.5 bottom-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold bg-burgundy text-ivory shadow-lg transition-colors hover:bg-wine sm:right-6 sm:bottom-6 sm:h-12 sm:w-12"
          >
            <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
