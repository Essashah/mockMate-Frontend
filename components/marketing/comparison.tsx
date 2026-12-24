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
    <section aria-labelledby="why" className="bg-paper text-ink-950">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          id="why"
          tone="paper"
          eyebrow="Why MockMate"
          title="Practice that answers back."
          lede={
            <>
              Academies and past-paper sites give you questions. MockMate tells you{" "}
              <em className="text-ink-950">how you did on them</em>, and what to do next.
            </>
          }
        />

        <div className="mt-16 lg:mt-24">
          <div className="hidden grid-cols-2 gap-10 border-b border-ink-950/15 pb-4 font-marks text-[11px] tracking-[0.16em] text-ink-700 uppercase marks-narrow sm:grid">
            <p>The usual way</p>
            <p>With MockMate</p>
          </div>
          <RevealGroup className="divide-y divide-ink-950/15">
            {ROWS.map((row) => (
              <RevealItem key={row.usual} className="grid gap-2 py-7 sm:grid-cols-2 sm:items-baseline sm:gap-10">
                <p className="text-ink-700 line-through decoration-marker decoration-2">
                  <span className="sr-only">The usual way: </span>
                  {row.usual}
                </p>
                <p className="font-display-tight text-3xl leading-tight font-semibold sm:text-4xl">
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
