"use client";

import * as m from "motion/react-m";

import { CountUp, EASE_OUT } from "@/components/marketing/motion";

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
  { number: 8, topic: "Circle theorems", scored: 2, available: 5, note: "Angle in a semicircle not stated" },
  { number: 11, topic: "Vectors", scored: 3, available: 6, note: "Method correct, final column vector wrong" },
  { number: 14, topic: "Probability", scored: 1, available: 3, note: "Tree diagram branches not multiplied" },
];

const START = 0.5;

export function ResultPreview() {
  return (
    <div className="relative">
      {/* A second sheet behind the first, so the card reads as a stack of marked papers. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.5deg] rounded-2xl border border-stone-200 bg-white/60"
      />

      <m.figure
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
        className="relative rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-7"
      >
        <figcaption className="flex items-baseline justify-between gap-4 border-b border-dashed border-stone-200 pb-4">
          <div>
            <p className="font-marks text-[11px] tracking-[0.14em] text-slate-500 uppercase">Sample result</p>
            <p className="mt-1 font-medium text-slate-900">Mathematics 4024 · Mock paper</p>
          </div>
          <p className="hidden font-marks text-xs text-slate-500 sm:block">Marked on submit</p>
        </figcaption>

        <div className="flex items-end justify-between gap-6 py-6">
          <div>
            <p className="text-sm text-slate-500">Score</p>
            <p className="mt-1 font-marks text-5xl font-medium tracking-tight text-slate-900 tabular-nums">
              <CountUp value={74} delay={START} />
              <span className="text-2xl text-slate-400">/100</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Predicted grade</p>
            <m.p
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: START + 1.2 }}
              className="mt-1 font-display text-6xl leading-none text-brand-700"
            >
              B
            </m.p>
          </div>
        </div>

        <ul className="space-y-3.5">
          {ROWS.map((row, index) => {
            const full = row.scored === row.available;
            return (
              <li key={row.number} className="text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-slate-700">
                    <span className="mr-2 font-marks text-xs text-slate-400">Q{row.number}</span>
                    {row.topic}
                  </p>
                  <p className="font-marks text-xs text-slate-900 tabular-nums">
                    {row.scored}/{row.available}
                  </p>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-stone-100">
                  <m.div
                    className={full ? "h-full origin-left bg-brand-600" : "h-full origin-left bg-slate-400"}
                    style={{ width: `${(row.scored / row.available) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: START + index * 0.12 }}
                  />
                </div>
                {row.note && <p className="mt-1 text-xs text-slate-500">{row.note}</p>}
              </li>
            );
          })}
        </ul>

        <m.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: START + 1.6 }}
          className="mt-6 border-t border-dashed border-stone-200 pt-4 text-sm text-slate-600"
        >
          <span className="font-medium text-slate-900">To reach an A,</span> practise circle theorems, vectors and
          probability next.
        </m.p>
      </m.figure>
    </div>
  );
}
