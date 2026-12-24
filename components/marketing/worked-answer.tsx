import { Reveal, RevealGroup, RevealItem } from "@/components/marketing/motion";
import { SectionHeading } from "@/components/marketing/section-heading";
import { cx } from "@/lib/cx";

type Step = {
  working: string;
  mark: string;
  awarded: boolean;
  comment: string;
};

// The student's working on a sample question, marked line by line.
const STEPS: Step[] = [
  { working: "x = y − 1", mark: "M1", awarded: true, comment: "Rearranged the second equation" },
  { working: "3(y − 1) + 2y = 12", mark: "M1", awarded: true, comment: "Substituted correctly" },
  { working: "5y = 9", mark: "A1", awarded: false, comment: "−3 moved across as −3; should be 5y = 15" },
  { working: "y = 1.8, x = 0.8", mark: "A1", awarded: false, comment: "Follows from the slip above. Answer: x = 2, y = 3" },
];

const POINTS = [
  { term: "The mark scheme", detail: "Method and accuracy marks, written the way Cambridge examiners award them." },
  { term: "A worked answer", detail: "Every step of the correct solution, not just the final number." },
  { term: "Where marks went", detail: "The exact line your working went wrong, so the same slip does not cost you twice." },
];

export function WorkedAnswer() {
  return (
    <section aria-labelledby="marking" className="scroll-mt-16 border-t border-stone-200">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="marking"
            eyebrow="Instant marking"
            title={
              <>
                Every mark, <em>accounted for.</em>
              </>
            }
            lede="A score on its own does not tell you what to fix. Each question comes back with three things."
          />

          <Reveal delay={0.1}>
            <dl className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
              {POINTS.map((point) => (
                <div key={point.term} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-medium text-slate-900">{point.term}</dt>
                  <dd className="text-slate-600">{point.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:pt-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-marks text-[11px] tracking-[0.14em] text-slate-500 uppercase">Question 5 · 4 marks</p>
              <p className="font-marks text-sm text-slate-900 tabular-nums">2/4</p>
            </div>
            <p className="mt-3 text-slate-800">
              Solve the simultaneous equations
              <span className="mt-2 block font-marks text-[15px] text-slate-900">
                3x + 2y = 12
                <br />x − y = −1
              </span>
            </p>

            <RevealGroup className="mt-6 space-y-0 border-t border-dashed border-stone-200">
              {STEPS.map((step) => (
                <RevealItem
                  key={step.working}
                  className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-dashed border-stone-200 py-4"
                >
                  <p className="font-marks text-[15px] text-slate-900">{step.working}</p>
                  <p
                    className={cx(
                      "row-span-2 self-start rounded-md border px-2 py-0.5 font-marks text-xs",
                      step.awarded
                        ? "border-brand-600/30 bg-brand-50 text-brand-800"
                        : "border-stone-200 text-slate-400 line-through",
                    )}
                  >
                    <span className="sr-only">{step.awarded ? "Awarded " : "Not awarded "}</span>
                    {step.mark}
                  </p>
                  <p className={cx("text-sm", step.awarded ? "text-slate-500" : "text-slate-700")}>{step.comment}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-5 text-sm text-slate-600">
              <span className="font-medium text-slate-900">Method marks kept.</span> One sign slip cost both accuracy
              marks.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
