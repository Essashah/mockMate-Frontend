import { PenCircle, PenTick, PenUnderline } from "@/components/marketing/pen";

// Illustrative marking, matching the landing page's sample result.
const LINES = [
  { topic: "Standard form", marks: "2/2" },
  { topic: "Simultaneous equations", marks: "4/4" },
  { topic: "Trigonometry", marks: "5/5" },
];

/** The paper panel beside the auth forms on wide screens. Decorative. */
export function AuthAside() {
  return (
    <aside
      aria-hidden="true"
      className="relative hidden overflow-hidden bg-paper text-ink-950 lg:flex lg:flex-col lg:justify-between lg:p-14 xl:p-20"
    >
      {/* Ruled lines and a red margin, like answer paper. */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.07)_1px,transparent_1px)] bg-[size:100%_44px]" />
      <div className="pointer-events-none absolute inset-y-0 left-10 w-px bg-marker/50" />

      <p className="relative font-marks text-[11px] tracking-[0.18em] text-ink-700 uppercase marks-narrow">
        Cambridge O Level <span className="text-marker">/</span> Maths 4024 <span className="text-marker">/</span>{" "}
        Physics 5054
      </p>

      <div className="relative">
        <p className="max-w-xl font-display-tight text-7xl leading-[0.88] font-bold xl:text-8xl">
          Know your grade{" "}
          <span className="relative inline-block text-marker">
            before
            <PenUnderline immediate delay={0.8} className="absolute -bottom-[0.06em] left-0 h-[0.14em] w-full" />
          </span>{" "}
          the exam.
        </p>

        <div className="mt-14 max-w-md -rotate-1 rounded-sm bg-white/70 p-6 shadow-[0_30px_80px_-40px_rgba(10,10,10,0.5)]">
          <div className="flex items-end justify-between border-b border-ink-950/10 pb-4">
            <div>
              <p className="font-marks text-[10px] tracking-[0.16em] text-ink-700 uppercase marks-narrow">Sample result</p>
              <p className="relative mt-2 inline-block font-marks text-4xl font-medium tabular-nums marks-narrow">
                74<span className="text-xl text-ink-700">/100</span>
                <PenCircle
                  immediate
                  delay={1.3}
                  className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]"
                />
              </p>
            </div>
            <p className="-rotate-6 font-pen text-6xl leading-none text-marker">B</p>
          </div>
          <ul className="mt-3 space-y-2.5">
            {LINES.map((line, index) => (
              <li key={line.topic} className="flex items-center justify-between text-sm">
                <span>{line.topic}</span>
                <span className="flex items-center gap-2 font-marks text-xs tabular-nums marks-narrow">
                  <PenTick immediate delay={1.8 + index * 0.2} className="size-4" />
                  {line.marks}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="relative max-w-sm font-prose text-lg text-ink-700">
        Marked the moment you submit, with a worked answer for every question. Free during the pilot.
      </p>
    </aside>
  );
}
