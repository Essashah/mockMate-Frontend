import Link from "next/link";

import { cx } from "@/lib/cx";

type LogoProps = {
  href?: string;
  className?: string;
  /** "light" for dark backgrounds such as the marketing pages. */
  tone?: "dark" | "light";
};

export function Logo({ href = "/", className, tone = "dark" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center gap-2 rounded-md text-lg font-semibold tracking-tight",
        tone === "light" ? "text-bone" : "text-slate-900",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600",
        className,
      )}
    >
      <span
        className={cx(
          "grid size-7 place-items-center rounded-md",
          tone === "light" ? "bg-marker text-ink-950" : "bg-brand-700 text-white",
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="none">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      MockMate
    </Link>
  );
}
