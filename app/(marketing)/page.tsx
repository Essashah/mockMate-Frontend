import { ClosingCta } from "@/components/marketing/closing-cta";
import { Comparison } from "@/components/marketing/comparison";
import { Hero } from "@/components/marketing/hero";
import { Plans } from "@/components/marketing/plans";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { Steps } from "@/components/marketing/steps";
import { WorkedAnswer } from "@/components/marketing/worked-answer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Steps />
        <WorkedAnswer />
        <Comparison />
        <Plans />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
