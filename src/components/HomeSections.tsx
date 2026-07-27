import {
  agenda,
  applications,
  categories,
  capability,
  certifications,
  innovation,
  perfumers,
  sustainability,
  enquire,
  presence,
} from "@/content/home";
import Reveal from "./Reveal";
import Image from "next/image";
import { asset } from "@/lib/asset";

/* Shared section heading. Keeps eyebrow/title/intro rhythm consistent. */
function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
}) {
  const titleColor = tone === "dark" ? "text-bone" : "text-fir";
  const introColor = tone === "dark" ? "text-bone/70" : "text-ink-soft";
  return (
    <Reveal>
      <p
        className={
          tone === "dark" ? "eyebrow text-saffron-soft" : "eyebrow text-saffron-deep"
        }
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 max-w-2xl ${titleColor}`}
        style={{ fontSize: "var(--text-h2)", lineHeight: 1.1 }}
      >
        {title}
      </h2>
      {intro && (
        <p className={`measure mt-5 leading-relaxed ${introColor}`}>{intro}</p>
      )}
    </Reveal>
  );
}

/* ── 2. Company agenda — immediately below the hero per §4.3 ───────────── */
export function Agenda() {
  return (
    <section id="agenda" className="bg-bone py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHead eyebrow={agenda.eyebrow} title={agenda.title} />
          </div>
          <Reveal delay={80}>
            <div className="grid gap-5">
              {agenda.body.map((para) => (
                <p key={para.slice(0, 24)} className="leading-relaxed text-ink-soft">
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <ul className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-3">
            {agenda.stats.map((stat) => (
              <li key={stat.label} className="bg-bone p-7">
                <p className="font-serif text-4xl text-fir md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ── 3. Applications ──────────────────────────────────────────────────── */
export function Applications() {
  return (
    <section id="applications" className="bg-bone-warm/50 py-20 md:py-28">
      <div className="shell">
        <SectionHead
          eyebrow={applications.eyebrow}
          title={applications.title}
          intro={applications.intro}
        />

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
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:h-64"
                  />
                </span>
                <span className="flex h-full flex-col p-8 md:p-10">
                <span className="eyebrow text-moss">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="mt-5 text-fir"
                  style={{ fontSize: "var(--text-h3)" }}
                >
                  {item.name}
                </h3>
                <p className="mt-2 font-serif italic text-moss">{item.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-fir transition-colors group-hover:text-saffron-deep">
                  Explore
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path
                      d="M2 7h10M8 3l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      fill="none"
                    />
                  </svg>
                </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 4. Product categories — Oud / Bakhoor / Attar (§3.4) ─────────────── */
export function Categories() {
  return (
    <section id="categories" className="bg-bone py-20 md:py-28">
      <div className="shell">
        <SectionHead
          eyebrow={categories.eyebrow}
          title={categories.title}
          intro={categories.intro}
        />

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {categories.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 80}>
              <a href={item.href} className="group block">
                <div className="overflow-hidden border border-rule">
                  <Image
                    src={asset(item.image)}
                    alt=""
                    width={1050}
                    height={1400}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <h3
                  className="mt-5 text-fir"
                  style={{ fontSize: "var(--text-h3)" }}
                >
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 5. Manufacturing capability ─────────────────────────────────────── */
export function Capability() {
  return (
    <section id="capability" className="bg-fir py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow={capability.eyebrow}
              title={capability.title}
              tone="dark"
            />
            <Reveal delay={80}>
              <div className="mt-6 grid gap-5">
                {capability.body.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="measure leading-relaxed text-bone/70"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <ul className="grid gap-px bg-bone/15">
              {capability.points.map((point) => (
                <li key={point.title} className="bg-fir py-6">
                  <h3 className="text-bone" style={{ fontSize: "1.0625rem" }}>
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone/60">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Certifications — incl. Halal per §3.5 ────────────────────────── */
export function Certifications() {
  return (
    <section id="certifications" className="bg-bone py-20 md:py-28">
      <div className="shell">
        <SectionHead
          eyebrow={certifications.eyebrow}
          title={certifications.title}
          intro={certifications.intro}
        />

        {/* Typographic treatment by design — we do not render synthetic
            certification marks. Real marks to be supplied by Luxeo. */}
        <ul className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {certifications.items.map((cert, i) => (
            <Reveal as="li" key={cert.code} delay={i * 50}>
              <div className="flex h-full flex-col justify-between bg-bone p-6">
                <span className="font-mono text-xs tracking-widest text-saffron-deep">
                  ✓
                </span>
                <div className="mt-8">
                  <p className="font-serif text-2xl text-fir">{cert.code}</p>
                  <p className="mt-1.5 text-sm leading-snug text-ink-soft">
                    {cert.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 8. Innovation ───────────────────────────────────────────────────── */
export function Innovation() {
  return (
    <section id="innovation" className="bg-bone-warm/50 py-20 md:py-28">
      <div className="shell">
        <SectionHead
          eyebrow={innovation.eyebrow}
          title={innovation.title}
          intro={innovation.intro}
        />

        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {innovation.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 80}>
              <div className="border-t border-fir pt-5">
                <h3 className="text-fir" style={{ fontSize: "var(--text-h3)" }}>
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 9. Perfumers — CPL-style grid preview, full page deferred ────────── */
export function Perfumers() {
  return (
    <section id="perfumers" className="bg-bone py-20 md:py-28">
      <div className="shell">
        <SectionHead
          eyebrow={perfumers.eyebrow}
          title={perfumers.title}
          intro={perfumers.intro}
        />

        <ul className="mt-14 grid gap-10 md:grid-cols-2">
          {perfumers.people.map((person, i) => (
            <Reveal as="li" key={person.name} delay={i * 90}>
              <article className="group">
                {/* Client's own photography, from the Dec 2025 perfumers deck */}
                <div className="overflow-hidden border border-rule bg-bone-warm">
                  <Image
                    src={asset(person.photo)}
                    alt={`${person.name}, ${person.role} at Luxeo Labs`}
                    width={900}
                    height={1125}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5">
                  <h3 className="text-fir" style={{ fontSize: "var(--text-h3)" }}>
                    {person.name}
                  </h3>
                  <p className="eyebrow mt-1.5 text-moss">{person.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {person.bio}
                  </p>
                  {/* Only rendered where Luxeo's own material carries a quote —
                      we do not author statements for named real people. */}
                  {person.quote && (
                    <blockquote className="mt-5 border-s-2 border-saffron ps-4 font-serif text-lg italic leading-snug text-fir">
                      “{person.quote}”
                    </blockquote>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={160}>
          <a
            href={perfumers.cta.href}
            className="mt-12 inline-flex items-center gap-2 border-b border-fir pb-1 text-fir transition-colors hover:border-saffron-deep hover:text-saffron-deep"
          >
            {perfumers.cta.label}
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
              />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ── 10. Sustainability ──────────────────────────────────────────────── */
export function Sustainability() {
  return (
    <section id="sustainability" className="bg-bone-warm/50 py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow={sustainability.eyebrow}
              title={sustainability.title}
            />
            <Reveal delay={80}>
              <p className="measure mt-5 leading-relaxed text-ink-soft">
                {sustainability.body}
              </p>
              <a
                href={sustainability.cta.href}
                className="mt-7 inline-flex items-center gap-2 border-b border-fir pb-1 text-fir transition-colors hover:border-saffron-deep hover:text-saffron-deep"
              >
                {sustainability.cta.label}
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    fill="none"
                  />
                </svg>
              </a>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <ul className="grid gap-0">
              {sustainability.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-4 border-b border-rule py-4 first:border-t"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                  <span className="leading-relaxed text-ink-soft">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── 11. Enquiry CTA with click-to-call (§3.3) ────────────────────────── */
export function Enquire() {
  return (
    <section id="enquire" className="bg-fir py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow={enquire.eyebrow}
              title={enquire.title}
              tone="dark"
            />
            <Reveal delay={80}>
              <p className="measure mt-5 leading-relaxed text-bone/70">
                {enquire.body}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={enquire.phoneHref}
                  className="bg-saffron px-6 py-3.5 text-sm text-ink transition-colors hover:bg-saffron-soft hover:text-fir"
                  style={{ borderRadius: 2 }}
                >
                  Call {enquire.phoneDisplay}
                </a>
                <a
                  href={`mailto:${enquire.email}`}
                  className="border border-bone/35 px-6 py-3.5 text-sm text-bone transition-colors hover:border-bone/70 hover:bg-bone/10"
                  style={{ borderRadius: 2 }}
                >
                  {enquire.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="border border-bone/20 p-7">
              <p className="eyebrow text-bone/50">How can we help?</p>
              <ul className="mt-5 grid gap-0">
                {enquire.requestTypes.map((type) => (
                  <li key={type}>
                    <a
                      href="#"
                      className="flex items-center justify-between border-b border-bone/15 py-4 text-bone/85 transition-colors hover:text-saffron-soft"
                    >
                      {type}
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                        <path
                          d="M2 7h10M8 3l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          fill="none"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-bone/65">
                Sites in {presence.locations.map((l) => l.city).join(", ")}.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
