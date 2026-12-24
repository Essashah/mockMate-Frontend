import { Reveal, RevealGroup, RevealItem } from "@/components/marketing/motion";
import { PenCircle, PenCross, PenTick } from "@/components/marketing/pen";
import { SectionHeading } from "@/components/marketing/section-heading";

type Step = {
  working: string;
  mark: string;
  awarded: boolean;
  comment: string;
};

// The student's working on a sample question, marked line by line.
const STEPS: Step[] = [
  { working: "x = y − 1", mark: "M1", awarded: true, comment: "rearranged" },
  { working: "3(y − 1) + 2y = 12", mark: "M1", awarded: true, comment: "substituted" },
  { working: "5y = 9", mark: "A0", awarded: false, comment: "−3 crosses over as +3, so 5y = 15" },
  { working: "y = 1.8, x = 0.8", mark: "A0", awarded: false, comment: "should be x = 2, y = 3" },
];

const POINTS = [
  { term: "The mark scheme", detail: "Method and accuracy marks, written the way Cambridge examiners award them." },
  { term: "A worked answer", detail: "Every step of the correct solution, not just the final number." },
  { term: "Where marks went", detail: "The exact line your working went wrong, so the same slip does not cost you twice." },
];

export function WorkedAnswer() {
  return (
    <section aria-labelledby="marking" className="scroll-mt-16 border-t border-white/[0.07]">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="marking"
            eyebrow="Instant marking"
            title={
              <>
                Every mark, <span className="text-marker">accounted&nbsp;for.</span>
              </>
            }
            lede={
              <>
                A score on its own does not tell you <em className="text-bone">what to fix</em>. Each question comes
                back with three things.
              </>
            }
          />

          <Reveal delay={0.1}>
            <dl className="mt-12 border-t border-white/10">
              {POINTS.map((point, index) => (
                <div key={point.term} className="grid gap-1 border-b border-white/10 py-6 sm:grid-cols-[3rem_11rem_1fr] sm:gap-4">
                  <span aria-hidden="true" className="hidden font-marks text-xs text-marker marks-narrow sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <dt className="font-medium text-bone">{point.term}</dt>
                  <dd className="font-prose text-[17px] leading-relaxed text-bone-muted">{point.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:pt-4">
          {/* A sheet of answer paper, marked in red. */}
          <div className="rotate-[0.8deg] rounded-sm bg-paper p-6 text-ink-950 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.85)] sm:p-9">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink-950/15 pb-4">
              <p className="font-marks text-[10px] tracking-[0.16em] text-ink-700 uppercase marks-narrow">
                Question 5 · 4 marks
              </p>
              <p className="relative font-pen text-3xl leading-none text-marker">
                2/4
                <PenCircle delay={2} className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]" />
              </p>
            </div>

            <p className="mt-5 text-ink-800">Solve the simultaneous equations</p>
            <p className="mt-2 font-marks text-[15px] leading-7 text-ink-950 marks-narrow">
              3x + 2y = 12
              <br />x − y = −1
            </p>

            <RevealGroup className="mt-6 border-t border-ink-950/15">
              {STEPS.map((step, index) => (
                <RevealItem
                  key={step.working}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-ink-950/15 py-4"
                >
                  <div>
                    <p className={step.awarded ? "font-marks text-[15px] text-ink-950 marks-narrow" : "font-marks text-[15px] text-ink-950 line-through decoration-marker decoration-2 marks-narrow"}>
                      {step.working}
                    </p>
                    <p className="mt-1 font-pen text-[17px] leading-snug text-marker">{step.comment}</p>
                  </div>
                  <p className="flex items-center gap-1.5 font-pen text-2xl text-marker">
                    <span className="sr-only">{step.awarded ? "Awarded" : "Not awarded"}</span>
                    {step.awarded ? (
                      <PenTick delay={0.4 + index * 0.3} className="size-7" />
                    ) : (
                      <PenCross delay={0.4 + index * 0.3} className="size-6" />
                    )}
                    {step.mark}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-5 text-sm text-ink-700">
              <span className="font-semibold text-ink-950">Method marks kept.</span> One sign slip cost both accuracy
              marks.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
