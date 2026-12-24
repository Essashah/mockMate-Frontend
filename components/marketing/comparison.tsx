import { RevealGroup, RevealItem } from "@/components/marketing/motion";
import { SectionHeading } from "@/components/marketing/section-heading";

const ROWS = [
  { usual: "Papers marked days later, or never", mockmate: "Marked instantly, showing where each mark was lost" },
  { usual: "The same past papers everyone has seen", mockmate: "Fresh questions every time" },
  { usual: "One teacher for forty students", mockmate: "Your next paper is built from your weak topics" },
  { usual: "Fixed class times", mockmate: "Practise any time, even the night before the exam" },
  { usual: "Expensive", mockmate: "A fraction of the price" },
];

export function Comparison() {
  return (
    <section aria-labelledby="why" className="bg-slate-950 text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="why"
          tone="dark"
          eyebrow="Why MockMate"
          title="Practice that answers back."
          lede="Academies and past-paper sites give you questions. MockMate tells you how you did on them, and what to do next."
        />

        <div className="mt-14 lg:mt-20">
          <div className="hidden grid-cols-2 gap-10 border-b border-white/10 pb-4 font-marks text-xs tracking-[0.14em] text-slate-400 uppercase sm:grid">
            <p>The usual way</p>
            <p>With MockMate</p>
          </div>
          <RevealGroup className="divide-y divide-white/10">
            {ROWS.map((row) => (
              <RevealItem key={row.usual} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-10">
                <p className="text-slate-400 line-through decoration-slate-500">
                  <span className="sr-only">The usual way: </span>
                  {row.usual}
                </p>
                <p className="text-lg text-white">
                  <span className="sr-only">With MockMate: </span>
                  {row.mockmate}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
