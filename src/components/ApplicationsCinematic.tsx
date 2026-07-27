"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { applications } from "@/content/home";
import { asset } from "@/lib/asset";
import { useFrameSequence, windowOpacity } from "@/lib/useFrameSequence";
import Reveal from "./Reveal";

type Application = (typeof applications.items)[number];

/**
 * Applications, as a four-chapter pinned cinematic.
 *
 * Each application owns a pinned stage whose scroll progress scrubs its own
 * frame sequence, with the copy fading over a progress window. Chapters load
 * their frames independently and only on approach (see useFrameSequence), so
 * the section costs nothing until the visitor scrolls to it.
 *
 * Below 768px or under prefers-reduced-motion this degrades to the original
 * still card grid — no canvas, no frames, no clip downloads.
 */
export default function ApplicationsCinematic() {
  const [simple, setSimple] = useState<boolean | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    setSimple(reduce || narrow);
  }, []);

  return (
    <section id="applications" className="bg-bone-warm/50">
      <div className="shell pt-20 md:pt-28">
        <Reveal>
          <p className="eyebrow text-saffron-deep">{applications.eyebrow}</p>
          <h2
            className="mt-4 max-w-2xl text-fir"
            style={{ fontSize: "var(--text-h2)", lineHeight: 1.1 }}
          >
            {applications.title}
          </h2>
          <p className="measure mt-5 leading-relaxed text-ink-soft">
            {applications.intro}
          </p>
        </Reveal>
      </div>

      {simple === false ? (
        <div className="mt-16">
          {applications.items.map((item, i) => (
            <Chapter key={item.name} item={item} index={i} />
          ))}
        </div>
      ) : (
        <StillGrid />
      )}
    </section>
  );
}

/* ── One pinned chapter ───────────────────────────────────────────────── */
function Chapter({ item, index }: { item: Application; index: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const lastStep = useRef(-1);

  useFrameSequence({
    sectionRef,
    canvasRef,
    sequence: { framePath: item.framePath, frameCount: item.frameCount },
    enabled: true,
    onProgress: (p) => {
      // Quantise before touching state — raw progress would re-render at 60fps.
      const step = Math.round(p * 100);
      if (step !== lastStep.current) {
        lastStep.current = step;
        setProgress(step / 100);
      }
    },
  });

  const copyOpacity = windowOpacity(progress, 0, 1);

  return (
    <section ref={sectionRef} className="relative h-[180svh] bg-fir-deep">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

        {/* Legibility scrims. Horizontal is physically left→right — mirror it
            when the Arabic RTL pass lands. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-fir-deep/55 via-transparent to-fir-deep/80"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-fir-deep/92 via-fir-deep/55 to-fir-deep/10"
        />

        <div className="relative flex h-full items-center">
          <div className="shell w-full" style={{ opacity: copyOpacity }}>
            <p className="eyebrow text-saffron-soft">
              {String(index + 1).padStart(2, "0")} / 04
            </p>
            <h3
              className="mt-4 max-w-3xl text-bone"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.05 }}
            >
              {item.name}
            </h3>
            <p className="mt-4 font-serif text-xl italic text-bone/80 md:text-2xl">
              {item.summary}
            </p>
            <p className="measure mt-6 leading-relaxed text-bone/85">
              {item.body}
            </p>
            <a
              href={item.href}
              className="mt-8 inline-flex items-center gap-2 border-b border-bone/50 pb-1 text-sm text-bone transition-colors hover:border-saffron-soft hover:text-saffron-soft"
            >
              Explore {item.name}
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Chapter progress rule */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px bg-bone/15"
        >
          <div
            className="h-full bg-saffron"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Mobile / reduced-motion fallback: the original still grid ─────────── */
function StillGrid() {
  return (
    <div className="shell pb-20 md:pb-28">
      <ul className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {applications.items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={i * 70}>
            <a
              href={item.href}
              className="group flex h-full flex-col bg-bone transition-colors hover:bg-white"
            >
              <span className="relative block overflow-hidden">
                <Image
                  src={asset(item.image)}
                  alt=""
                  width={1400}
                  height={1050}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-56 w-full object-cover md:h-64"
                />
              </span>
              <span className="flex h-full flex-col p-8 md:p-10">
                <span className="eyebrow text-moss">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-fir" style={{ fontSize: "var(--text-h3)" }}>
                  {item.name}
                </h3>
                <p className="mt-2 font-serif italic text-moss">{item.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
