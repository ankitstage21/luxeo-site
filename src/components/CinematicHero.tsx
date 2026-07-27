"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { hero, cinematic } from "@/content/home";
import { asset } from "@/lib/asset";
import {
  useFrameSequence,
  windowOpacity,
  fadeOut,
} from "@/lib/useFrameSequence";

/**
 * Scroll-scrubbed cinematic hero.
 *
 * Technique: NOT WebGL. A generated clip is split into a JPEG sequence and
 * scroll progress selects which frame is painted to a full-viewport canvas.
 * Deterministic and smooth, and reverse scrubbing gives the reassembly for
 * free — no second clip needed.
 *
 * The scrub runs forward only: p 0 → 1 maps to frame 0 → last. The shot is a
 * single unbroken ribbon of oil falling through frame, so the stage ends
 * mid-pour — the stream simply continues off the bottom into the page.
 *
 * Constraints honoured (client requirements Ver1.3):
 *   §4.3 stage is capped at 200vh so the company agenda still lands within the
 *        first screen of scrolling after the hero.
 *   §3.2 no blocking preload gate — frame 0 paints immediately, the rest stream
 *        in behind it, scrolling is never locked.
 *   §4.5 overlay copy sits inside the standard container.
 * Below 768px or under prefers-reduced-motion the scrub is replaced by a looped
 * video / still, so nothing depends on the animation running.
 */





export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastStep = useRef(-1);

  // null = not yet decided. Renders the poster still on the server and on first
  // paint, so neither the MP4 nor the frame sequence is fetched until we know
  // which one this client actually needs (§3.2).
  const [simple, setSimple] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);

  // Decide whether this client gets the scrub at all.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    setSimple(reduce || narrow);
  }, []);

  // Lenis drives page-wide smooth scroll and needs its own rAF. It is
  // deliberately separate from the scrub loop in useFrameSequence — the scrub
  // reads scroll position, it does not advance it.
  useEffect(() => {
    if (simple !== false) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [simple]);

  // Loader, cover-fit paint and scrub loop all live in the shared hook so the
  // hero and every Applications chapter behave identically.
  useFrameSequence({
    sectionRef,
    canvasRef,
    sequence: {
      framePath: cinematic.framePath,
      frameCount: cinematic.frameCount,
    },
    enabled: simple === false,
    onProgress: (p) => {
      const step = Math.round(p * 100);
      if (step !== lastStep.current) {
        lastStep.current = step;
        setProgress(step / 100);
      }
    },
  });

  /* ── Undecided (SSR / first paint) and reduced-motion / mobile fallback ── */
  if (simple !== false) {
    return (
      <section
        id="top"
        ref={sectionRef}
        className="relative flex min-h-[92svh] items-end overflow-hidden bg-fir-deep"
      >
        {simple === true && (
          <video
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            poster={asset(cinematic.poster)}
          >
            <source src={asset(cinematic.videoSrc)} type="video/mp4" />
          </video>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(cinematic.poster)}
          alt=""
          aria-hidden
          className={
            simple === true
              ? "absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
              : "absolute inset-0 h-full w-full object-cover"
          }
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-fir-deep/95 via-fir-deep/72 to-fir-deep/50"
        />
        <div className="shell-wide relative w-full pb-16 pt-32">
          <HeroCopy />
        </div>
      </section>
    );
  }

  /* ── Scrubbed stage ───────────────────────────────────────────────────── */
  return (
    <section id="top" ref={sectionRef} className="relative h-[200svh] bg-fir-deep">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden
        />
        {/* Legibility scrims (§4.2). Vertical keeps the nav and lower edge
            readable; horizontal darkens the text column so the headline stays
            legible where it crosses the bright droplet.
            NOTE: the horizontal one is physically left→right — mirror it when
            the Arabic RTL pass lands. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-fir-deep/75 via-transparent to-fir-deep/80"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-fir-deep/85 via-fir-deep/25 to-transparent"
        />

        <div className="relative flex h-full items-end">
          <div className="shell-wide w-full pb-16 md:pb-24">
            <div
              style={{
                opacity: fadeOut(progress, 0.18, 0.34),
                // stop the CTAs swallowing clicks once the copy has gone
                pointerEvents: progress > 0.3 ? "none" : "auto",
              }}
            >
              <HeroCopy />
            </div>
          </div>
        </div>

        {/* Closing line over the fully separated state. Window runs past 1.0 so
            it does not fade out exactly as the visitor lands. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-28"
          style={{ opacity: windowOpacity(progress, 0.85, 1.5) }}
        >
          <p className="font-serif text-3xl italic text-bone md:text-5xl">
            {cinematic.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <>
      <p className="eyebrow text-saffron-soft">{hero.eyebrow}</p>
      <h1
        className="mt-5 max-w-4xl text-bone"
        style={{ fontSize: "var(--text-display)", lineHeight: 1.02 }}
      >
        {hero.title}
        <br />
        <span className="font-serif italic text-bone/80">{hero.titleAccent}</span>
      </h1>
      <p
        className="measure mt-7 text-bone/85"
        style={{ fontSize: "var(--text-lead)", lineHeight: 1.6 }}
      >
        {hero.lead}
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          href={hero.primaryCta.href}
          className="bg-bone px-6 py-3.5 text-sm text-fir transition-colors hover:bg-white"
          style={{ borderRadius: 2 }}
        >
          {hero.primaryCta.label}
        </a>
        <a
          href={hero.secondaryCta.href}
          className="border border-bone/35 px-6 py-3.5 text-sm text-bone transition-colors hover:border-bone/70 hover:bg-bone/10"
          style={{ borderRadius: 2 }}
        >
          {hero.secondaryCta.label}
        </a>
      </div>
    </>
  );
}
