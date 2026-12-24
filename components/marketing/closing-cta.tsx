import Link from "next/link";

import { Reveal } from "@/components/marketing/motion";
import { buttonStyles } from "@/components/ui/button";

export function ClosingCta() {
  return (
    <section aria-labelledby="start" className="border-t border-stone-200">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal>
          <h2
            id="start"
            className="mx-auto max-w-3xl font-display text-balance text-5xl leading-[0.98] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
          >
            Your next paper is ready <em className="text-brand-700">when you are.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg text-slate-600">
            Sign up in under a minute and sit your first set of questions tonight.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/signup" className={buttonStyles({ className: "h-12 bg-slate-900 px-8 hover:bg-slate-800" })}>
              Start practising free
            </Link>
            <Link href="/login" className={buttonStyles({ variant: "secondary", className: "h-12 px-8" })}>
              I already have an account
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
