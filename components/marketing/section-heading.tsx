import type { ReactNode } from "react";

import { Reveal } from "@/components/marketing/motion";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  /** "paper" for the light sections that sit on the off-white background. */
  tone?: "ink" | "paper";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  tone = "ink",
  className,
}: SectionHeadingProps) {
  const paper = tone === "paper";
  return (
    <Reveal className={cx("max-w-3xl", className)}>
      <p
        className={cx(
          "flex items-center gap-3 font-marks text-[11px] tracking-[0.18em] uppercase marks-narrow",
          paper ? "text-ink-700" : "text-bone-dim",
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-marker" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cx(
          "mt-6 font-display-tight text-5xl leading-[0.9] font-bold text-balance sm:text-6xl lg:text-7xl",
          paper ? "text-ink-950" : "text-bone",
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cx(
            "mt-6 max-w-xl font-prose text-xl leading-[1.55] sm:text-[1.35rem]",
            paper ? "text-ink-700" : "text-bone-muted",
          )}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}
