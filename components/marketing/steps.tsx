import { RevealGroup, RevealItem } from "@/components/marketing/motion";
import { SectionHeading } from "@/components/marketing/section-heading";

const STEPS = [
  {
    title: "Choose",
    body: "Pick Maths or Physics, then a full paper or a single topic you want to tighten up.",
  },
  {
    title: "Sit it",
    body: "Questions load with a timer set to the real exam time, so the pressure feels familiar on the day.",
  },
  {
    title: "Get marked",
    body: "Submit and see your score straight away, with the mark scheme and a worked answer for every question.",
  },
  {
    title: "Improve",
    body: "Scores build up per topic, so you always know which topics to practise next.",
  },
];

export function Steps() {
  return (
    <section aria-labelledby="how-it-works" className="scroll-mt-16 border-t border-stone-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="how-it-works"
          eyebrow="How it works"
          title="Four steps. One honest picture of where you stand."
        />

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <RevealItem key={step.title} className="flex flex-col bg-white p-6 sm:p-8">
              <span aria-hidden="true" className="font-display text-6xl leading-none text-stone-300 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-10 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{step.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
