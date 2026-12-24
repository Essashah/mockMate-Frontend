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
    <section aria-labelledby="how-it-works" className="scroll-mt-16 border-t border-white/[0.07]">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading id="how-it-works" eyebrow="How it works" title="Four steps. One honest picture of where you stand." />

        <RevealGroup className="mt-16 grid border-t border-white/10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <RevealItem
              key={step.title}
              className="group flex flex-col border-b border-white/10 py-8 sm:px-6 sm:odd:border-r lg:border-r lg:last:border-r-0 lg:first:pl-0"
            >
              <span
                aria-hidden="true"
                className="font-display-tight text-8xl leading-none font-bold text-transparent tabular-nums transition-colors duration-500 [-webkit-text-stroke:1.5px_rgba(236,232,225,0.28)] group-hover:[-webkit-text-stroke-color:var(--color-marker)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-12 text-xl font-semibold text-bone">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-bone-muted">{step.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
