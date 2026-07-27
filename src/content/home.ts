/**
 * Luxeo Labs — homepage content.
 *
 * All page copy lives here so it can be edited without touching components.
 * (Interim approach: the client's requirements Ver1.3 §3.8 asks for a full CMS.
 * That is deferred — see the plan's "Open items to raise with Luxeo".)
 *
 * Source of truth for facts: Luxeo_Website_Content_Draft.docx (Jul 2025)
 * and Luxeo_Website_Revamp_Requirements_Review_1.3.docx (Jul 2026).
 *
 * ⚠ Anything marked NEEDS-CLIENT is a placeholder awaiting a real figure.
 */

export const hero = {
  /** Drop the generated film at /public/media/hero.mp4 and set this path.
   *  While null, the hero renders its designed still fallback. */
  videoSrc: null as string | null,
  posterSrc: null as string | null,
  eyebrow: "Grasse · Istanbul · Sharjah · Dubai · Mumbai",
  title: "Fragrance, formulated.",
  titleAccent: "From Grasse to the Gulf.",
  lead: "A fully integrated fragrance manufacturer producing oils for fine fragrance, personal care, home and air care, and fabric care — for brands across the GCC, Europe and Asia.",
  primaryCta: { label: "Request a quote", href: "#enquire" },
  secondaryCta: { label: "Explore fragrances", href: "#applications" },
};

/** Scroll-scrubbed hero cinematic — "The Unbroken Pour".
 *  A single continuous ribbon of oil falling through frame. No callouts:
 *  the applications are carried by section 3, not the hero. */
export const cinematic = {
  /** Scroll-scrubbed hero. The camera flies forward through a corridor of raw
   *  materials — the parallax between near and far elements is what reads as
   *  depth. Forward only; it holds on the last frame. */
  framePath: "/media/frames/hero",
  frameCount: 180,
  videoSrc: "/media/hero.mp4",
  poster: "/media/hero-anchor.jpg",
  closingLine: "Two thousand materials. One formulation.",
};

export const agenda = {
  eyebrow: "Who we are",
  title: "A powerhouse of perfumery, built for scale.",
  body: [
    "Luxeo Labs is a fragrance house with a fully integrated manufacturing facility in Sharjah, a Creation Center in Grasse, France, a Research and Development Center in Mumbai and offices in Istanbul and Dubai. We develop and produce fragrance oils for beauty, wellness, home and personal care brands worldwide.",
    "Fragrance is both art and applied science. Our in-house perfumers, chemists and technical teams pair French perfumery heritage with modern analytical capability — green chemistry, cruelty-free practice, and AI-supported design — to build formulations that perform at production scale.",
  ],
  stats: [
    { value: "2,000+", label: "Raw materials held in inventory" },
    { value: "5", label: "Sites across UAE, France, Turkey and India" },
    { value: "5", label: "Quality and safety certifications" },
  ],
};

export const applications = {
  eyebrow: "Applications",
  title: "Built to perform, across every format.",
  intro:
    "Our formulations span four application families, each developed in-house against your brief and aligned to current regulatory and trend benchmarks.",
  items: [
    {
      name: "Fine Fragrance",
      framePath: "/media/frames/app-fine-fragrance",
      frameCount: 120,
      image: "/media/cards/app-fine-fragrance.jpg",
      summary: "Signature scents, crafted with identity and emotion.",
      body: "Fine fragrances for niche and prestige brands that tell stories through scent — bold, intimate or quietly luxurious, each tailored with refined complexity.",
      href: "#",
    },
    {
      name: "Personal Care",
      framePath: "/media/frames/app-personal-care",
      frameCount: 120,
      image: "/media/cards/app-personal-care.jpg",
      summary: "Fragrances that enhance everyday rituals.",
      body: "From skincare to haircare, compositions built to complement your formulation while evoking freshness, comfort or softness. Always gentle on skin.",
      href: "#",
    },
    {
      name: "Home & Air Care",
      framePath: "/media/frames/app-home-air-care",
      frameCount: 120,
      image: "/media/cards/app-home-air-care.jpg",
      summary: "Ambient fragrance that transforms a space.",
      body: "Mood-driven compositions for candles, diffusers and air fresheners that bring balance, warmth or clarity into the everyday environment.",
      href: "#",
    },
    {
      name: "Fabric Care",
      framePath: "/media/frames/app-fabric-care",
      frameCount: 120,
      image: "/media/cards/app-fabric-care.jpg",
      summary: "Fragrance that lingers with lightness.",
      body: "Clean, lasting fragrances that carry freshness through wash, wear and beyond — engineered to perform while feeling effortless.",
      href: "#",
    },
  ],
};

