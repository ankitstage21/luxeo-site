import type { ReactNode, CSSProperties } from "react";

/**
 * Fades content up as it scrolls into view.
 *
 * Deliberately has no JavaScript: the motion comes from a CSS scroll-driven
 * animation (see .reveal-init in globals.css). That means content is visible
 * by default and the animation is pure enhancement — it cannot leave the page
 * blank if scripts fail, if the tab is suspended, or on a browser without
 * view() timeline support.
 *
 * `delay` staggers siblings by nudging the animation range rather than using
 * animation-delay, which has no effect on a scroll-driven timeline.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
}) {
  const style = delay
    ? ({ "--reveal-offset": `${Math.min(delay / 12, 14)}%` } as CSSProperties)
    : undefined;

  return (
    <Tag className={`reveal-init ${className}`} style={style}>
      {children}
    </Tag>
  );
}
