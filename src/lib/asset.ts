/**
 * Prefixes a public asset path with the deployment base path.
 *
 * Next prefixes `basePath` automatically for <Image> and <Link>, but not for
 * URLs we build by hand — the canvas frame sequence, the fallback video and
 * its poster. Those go through here so the site works both at a domain root
 * and under a sub-path like GitHub Pages' /<repo>/.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE}${path}`;
}