export const categories = {
  eyebrow: "Product categories",
  title: "Regional expertise, manufactured at source.",
  intro:
    "Three core lines developed for GCC and international buyers, produced in our Sharjah facility.",
  items: [
    {
      name: "Oud Fragrance Oils",
      image: "/media/cards/cat-oud.jpg",
      body: "Oud-dominant accords and blends, from traditional profiles to contemporary interpretations for prestige and mass-market briefs.",
      href: "#",
    },
    {
      name: "Bakhoor Fragrance Oils",
      image: "/media/cards/cat-bakhoor.jpg",
      body: "Compositions developed specifically for bakhoor, balancing burn performance with a stable, layered olfactive profile.",
      href: "#",
    },
    {
      name: "Ittar & Attar Oils",
      image: "/media/cards/cat-attar.jpg",
      body: "Concentrated attar-style oils and roll-on formats, produced to order in both stock and bespoke profiles.",
      href: "#",
    },
  ],
};

export const capability = {
  eyebrow: "Manufacturing",
  title: "One facility, from raw material to filled drum.",
  body: [
    "Our Sharjah plant is fully integrated: compounding, quality control, and filling under one roof, supported by an inventory of more than two thousand raw materials.",
    "That integration is what lets us move from an approved formula to production without handing your brief to a third party — and it is why formula ownership stays with you throughout.",
  ],
  points: [
    {
      title: "Scalable production",
      body: "Batch capability from sampling volumes through to bulk supply.",
    },
    {
      title: "Dual R&D hubs",
      body: "Creative development in Grasse, analytical and applications work in the UAE.",
    },
    {
      title: "Formula confidentiality",
      body: "Your formulation remains yours, protected under NDA from first brief.",
    },
    {
      title: "Regulatory documentation",
      body: "IFRA conformity, safety data and compliance files supplied with every delivery.",
    },
  ],
};

export const certifications = {
  eyebrow: "Certifications",
  title: "Audited, documented, compliant.",
  intro:
    "Every batch is produced under certified quality and safety systems, with documentation supplied as standard.",
  items: [
    { code: "ISO 9001", label: "Quality management systems" },
    { code: "ISO 22716", label: "Cosmetics good manufacturing practice" },
    { code: "GMP", label: "Good manufacturing practice" },
    { code: "IFRA", label: "Fragrance safety conformity" },
    { code: "Halal", label: "Halal certified production" },
  ],
};

export const presence = {
  eyebrow: "Global presence",
  title: "Five sites. Three continents.",
  intro:
    "Manufacturing, creation and technical support positioned close to the markets we serve.",
  /**
   * Roles and addresses are Luxeo's own wording, taken from luxeolabs.com.
   * Do not paraphrase these — "Creation Center" and "Research & Development
   * Center" are how the client names their own sites.
   */
  locations: [
    {
      id: "grasse",
      city: "Grasse",
      country: "France",
      role: "Creation Center",
      lat: 43.66,
      lon: 6.92,
      address: "279 Route de Cannes, Le Plan de Grasse, 06130 Grasse",
      detail: "Creative development and perfumery, in the home of the craft.",
    },
    {
      id: "istanbul",
      city: "Istanbul",
      country: "Turkey",
      role: "Luxeo Esans Parfumeri",
      lat: 41.04,
      lon: 28.98,
      address:
        "Esentepe Mah. Ecza Sok. Pol Center, C Blok No 4/1 B8, Sisli, Istanbul",
      detail: "Regional operation serving Turkey and the surrounding markets.",
    },
    {
      id: "sharjah",
      city: "Sharjah",
      country: "United Arab Emirates",
      role: "Creative Center, Sales Office & Manufacturing Facility",
      lat: 25.35,
      lon: 55.42,
      address:
        "T5-94 & 95, Sharjah Airport International Free Zone (SAIF Zone), PO Box 513820",
      detail:
        "Fully integrated production: compounding, quality control and filling.",
    },
    {
      id: "dubai",
      city: "Dubai",
      country: "United Arab Emirates",
      role: "Sales Office",
      lat: 25.2,
      lon: 55.27,
      address: "Unit 16-17, Wadima Plaza 1, Corniche Deira, Dubai",
      detail: "Commercial and customer-facing team for the GCC region.",
    },
    {
      id: "mumbai",
      city: "Mumbai",
      country: "India",
      role: "Research & Development Center",
      lat: 19.08,
      lon: 72.88,
      address: "Oberoi Garden Complex, Andheri (E), Mumbai",
      detail: "Applications testing and technical development for South Asia.",
    },
  ],
  /** Arc legs drawn between sites, west to east. */
  route: ["grasse", "istanbul", "sharjah", "dubai", "mumbai"],
};

