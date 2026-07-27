"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { hero, cinematic } from "@/content/home";
import { asset } from "@/lib/asset";

/**
 * Scroll-scrubbed cinematic hero.
 *
 * Technique: NOT WebGL. A generated clip is split into a JPEG sequence and
 * scroll progress selects which frame is painted to a full-viewport canvas.
 * Deterministic and smooth, and reverse scrubbing gives the reassembly for
 * free — no second clip needed.
 *
 * The scrub runs forward only: p 0 → 1 maps to frame 0 → last, so the droplet
 * separates into its raw materials and stays separated. It does not reassemble —
 * the visitor scrolls on into the page from the fully separated state.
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

const FRAME_COUNT = cinematic.frameCount;

const framePath = (i: number) =>
  asset(`${cinematic.framePath}/frame_${String(i + 1).padStart(4, "0")}.jpg`);

/** Opacity ramp that peaks mid-window and is 0 at both edges. */
function windowOpacity(p: number, start: number, end: number) {
  if (p <= start || p >= end) return 0;
  const t = (p - start) / (end - start);
  return Math.min(1, Math.sin(t * Math.PI) * 1.6);
}

/** Straight fade-out: full until `from`, gone by `to`, and stays gone.
 *  Used for the hero copy so it clears the stage completely before the
 *  callouts arrive — a half-faded headline over the film reads as a bug. */
function fadeOut(p: number, from: number, to: number) {
  if (p <= from) return 1;
  if (p >= to) return 0;
  return 1 - (p - from) / (to - from);
}

export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrame = useRef(-1);
  const lastStep = useRef(-1);
  const targetP = useRef(0);
  const easedP = useRef(0);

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

  // Preload frames progressively. Frame 0 first so something paints instantly.
  useEffect(() => {
    if (simple !== false) return;
    let cancelled = false;
    const imgs: HTMLImageElement[] = new Array(FRAME_COUNT);

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => resolve();
        img.src = framePath(i);
        imgs[i] = img;
      });

    (async () => {
      await load(0);
      if (cancelled) return;
      imagesRef.current = imgs;
      draw(0);
      // Stream the rest in small batches so the main thread stays responsive.
      for (let i = 1; i < FRAME_COUNT && !cancelled; i += 6) {
        await Promise.all(
          Array.from({ length: 6 }, (_, k) => i + k)
            .filter((n) => n < FRAME_COUNT)
            .map(load),
        );
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simple]);

  // Cover-fit paint
  const draw = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scale = Math.max((w * dpr) / img.naturalWidth, (h * dpr) / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (w * dpr - dw) / 2, (h * dpr - dh) / 2, dw, dh);
  };

  // Lenis + rAF scrub loop
  useEffect(() => {
    if (simple !== false) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
    let raf = 0;

    const tick = (time: number) => {
      lenis.raf(time);

      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const p = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
        targetP.current = p;
        // lerp toward the target so fast flicks still read as motion, not jumps
        easedP.current += (targetP.current - easedP.current) * 0.18;

        const ep = easedP.current;
        // Forward only — no reverse leg. The separation plays out across the
        // whole stage and holds at the final frame.
        const frame = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(ep * (FRAME_COUNT - 1))),
        );

        if (frame !== lastFrame.current) {
          lastFrame.current = frame;
          draw(frame);
        }

        // Quantise before touching React state. Writing raw progress here would
        // re-render the whole hero on every animation frame; 100 steps is finer
        // than the overlay fades can show.
        const step = Math.round(ep * 100);
        if (step !== lastStep.current) {
          lastStep.current = step;
          setProgress(step / 100);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const onResize = () => {
      lastFrame.current = -1;
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      lenis.destroy();
    };
  }, [simple]);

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
                opacity: fadeOut(progress, 0.16, 0.32),
                // stop the CTAs swallowing clicks once the copy has gone
                pointerEvents: progress > 0.3 ? "none" : "auto",
              }}
            >
              <HeroCopy />
            </div>
          </div>
        </div>

        {/* Callouts during separation — real facts only */}
        <ul className="pointer-events-none absolute inset-0 hidden lg:block">
          {cinematic.callouts.map((c, i) => (
            <li
              key={c.label}
              className="absolute"
              style={{
                insetInlineStart: c.x,
                top: c.y,
                opacity: windowOpacity(progress, 0.4 + i * 0.05, 0.92),
              }}
            >
              <span className="block h-px w-16 bg-saffron/70" />
              <span className="eyebrow mt-2 block text-saffron-soft">
                {c.label}
              </span>
              <span className="mt-1 block text-sm text-bone/85">{c.value}</span>
            </li>
          ))}
        </ul>

        {/* Closing line over the fully separated state. Window runs past 1.0 so
            it does not fade out exactly as the visitor lands. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-28"
          style={{ opacity: windowOpacity(progress, 0.88, 1.45) }}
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
