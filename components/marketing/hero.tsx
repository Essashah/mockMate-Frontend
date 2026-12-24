import Link from "next/link";
import type { CSSProperties } from "react";

import { ctaStyles } from "@/components/marketing/cta";
import { PenUnderline } from "@/components/marketing/pen";
import { ResultPreview } from "@/components/marketing/result-preview";

function delay(ms: number) {
  return { "--rise-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Exam paper, after dark: faint ruled lines and a red margin. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(236,232,225,0.045)_1px,transparent_1px)] bg-[size:100%_44px] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3 w-px bg-marker/40 sm:left-6 lg:left-10 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-5 pt-16 pb-24 sm:px-8 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:pt-28 lg:pb-32">
        <div>
          <p className="animate-rise font-marks text-[11px] tracking-[0.18em] text-bone-dim uppercase marks-narrow">
            Cambridge O Level <span className="text-marker">/</span> Maths 4024{" "}
            <span className="text-marker">/</span> Physics 5054
          </p>

          <h1
            className="mt-7 animate-rise font-display-tight text-[3.9rem] leading-[0.88] font-bold text-balance text-bone sm:text-8xl lg:text-[7.5rem]"
            style={delay(90)}
          >
            Know your grade{" "}
            <span className="relative inline-block text-marker">
              before
              <PenUnderline immediate delay={1} className="absolute -bottom-[0.06em] left-0 h-[0.14em] w-full" />
            </span>{" "}
            the exam.
          </h1>

          <p
            className="mt-9 max-w-md animate-rise font-prose text-xl leading-[1.55] text-bone-muted sm:text-[1.35rem]"
            style={delay(180)}
          >
            Sit exam-style papers against the clock, get them marked{" "}
            <em className="text-bone">the moment you submit</em>, and see exactly where every mark was lost.
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 sm:flex-row" style={delay(270)}>
            <Link href="/signup" className={ctaStyles("solid")}>
              Start practising free
            </Link>
            <a href="#how-it-works" className={ctaStyles("outline")}>
              See how it works
            </a>
          </div>

          <p className="mt-6 animate-rise font-marks text-[11px] tracking-[0.14em] text-bone-dim uppercase marks-narrow" style={delay(360)}>
            Free during the pilot <span className="text-marker">·</span> No card needed
          </p>
        </div>

        <ResultPreview />
      </div>
    </section>
  );
}
