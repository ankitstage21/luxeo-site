import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CinematicHero from "@/components/CinematicHero";
import WorldMap from "@/components/WorldMap";
import Reveal from "@/components/Reveal";
import {
  Agenda,
  Categories,
  Capability,
  Certifications,
  Innovation,
  Perfumers,
  Sustainability,
  Enquire,
} from "@/components/HomeSections";
import ApplicationsCinematic from "@/components/ApplicationsCinematic";
import { buildLandPath } from "@/lib/worldPath";
import { presence } from "@/content/home";

export default function Home() {
  // Geography is projected on the server; only the path string reaches the client.
  const landPath = buildLandPath();

  return (
    <>
      <SiteHeader />

      <main>
        {/* 1 */}
        <CinematicHero />
        {/* 2 */}
        <Agenda />
        {/* 3 */}
        <ApplicationsCinematic />
        {/* 4 */}
        <Categories />
        {/* 5 */}
        <Capability />
        {/* 6 */}
        <Certifications />

        {/* 7 — global presence (§3.8 / §4.4) */}
        <section id="presence" className="bg-bone py-20 md:py-28">
          <div className="shell">
            <Reveal>
              <p className="eyebrow text-saffron-deep">{presence.eyebrow}</p>
              <h2
                className="mt-4 max-w-2xl text-fir"
                style={{ fontSize: "var(--text-h2)", lineHeight: 1.1 }}
              >
                {presence.title}
              </h2>
              <p className="measure mt-5 leading-relaxed text-ink-soft">
                {presence.intro}
              </p>
            </Reveal>

          </div>

          {/* Map breaks the container to full width; its own list re-enters it */}
          <Reveal delay={100}>
            <div className="mt-14">
              <WorldMap landPath={landPath} />
            </div>
          </Reveal>
        </section>

        {/* 8 */}
        <Innovation />
        {/* 9 */}
        <Perfumers />
        {/* 10 */}
        <Sustainability />
        {/* 11 */}
        <Enquire />
      </main>

      <SiteFooter />
    </>
  );
}
