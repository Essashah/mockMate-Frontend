"use client";

import * as m from "motion/react-m";

import { cx } from "@/lib/cx";

// Hand-drawn strokes in the examiner's red pen. Each one draws itself in once it is on screen.

type PenProps = {
  className?: string;
  delay?: number;
  /** Draw on mount instead of when scrolled into view (for content above the fold). */
  immediate?: boolean;
};

function stroke(delay: number, immediate: boolean, duration = 0.55) {
  const drawn = { pathLength: 1, opacity: 1 };
  return {
    initial: { pathLength: 0, opacity: 0 },
    ...(immediate ? { animate: drawn } : { whileInView: drawn, viewport: { once: true, margin: "0px 0px -60px 0px" } }),
    transition: {
      pathLength: { duration, ease: [0.65, 0, 0.35, 1] as const, delay },
      opacity: { duration: 0.01, delay },
    },
  };
}

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function PenTick({ className, delay = 0, immediate = false }: PenProps) {
  return (
    <svg viewBox="0 0 32 28" strokeWidth={3} className={cx("text-marker", className)} {...svgProps}>
      <m.path d="M3 15.5c2.6 2.1 5 4.9 7.1 8.4C14.6 14.6 21 7.4 29 3" {...stroke(delay, immediate, 0.45)} />
    </svg>
  );
}

export function PenCross({ className, delay = 0, immediate = false }: PenProps) {
  return (
    <svg viewBox="0 0 28 28" strokeWidth={3} className={cx("text-marker", className)} {...svgProps}>
      <m.path d="M5 4.5c6.4 5.8 12.4 12.4 18.5 19" {...stroke(delay, immediate, 0.3)} />
      <m.path d="M23.5 4c-6.6 5.9-12.7 12.6-19 19.8" {...stroke(delay + 0.25, immediate, 0.3)} />
    </svg>
  );
}

/** A loose ellipse drawn around whatever it sits on. Position it absolutely over the target. */
export function PenCircle({ className, delay = 0, immediate = false }: PenProps) {
  return (
    <svg
      viewBox="0 0 200 100"
      strokeWidth={2.6}
      preserveAspectRatio="none"
      className={cx("pointer-events-none text-marker", className)}
      {...svgProps}
    >
      <m.path
        d="M112 9C64 4 13 17 8 47c-5 31 52 47 102 45 50-2 87-20 82-47-4-24-45-37-93-36"
        vectorEffect="non-scaling-stroke"
        {...stroke(delay, immediate, 0.9)}
      />
    </svg>
  );
}

/** A quick underline, slightly uneven like a real pen stroke. */
export function PenUnderline({ className, delay = 0, immediate = false }: PenProps) {
  return (
    <svg
      viewBox="0 0 300 20"
      strokeWidth={4}
      preserveAspectRatio="none"
      className={cx("pointer-events-none text-marker", className)}
      {...svgProps}
    >
      <m.path
        d="M4 13c48-5 98-8 150-8 46 0 94 3 142 8"
        vectorEffect="non-scaling-stroke"
        {...stroke(delay, immediate, 0.7)}
      />
    </svg>
  );
}
