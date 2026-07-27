import { nav, presence, enquire } from "@/content/home";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-fir-deep py-16">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            {/* Footer sits on Fir-deep, so the mark renders in Bone */}
            <Logo tone="light" width={148} />
            <p className="measure mt-4 text-sm leading-relaxed text-bone/70">
              Fragrance oils for fine fragrance, personal care, home and air
              care, and fabric care. Manufactured in Sharjah, created in Grasse.
            </p>
            <a
              href={enquire.phoneHref}
              className="mt-6 inline-block font-mono text-sm text-bone/70 transition-colors hover:text-saffron-soft"
            >
              {enquire.phoneDisplay}
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {nav.items.slice(0, 3).map((group) => (
              <div key={group.label}>
                <p className="eyebrow text-bone/60">{group.label}</p>
                <ul className="mt-4 grid gap-2.5">
                  {group.children.map((child) => (
                    <li key={child.label}>
                      <a
                        href={child.href}
                        className="text-sm text-bone/70 transition-colors hover:text-bone"
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-bone/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-bone/65">
            © {new Date().getFullYear()} Luxeo FZE. All rights reserved.
          </p>
          <p className="text-xs text-bone/65">
            {presence.locations.map((l) => l.city).join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
