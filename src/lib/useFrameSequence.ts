"use client";

import { useEffect, useRef, type RefObject } from "react";
import { asset } from "@/lib/asset";

/**
 * Canvas frame-sequence scrub.
 *
 * Shared by the hero and by every chapter of the Applications cinematic, so
 * there is one loader and one draw routine rather than a copy per section.
 *
 * Two behaviours matter for weight:
 *  - Loading is **deferred** until the section is within `rootMargin` of the
 *    viewport. A visitor who never scrolls to Applications never downloads
 *    those frames, which is what keeps a ~70MB media budget survivable.
 *  - Frame 0 is fetched first and painted immediately, then the remainder
 *    streams in batches so the main thread stays responsive and scrolling is
 *    never blocked (requirements Ver1.3 §3.2).
 */

export type FrameSequence = {
  framePath: string;
  frameCount: number;
};

export function useFrameSequence({
  sectionRef,
  canvasRef,
  sequence,
  enabled,
  onProgress,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  sequence: FrameSequence;
  /** false on mobile / reduced-motion, where a still is served instead */
  enabled: boolean;
  /** receives eased 0..1 progress, already quantised by the caller's needs */
  onProgress?: (p: number) => void;
}) {
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrame = useRef(-1);
  const easedP = useRef(0);
  const startedRef = useRef(false);

  const { framePath, frameCount } = sequence;

  const src = (i: number) =>
    asset(`${framePath}/frame_${String(i + 1).padStart(4, "0")}.jpg`);

  const isReady = (img?: HTMLImageElement) =>
    !!img && img.complete && img.naturalWidth > 0;

  /**
   * Nearest already-loaded frame at or before `index`, falling forward if the
   * sequence has not reached back that far yet.
   *
   * Without this the canvas freezes while frames are still streaming: the exact
   * frame is missing, draw bails, and the stage appears stuck on whatever was
   * painted last. Degrading to a coarser frame keeps the scrub visibly moving.
   */
  const nearestLoaded = (index: number) => {
    const imgs = imagesRef.current;
    if (isReady(imgs[index])) return index;
    for (let d = 1; d < imgs.length; d++) {
      if (index - d >= 0 && isReady(imgs[index - d])) return index - d;
      if (index + d < imgs.length && isReady(imgs[index + d])) return index + d;
    }
    return -1;
  };

  // Cover-fit paint with HiDPI cap
  const draw = (wanted: number) => {
    const canvas = canvasRef.current;
    const index = nearestLoaded(wanted);
    if (index < 0) return;
    const img = imagesRef.current[index];
    if (!canvas || !isReady(img)) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scale = Math.max(
      (w * dpr) / img.naturalWidth,
      (h * dpr) / img.naturalHeight,
    );
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (w * dpr - dw) / 2, (h * dpr - dh) / 2, dw, dh);
  };

  // Deferred progressive load — only once the section approaches the viewport.
  useEffect(() => {
    if (!enabled) return;
    const el = sectionRef.current;
    if (!el) return;

    let cancelled = false;

    const begin = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const imgs: HTMLImageElement[] = new Array(frameCount);
      imagesRef.current = imgs;

      /**
       * Settles on load, on error, OR on timeout.
       *
       * The timeout is the important part: a request that hangs without firing
       * either event will otherwise stall the whole sequence behind it. That
       * happened in practice — a chapter stopped dead at 50 of 120 frames and
       * never recovered, because the pending promise was never resolved.
       */
      const load = (i: number) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          let settled = false;
          const done = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolve();
          };
          const timer = setTimeout(done, 12000);
          img.onload = img.onerror = done;
          img.src = src(i);
          imgs[i] = img;
        });

      (async () => {
        await load(0);
        if (cancelled) return;
        lastFrame.current = 0;
        draw(0);

        // Fixed-size worker pool rather than await-a-whole-batch: each slot
        // takes the next index as soon as its own image settles, so one slow
        // frame delays only itself.
        let next = 1;
        const CONCURRENCY = 12;
        const worker = async () => {
          while (!cancelled) {
            const i = next++;
            if (i >= frameCount) return;
            await load(i);
            // Repaint so an approximated frame upgrades to the exact one.
            lastFrame.current = -1;
          }
        };
        await Promise.all(
          Array.from({ length: CONCURRENCY }, () => worker()),
        );
      })();
    };

    // Three viewports of lead time. A chapter is ~10MB; one viewport was not
    // enough runway on a real connection and stages arrived part-loaded.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          begin();
          io.disconnect();
        }
      },
      { rootMargin: "300% 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, framePath, frameCount]);

  // Scrub loop, driven by the section's own scroll progress.
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;

    const tick = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const p =
          total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
        easedP.current += (p - easedP.current) * 0.18;

        const ep = easedP.current;
        // Forward only, and it holds on the last frame.
        const frame = Math.min(
          frameCount - 1,
          Math.max(0, Math.round(ep * (frameCount - 1))),
        );
        if (frame !== lastFrame.current) {
          lastFrame.current = frame;
          draw(frame);
        }
        onProgress?.(ep);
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
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, frameCount, onProgress]);
}

/** Opacity ramp peaking mid-window, 0 at both edges. */
export function windowOpacity(p: number, start: number, end: number) {
  if (p <= start || p >= end) return 0;
  const t = (p - start) / (end - start);
  return Math.min(1, Math.sin(t * Math.PI) * 1.6);
}

/** Full until `from`, gone by `to`, and stays gone. */
export function fadeOut(p: number, from: number, to: number) {
  if (p <= from) return 1;
  if (p >= to) return 0;
  return 1 - (p - from) / (to - from);
}
