"use client";

import { useState } from "react";
import { presence } from "@/content/home";

type Location = (typeof presence.locations)[number];

/**
 * Global presence map (requirements Ver1.3 §3.8 / §4.4).
 *
 * Full-bleed: the map spans the viewport while the location list stays inside
 * the standard container, so §4.5's content-width rule still governs text.
 *
 * Markers are placed by the same equirectangular projection used to generate
 * `landPath` in src/lib/worldPath.ts (scale 1000/2π, translate [500,250]).
 * Change one and you must change the other.
 *
 * Arcs trace the route west to east across the five sites. They are drawn as
 * quadratic curves with the control point lifted perpendicular to each chord,
 * which reads as a great-circle hop on a flat projection.
 */

const VIEW_W = 1000;
const VIEW_H = 500;

const project = (lat: number, lon: number) => ({
  x: ((lon + 180) / 360) * VIEW_W,
  y: ((90 - lat) / 180) * VIEW_H,
});

export default function WorldMap({ landPath }: { landPath: string }) {
  const [active, setActive] = useState<Location | null>(null);

  const byId = Object.fromEntries(presence.locations.map((l) => [l.id, l]));
  const legs = presence.route
    .slice(0, -1)
    .map((id, i) => [byId[id], byId[presence.route[i + 1]]] as const)
    .filter(([a, b]) => a && b);

  return (
    <div className="relative">
      {/* Full-bleed map band */}
      <div className="relative w-full overflow-hidden bg-bone-warm/30">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid slice"
          className="block w-full"
          style={{ height: "clamp(340px, 46vw, 620px)" }}
          role="img"
          aria-label={`World map showing Luxeo Labs sites in ${presence.locations
            .map((l) => l.city)
            .join(", ")}`}
        >
          <path d={landPath} fill="#dedcce" stroke="#cbc9b9" strokeWidth={0.4} />

          {/* Route arcs */}
          <g fill="none" stroke="var(--color-saffron)" strokeLinecap="round">
            {legs.map(([a, b], i) => {
              const p1 = project(a.lat, a.lon);
              const p2 = project(b.lat, b.lon);
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const dx = p2.x - p1.x;
              const dy = p2.y - p1.y;
              const len = Math.hypot(dx, dy) || 1;
              // lift the control point perpendicular to the chord
              const lift = Math.min(len * 0.28, 70);
              const cx = mx - (dy / len) * lift;
              const cy = my + (dx / len) * lift;
              const d = `M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`;
              return (
                <path
                  key={`${a.id}-${b.id}`}
                  d={d}
                  strokeWidth={1.4}
                  opacity={0.55}
                  className="route-arc"
                  style={{ animationDelay: `${i * 0.45}s` }}
                />
              );
            })}
          </g>

          {/* Markers */}
          {presence.locations.map((loc) => {
            const { x, y } = project(loc.lat, loc.lon);
            const isActive = active?.id === loc.id;
            return (
              <g
                key={loc.id}
                className="cursor-pointer"
                onClick={() => setActive(isActive ? null : loc)}
                onMouseEnter={() => setActive(loc)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={13}
                  fill="var(--color-saffron)"
                  opacity={isActive ? 0.2 : 0}
                  className="transition-opacity"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={7}
                  fill="var(--color-saffron)"
                  className="marker-pulse"
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 6 : 4.5}
                  fill={isActive ? "var(--color-saffron)" : "var(--color-fir)"}
                  stroke="var(--color-bone)"
                  strokeWidth={1.4}
                  className="transition-all"
                />
                {/* generous invisible hit area */}
                <circle cx={x} cy={y} r={16} fill="transparent" />
              </g>
            );
          })}
        </svg>

        {/* Popup, constrained to the container so it never sits at a screen edge */}
        {active && (
          <div className="pointer-events-none absolute inset-0">
            <div className="shell relative h-full">
              <div
                className="pointer-events-auto absolute bottom-5 max-w-xs border border-rule bg-bone p-5 shadow-xl shadow-fir/10"
                style={{ insetInlineStart: 0 }}
              >
                <p className="eyebrow text-saffron-deep">{active.role}</p>
                <p className="mt-2 font-serif text-xl text-fir">
                  {active.city}, {active.country}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {active.address}
                </p>
                <p className="mt-3 border-t border-rule pt-3 text-sm leading-relaxed text-ink-soft">
                  {active.detail}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Location list — inside the container (§4.5) */}
      <div className="shell">
        <ul className="mt-12 grid gap-px border-t border-rule sm:grid-cols-2 lg:grid-cols-5">
          {presence.locations.map((loc) => (
            <li key={loc.id}>
              <button
                type="button"
                onClick={() => setActive(active?.id === loc.id ? null : loc)}
                onMouseEnter={() => setActive(loc)}
                className={[
                  "flex h-full w-full flex-col gap-1.5 border-b border-rule py-5 text-start transition-colors",
                  active?.id === loc.id
                    ? "bg-bone-warm/70"
                    : "hover:bg-bone-warm/40",
                ].join(" ")}
                style={{ paddingInline: "0.75rem" }}
              >
                <span className="font-serif text-lg text-fir">{loc.city}</span>
                <span className="eyebrow text-moss">{loc.country}</span>
                <span className="mt-1 text-sm leading-snug text-ink-soft">
                  {loc.role}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
