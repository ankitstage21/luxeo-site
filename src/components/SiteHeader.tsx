"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/home";

/**
 * Site header.
 *
 * Addresses two named complaints in requirements Ver1.3 §4.2:
 *  1. "Navigation Legibility over Video" — the current site's nav is fully
 *     transparent over the hero video. Here it carries a gradient scrim at the
 *     top of the page and swaps to a solid Bone bar once scrolled.
 *  2. "Compact Dropdown Menus" — each dropdown is sized to its own content
 *     (width: max-content) and anchored beneath its trigger. Explicitly NOT
 *     a full-width panel.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Go solid once the hero stage has passed, not at a fixed 24px. The hero is a
  // 200vh pinned cinematic, so a fixed threshold would drop a solid Bone bar
  // over the film almost immediately. Legibility over the film is carried by
  // the scrim instead (§4.2).
  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("top");
      const threshold = heroEl
        ? heroEl.offsetHeight - window.innerHeight * 0.35
        : 24;
      setScrolled(window.scrollY > Math.max(threshold, 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const openMenu = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenIndex(i);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenIndex(null), 120);
  };

  const solid = scrolled || mobileOpen;

  return (
    <header
      ref={navRef}
      className={[
        "fixed top-0 z-50 transition-colors duration-300",
        solid
          ? "bg-bone/95 backdrop-blur-sm border-b border-rule"
          : "bg-transparent",
      ].join(" ")}
      style={{ insetInline: 0 }}
    >
      {/* Scrim: guarantees legibility over the hero film before scroll (§4.2) */}
      {!solid && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-fir-deep/70 to-transparent"
        />
      )}

      <div className="shell-wide flex items-center justify-between gap-8 py-4">
        {/* Wordmark */}
        <a
          href="#top"
          className={[
            "font-serif text-xl tracking-tight transition-colors",
            solid ? "text-fir" : "text-bone",
          ].join(" ")}
        >
          Luxeo<span className="text-saffron">.</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.items.map((item, i) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => openMenu(i)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={openIndex === i}
                  aria-haspopup="true"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  onFocus={() => openMenu(i)}
                  className={[
                    "px-3 py-2 text-sm transition-colors rounded-sm",
                    solid
                      ? "text-ink hover:text-fir"
                      : "text-bone/90 hover:text-bone",
                  ].join(" ")}
                >
                  {item.label}
                </button>

                {/* Compact dropdown — width: max-content, anchored under its
                    trigger. Never full-bleed (§4.2). */}
                {openIndex === i && (
                  <div
                    className="absolute top-full start-0 pt-2"
                    style={{ width: "max-content" }}
                    onMouseEnter={() => openMenu(i)}
                    onMouseLeave={scheduleClose}
                  >
                    <ul
                      className="min-w-48 max-w-xs border border-rule bg-bone py-2 shadow-lg shadow-fir/5"
                      style={{ borderRadius: 3 }}
                    >
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            onClick={() => setOpenIndex(null)}
                            className="block px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-bone-warm hover:text-fir"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 lg:flex">
          {nav.secondary.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className={[
                "text-sm transition-colors",
                solid ? "text-ink-soft hover:text-fir" : "text-bone/80 hover:text-bone",
              ].join(" ")}
            >
              {s.label}
            </a>
          ))}
          <a
            href="#enquire"
            className={[
              "px-4 py-2 text-sm transition-colors",
              solid
                ? "bg-fir text-bone hover:bg-fir-deep"
                : "bg-bone text-fir hover:bg-white",
            ].join(" ")}
            style={{ borderRadius: 2 }}
          >
            Contact
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
          className={[
            "lg:hidden p-2 transition-colors",
            solid ? "text-fir" : "text-bone",
          ].join(" ")}
        >
          <span className="sr-only">Menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none">
            {mobileOpen ? (
              <path
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            ) : (
              <path
                d="M3 7h18M3 12h18M3 17h18"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <nav
          aria-label="Primary mobile"
          className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-bone"
        >
          <ul className="shell py-4">
            {nav.items.map((item) => (
              <li key={item.label} className="border-b border-rule/60 py-3">
                <p className="eyebrow text-moss">{item.label}</p>
                <ul className="mt-2 grid gap-1">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <a
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-ink hover:text-fir"
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#enquire"
                onClick={() => setMobileOpen(false)}
                className="inline-block bg-fir px-5 py-3 text-bone"
                style={{ borderRadius: 2 }}
              >
                Contact us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
