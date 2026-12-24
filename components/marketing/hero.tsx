import Link from "next/link";
import type { CSSProperties } from "react";

import { ResultPreview } from "@/components/marketing/result-preview";
import { buttonStyles } from "@/components/ui/button";

function delay(ms: number) {
  return { "--rise-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Faint ruled lines, like exam paper. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[size:100%_40px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pt-24 lg:pb-28">
        <div>
          <p className="animate-rise font-marks text-xs tracking-[0.16em] text-slate-500 uppercase">
            Cambridge O Level · Maths 4024 · Physics 5054
          </p>

          <h1
            className="mt-6 animate-rise font-display text-balance text-[3.25rem] leading-[0.95] tracking-tight text-slate-900 sm:text-7xl lg:text-[5.5rem]"
            style={delay(90)}
          >
            Know your grade <em className="text-brand-700">before</em> the exam.
          </h1>

          <p className="mt-7 max-w-lg animate-rise text-lg leading-relaxed text-slate-600" style={delay(180)}>
            Sit exam-style papers against the clock, get them marked the moment you submit, and see exactly where
            every mark was lost.
          </p>

          <div className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row" style={delay(270)}>
            <Link href="/signup" className={buttonStyles({ className: "h-12 bg-slate-900 px-7 hover:bg-slate-800" })}>
              Start practising free
            </Link>
            <a href="#how-it-works" className={buttonStyles({ variant: "secondary", className: "h-12 px-7" })}>
              See how it works
            </a>
          </div>

          <p className="mt-5 animate-rise text-sm text-slate-500" style={delay(360)}>
            Free during the pilot. No card needed.
          </p>
        </div>

        <ResultPreview />
      </div>
    </section>
  );
}
