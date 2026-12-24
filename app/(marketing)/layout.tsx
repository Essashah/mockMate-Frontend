import { marketingFontVariables } from "@/components/marketing/fonts";
import { MotionProvider } from "@/components/marketing/motion";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <div className={`${marketingFontVariables} flex min-h-full flex-col bg-stone-50 font-body`}>{children}</div>
    </MotionProvider>
  );
}
