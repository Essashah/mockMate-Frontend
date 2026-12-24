"use client";

import * as m from "motion/react-m";

import { CountUp, EASE_OUT } from "@/components/marketing/motion";
import { PenCircle, PenTick } from "@/components/marketing/pen";

type Row = {
  number: number;
  topic: string;
  scored: number;
  available: number;
  note?: string;
};

// Illustrative only: shows the shape of a marked paper, not real student data.
const ROWS: Row[] = [
  { number: 2, topic: "Standard form", scored: 2, available: 2 },
  { number: 5, topic: "Simultaneous equations", scored: 4, available: 4 },
  { number: 8, topic: "Circle theorems", scored: 2, available: 5, note: "state the angle in a semicircle" },
  { number: 11, topic: "Vectors", scored: 3, available: 6, note: "method fine, final vector wrong" },
  { number: 14, topic: "Probability", scored: 1, available: 3, note: "multiply along the branches" },
];

const START = 0.5;

export function ResultPreview() {
  return (
    <div className="relative">
      <m.figure
        initial={{ opacity: 0, y: 28, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
        className="relative rounded-2xl border border-white/10 bg-ink-900 p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-7"
      >
        <figcaption className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/10 pb-4">
          <div>
            <p className="font-marks text-[10px] tracking-[0.16em] text-bone-dim uppercase marks-narrow">Sample result</p>
            <p className="mt-1.5 font-medium text-bone">Mathematics 4024 · Mock paper</p>
          </div>
          <p className="hidden font-marks text-[10px] tracking-[0.12em] text-bone-dim uppercase marks-narrow sm:block">
            Marked on submit
          </p>
        </figcaption>

        <div className="flex items-end justify-between gap-6 py-7">
          <div>
            <p className="text-sm text-bone-dim">Score</p>
            <p className="relative mt-2 inline-block font-marks text-5xl font-medium tracking-tight text-bone tabular-nums marks-narrow">
              <CountUp value={74} delay={START} />
              <span className="text-2xl text-bone-dim">/100</span>
              <PenCircle immediate delay={START + 1.5} className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)]" />
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-bone-dim">Predicted grade</p>
            <m.p
              initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: START + 2.1 }}
              className="mt-1 font-pen text-7xl leading-none text-marker"
            >
              B
            </m.p>
          </div>
        </div>

        <ul className="space-y-4">
          {ROWS.map((row, index) => {
            const full = row.scored === row.available;
            return (
              <li key={row.number} className="text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-bone">
                    <span className="mr-2 font-marks text-[11px] text-bone-dim marks-narrow">Q{row.number}</span>
                    {row.topic}
                  </p>
                  <p className="flex items-center gap-2 font-marks text-xs text-bone tabular-nums marks-narrow">
                    {full && <PenTick immediate delay={START + 0.6 + index * 0.12} className="size-4" />}
                    {row.scored}/{row.available}
                  </p>
                </div>
                <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
                  <m.div
                    className={full ? "h-full origin-left bg-bone" : "h-full origin-left bg-bone-dim/60"}
                    style={{ width: `${(row.scored / row.available) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: START + index * 0.12 }}
                  />
                </div>
                {row.note && (
                  <m.p
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: START + 1 + index * 0.15 }}
                    className="mt-1 font-pen text-[15px] text-marker-soft"
                  >
                    {row.note}
                  </m.p>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-7 border-t border-dashed border-white/10 pt-4 text-sm text-bone-muted">
          <span className="font-medium text-bone">To reach an A,</span> practise circle theorems, vectors and
          probability next.
        </p>
      </m.figure>
    </div>
  );
}
