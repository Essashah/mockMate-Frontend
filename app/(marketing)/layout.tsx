import type { Viewport } from "next";

import { marketingFontVariables } from "@/components/marketing/fonts";
import { MotionProvider } from "@/components/marketing/motion";

// Dark browser chrome on phones to match the page.
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <div data-surface="ink" className={`${marketingFontVariables} flex min-h-full flex-col bg-ink-950 font-body text-bone selection:bg-marker selection:text-ink-950`}>{children}</div>
    </MotionProvider>
  );
}
