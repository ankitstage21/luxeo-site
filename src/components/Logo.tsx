import { asset } from "@/lib/asset";

/**
 * Luxeo wordmark.
 *
 * The supplied artwork is a flat single-colour mark on transparency, so it is
 * driven as a CSS mask rather than an <img>. That lets one asset render in the
 * client's own green on light surfaces and in Bone over the dark hero film —
 * the green measures only 2.25:1 on Fir-deep and would be illegible there.
 *
 * The mark is decorative here because the anchor wrapping it carries the
 * accessible name, so it is hidden from assistive tech.
 */
export default function Logo({
  tone,
  className = "",
  width = 128,
}: {
  /** "light" = Bone, for use over the dark hero. "dark" = the brand green. */
  tone: "light" | "dark";
  className?: string;
  width?: number;
}) {
  const src = asset("/media/luxeo-logo.png");
  // Intrinsic artwork is 945 x 350
  const height = Math.round((width / 945) * 350);

  return (
    <span
      aria-hidden
      className={`block transition-colors duration-300 ${className}`}
      style={{
        width,
        height,
        backgroundColor:
          tone === "light" ? "var(--color-bone)" : "var(--color-logo)",
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
