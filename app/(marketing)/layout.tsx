import { marketingFontVariables } from "@/components/marketing/fonts";
import { MotionProvider } from "@/components/marketing/motion";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <div className={`${marketingFontVariables} flex min-h-full flex-col bg-ink-950 font-body text-bone selection:bg-marker selection:text-ink-950`}>{children}</div>
    </MotionProvider>
  );
}
