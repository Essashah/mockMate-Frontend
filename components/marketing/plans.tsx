import Link from "next/link";

import { Reveal } from "@/components/marketing/motion";
import { SectionHeading } from "@/components/marketing/section-heading";
import { ctaStyles } from "@/components/marketing/cta";

// Mirrors the feature table in the backend's MVP plan. Keep both in step.
const FEATURES = [
  {
    name: "Topic practice",
    detail: "Marked instantly, with worked answers",
    free: "10 questions a day",
    paid: "Unlimited",
  },
  {
    name: "Full timed papers",
    detail: "In the real exam format",
    free: "1 a month",
    paid: "Unlimited",
  },
  {
    name: "Progress by topic",
    detail: "How you are doing across the syllabus",
    free: "Basic scores",
    paid: "Predicted grade, weak-topic dashboard and practice plan",
  },
  {
    name: "AI tutor",
    detail: "Ask why any step works",
    free: "Not included",
    paid: "Included",
  },
];

const PLANS = [
  { key: "free", name: "Free", status: "Open to everyone now" },
  { key: "paid", name: "Paid", status: "Coming after the pilot" },
] as const;

export function Plans() {
  return (
    <section aria-labelledby="plans" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          id="plans"
          eyebrow="Plans"
          title="Start free. Stay free if it is enough."
          lede={
            <>
              The free plan is built to be <em className="text-bone">useful on its own</em>. Paid adds unlimited
              practice, a predicted grade and the tutor.
            </>
          }
        />

        <Reveal delay={0.1} className="mt-16 lg:mt-24">
          <div className="hidden overflow-hidden rounded-2xl border border-white/10 sm:block">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">What the free and paid plans include</caption>
              <thead>
                <tr className="border-b border-white/10 align-bottom">
                  <th scope="col" className="w-[38%] p-5 sm:p-6">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="p-5 sm:p-6">
                    <p className="font-display-tight text-5xl font-bold text-bone">Free</p>
                    <p className="mt-2 font-marks text-[10px] font-normal tracking-[0.14em] whitespace-nowrap text-bone-dim uppercase marks-narrow">Open to everyone now</p>
                  </th>
                  <th scope="col" className="bg-ink-850 p-5 sm:p-6">
                    <p className="font-display-tight text-5xl font-bold text-bone">Paid</p>
                    <p className="mt-2 font-marks text-[10px] font-normal tracking-[0.14em] whitespace-nowrap text-marker uppercase marks-narrow">Coming after the pilot</p>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {FEATURES.map((feature) => (
                  <tr key={feature.name} className="align-top">
                    <th scope="row" className="p-5 font-normal sm:p-6">
                      <p className="font-medium text-bone">{feature.name}</p>
                      <p className="mt-1 text-sm text-bone-dim">{feature.detail}</p>
                    </th>
                    <td className="p-5 text-bone-muted sm:p-6">{feature.free}</td>
                    <td className="bg-ink-850 p-5 text-bone sm:p-6">{feature.paid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phones: one card per plan, so neither column hides behind a sideways scroll. */}
          <div className="grid gap-4 sm:hidden">
            {PLANS.map((plan) => (
              <div
                key={plan.key}
                className={plan.key === "paid" ? "rounded-2xl border border-white/10 bg-ink-850 p-5" : "rounded-2xl border border-white/10 p-5"}
              >
                <h3 className="font-display-tight text-5xl font-bold text-bone">{plan.name}</h3>
                <p className={plan.key === "paid" ? "mt-2 font-marks text-[10px] tracking-[0.14em] text-marker uppercase marks-narrow" : "mt-2 font-marks text-[10px] tracking-[0.14em] text-bone-dim uppercase marks-narrow"}>
                  {plan.status}
                </p>
                <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  {FEATURES.map((feature) => (
                    <div key={feature.name} className="py-3">
                      <dt className="text-sm text-bone-dim">{feature.name}</dt>
                      <dd className="mt-0.5 text-bone">{feature[plan.key]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-md font-prose text-base text-bone-dim">
            Everything is free while we run the pilot. Paid features are switched on per student for now, with no
            payment taken.
          </p>
          <Link href="/signup" className={ctaStyles("solid")}>
            Create a free account
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
