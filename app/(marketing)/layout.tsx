import { MotionProvider } from "@/components/marketing/motion";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <div className="flex min-h-full flex-col bg-stone-50">{children}</div>
    </MotionProvider>
  );
}
