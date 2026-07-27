"use client";

import { useState } from "react";
import { presence } from "@/content/home";

type Location = (typeof presence.locations)[number];

/**
 * Interactive global presence map (requirements Ver1.3 §3.8 / §4.4).
 *
 * Markers are positioned by equirectangular projection, matching the
 * `landPath` geometry which is generated at build time with the same
 * projection (see buildLandPath in this file's server counterpart).
 *
 * Clicking a marker opens a popup with the site's full address — the behaviour
 * the requirements describe. Note the doc also asks for location photography in
 * the popup; that is flagged as an open item, since the Eurofragance reference
 * it cites does not actually render images there.
 */
export default function WorldMap({ landPath }: { landPath: string }) {
  const [active, setActive] = useState<Location | null>(null);

  // Equirectangular projection onto the 1000x500 viewBox
  const project = (lat: number, lon: number) => ({
    x: ((lon + 180) / 360) * 1000,
    y: ((90 - lat) / 180) * 500,
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start">
      {/* Map */}
      <div className="relative overflow-hidden border border-rule bg-bone-warm/40">
        <svg
          viewBox="0 0 1000 500"
          className="block h-auto w-full"
          role="img"
          aria-label="World map showing Luxeo Labs sites in Sharjah, Grasse, Dubai and Mumbai"
        >
          <path d={landPath} fill="#d9d7c9" stroke="#cbc9b9" strokeWidth={0.5} />

          {presence.locations.map((loc) => {
            const { x, y } = project(loc.lat, loc.lon);
            const isActive = active?.id === loc.id;
            return (
              <g key={loc.id}>
                {isActive && (
                  <circle cx={x} cy={y} r={14} fill="#c4761b" opacity={0.18} />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 7 : 5}
                  fill={isActive ? "#c4761b" : "#1f3b2c"}
                  stroke="#f2f1e8"
                  strokeWidth={1.5}
                  className="cursor-pointer transition-all"
                  onClick={() => setActive(isActive ? null : loc)}
                  onMouseEnter={() => setActive(loc)}
                />
              </g>
            );
          })}
        </svg>

        {/* Popup */}
        {active && (
          <div
            className="absolute inset-inline-start-4 bottom-4 max-w-xs border border-rule bg-bone p-5 shadow-lg shadow-fir/10"
            style={{ insetInlineStart: "1rem" }}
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
        )}
      </div>

      {/* Location list */}
      <ul className="grid gap-0 border-t border-rule">
        {presence.locations.map((loc) => (
          <li key={loc.id}>
            <button
              type="button"
              onClick={() => setActive(active?.id === loc.id ? null : loc)}
              onMouseEnter={() => setActive(loc)}
              className={[
                "flex w-full flex-col gap-1 border-b border-rule py-4 text-start transition-colors",
                active?.id === loc.id ? "bg-bone-warm/60" : "hover:bg-bone-warm/30",
              ].join(" ")}
              style={{ paddingInline: "0.75rem" }}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-lg text-fir">{loc.city}</span>
                <span className="eyebrow text-moss">{loc.role}</span>
              </span>
              <span className="text-sm text-ink-soft">{loc.address}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
