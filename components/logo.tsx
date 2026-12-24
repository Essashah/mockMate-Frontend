import Link from "next/link";

import { cx } from "@/lib/cx";

type LogoProps = {
  href?: string;
  className?: string;
  /** "light" for dark backgrounds such as the marketing pages. */
  tone?: "dark" | "light";
  /** Draw the mark in like a pen stroke when the page loads. */
  animated?: boolean;
};

/**
 * The MockMate mark: an M whose last stroke rises into an examiner's tick.
 * Drawn as one stroke so it can be animated like a pen.
 */
export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cx("text-marker", className)}
    >
      <path d="M5 27V7l11 13L29 3" pathLength={1} className={animated ? "animate-draw" : undefined} />
    </svg>
  );
}

export function Logo({ href = "/", className, tone = "dark", animated = false }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="MockMate home"
      className={cx(
        "inline-flex items-center gap-2 rounded-md font-display-tight text-[1.4rem] leading-none font-bold",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marker",
        tone === "light" ? "text-bone" : "text-slate-900",
        className,
      )}
    >
      <LogoMark animated={animated} className="size-6" />
      <span aria-hidden="true">MockMate</span>
    </Link>
  );
}
