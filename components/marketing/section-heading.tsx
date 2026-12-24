import type { ReactNode } from "react";

import { Reveal } from "@/components/marketing/motion";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, lede, tone = "light", className }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={cx("max-w-2xl", className)}>
      <p className={cx("font-marks text-xs tracking-[0.16em] uppercase", dark ? "text-slate-400" : "text-slate-500")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cx(
          "mt-4 font-display text-4xl text-balance leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-slate-900",
        )}
      >
        {title}
      </h2>
      {lede && (
        <p className={cx("mt-5 text-lg leading-relaxed", dark ? "text-slate-300" : "text-slate-600")}>{lede}</p>
      )}
    </Reveal>
  );
}
