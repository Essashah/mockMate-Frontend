import Link from "next/link";

import { ctaStyles } from "@/components/marketing/cta";
import { Reveal } from "@/components/marketing/motion";
import { PenUnderline } from "@/components/marketing/pen";

export function ClosingCta() {
  return (
    <section aria-labelledby="start" className="relative overflow-hidden border-t border-white/[0.07]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(236,232,225,0.04)_1px,transparent_1px)] bg-[size:100%_44px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-28 text-center sm:px-8 sm:py-40">
        <Reveal>
          <h2
            id="start"
            className="mx-auto max-w-5xl font-display-tight text-6xl leading-[0.88] font-bold text-balance text-bone sm:text-8xl lg:text-[8.5rem]"
          >
            Your next paper is ready{" "}
            <span className="relative inline-block text-marker">
              when you are.
              <PenUnderline delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.12em] w-full" />
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-md font-prose text-xl text-bone-muted sm:text-[1.35rem]">
            Sign up in under a minute and sit your first set of questions <em className="text-bone">tonight</em>.
          </p>
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/signup" className={ctaStyles("solid")}>
              Start practising free
            </Link>
            <Link href="/login" className={ctaStyles("outline")}>
              I already have an account
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
