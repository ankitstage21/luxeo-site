import type { NextConfig } from "next";

/**
 * `NEXT_PUBLIC_BASE_PATH` lets the same build deploy either at a domain root
 * (empty) or under a sub-path such as GitHub Pages' /<repo>/.
 * It is exposed to the client so the canvas frame URLs, which are built by
 * hand in CinematicHero, can be prefixed the same way Next prefixes <Image>.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Fully static output — the whole site is prerendered, so there is no server
  // to optimise images at request time.
  output: "export",
  basePath: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