export const innovation = {
  eyebrow: "Innovation",
  title: "Where fragrance is engineered to inspire.",
  intro:
    "Our perfumery team works alongside analytical labs and olfactive intelligence tools, developing fragrances tailored to function, trend and emotional response.",
  items: [
    {
      name: "Green chemistry",
      body: "Low-VOC, solvent-free and biodegradable formulation routes developed as standard options, not exceptions.",
    },
    {
      name: "Applications testing",
      body: "Performance validated in the finished format — burn, wash, wear and skin — before a formula is signed off.",
    },
    {
      name: "Olfactive intelligence",
      body: "Trend and market data informing brief interpretation, so a formula lands with its intended audience.",
    },
  ],
};

export const perfumers = {
  eyebrow: "Our perfumers",
  title: "The people behind the scent.",
  intro:
    "Great fragrances begin with great minds. Our in-house perfumers bring decades of experience and deep technical expertise to every formula.",
  /**
   * Roster and bios taken from "Our Perfumers- Luxeo Fragrance oils.pdf"
   * (Dec 2025), which supersedes the Jul 2025 website content draft — that
   * older draft names Ahmed Shaaban, who does not appear in the current deck.
   * Portraits are the client's own photography, extracted from the same PDF.
   *
   * `quote` is optional and only present where Luxeo's own material actually
   * carries one. We do not author quotes for named real people.
   */
  people: [
    {
      name: "Flora Gourdon",
      role: "Perfumer",
      photo: "/media/perfumers/flora-gourdon.jpg",
      bio: "With over a decade of expertise, Flora blends artistry and technical mastery to craft fragrances that evoke emotion and memory. Born in the south of France and surrounded by lavender fields, her connection to nature shaped a creative vision spanning fine fragrance, air care, candles and cosmetics.",
      quote:
        "I create to evoke. The right note can change how you feel, and that is the magic I aim for.",
    },
    {
      name: "Ankush Chinchane",
      role: "Senior Perfumer",
      photo: "/media/perfumers/ankush-chinchane.jpg",
      bio: "With more than thirteen years as a senior perfumer, Ankush has created signature compositions across fine fragrance, air care, home care, personal care and hair care. Based in India, his work serves African and Middle Eastern markets, balancing tradition with modern olfactive trends.",
      quote: null as string | null,
    },
  ],
  cta: { label: "Meet the full team", href: "#" },
};

export const sustainability = {
  eyebrow: "Sustainability",
  title: "A core design principle, not a checkbox.",
  body: "From green chemistry to solar-powered operations, we build fragrances with minimal impact and maximum responsibility — and we have committed to a defined set of 2030 targets across environment, people and product.",
  points: [
    "Low-VOC, solvent-free and biodegradable formulation options",
    "Solar-powered facilities operating to zero-waste protocols",
    "Ethically and traceably sourced oud, rose and sandalwood",
    "Compliant with ISO 9001, ISO 22716 and IFRA safety standards",
  ],
  cta: { label: "Read our 2030 commitments", href: "#" },
};

export const enquire = {
  eyebrow: "Start a brief",
  title: "Every drop of fragrance oil is an opportunity.",
  body: "Tell us what you are building. Our team will come back with a route to formulation, indicative MOQs and lead times.",
  /** NEEDS-CLIENT: confirm the reception number before launch (§3.3 click-to-call). */
  phoneDisplay: "+971 6 000 0000",
  phoneHref: "tel:+97160000000",
  email: "hello@luxeolabs.com",
  requestTypes: [
    "Request a quote",
    "Order a sample",
    "Custom fragrance development",
    "General enquiry",
  ],
};

export const nav = {
  items: [
    {
      label: "Company",
      href: "#agenda",
      children: [
        { label: "Who we are", href: "#agenda" },
        { label: "Global presence", href: "#presence" },
        { label: "Sustainability", href: "#sustainability" },
      ],
    },
    {
      label: "Innovate",
      href: "#innovation",
      children: [
        { label: "Technologies", href: "#innovation" },
        { label: "Green chemistry", href: "#innovation" },
      ],
    },
    {
      label: "Create",
      href: "#perfumers",
      children: [
        { label: "Our perfumers", href: "#perfumers" },
        { label: "Development process", href: "#capability" },
      ],
    },
    {
      label: "Produce",
      href: "#capability",
      children: [
        { label: "Manufacturing", href: "#capability" },
        { label: "Certifications", href: "#certifications" },
      ],
    },
    {
      label: "Fragrances",
      href: "#applications",
      children: [
        { label: "Fine fragrance", href: "#applications" },
        { label: "Personal care", href: "#applications" },
        { label: "Home & air care", href: "#applications" },
        { label: "Fabric care", href: "#applications" },
        { label: "Oud, bakhoor & attar", href: "#categories" },
      ],
    },
  ],
  secondary: [
    { label: "Newsroom", href: "#" },
    { label: "Careers", href: "#" },
  ],
};
