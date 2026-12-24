import type { Viewport } from "next";
import Link from "next/link";

import { AuthAside } from "@/components/auth/auth-aside";
import { Logo } from "@/components/logo";
import { marketingFontVariables } from "@/components/marketing/fonts";
import { MotionProvider } from "@/components/marketing/motion";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <div
        data-surface="ink"
        className={`${marketingFontVariables} grid flex-1 bg-ink-950 font-body text-bone selection:bg-marker selection:text-ink-950 lg:grid-cols-[1fr_1.1fr]`}
      >
        <div className="flex min-h-dvh flex-col px-5 py-5 sm:px-10">
          <div className="flex h-11 items-center justify-between">
            <Logo tone="light" animated />
            <Link href="/" className="text-sm text-bone-muted transition-colors hover:text-bone">
              Back to home
            </Link>
          </div>

          <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-14">{children}</main>

          <p className="font-marks text-[10px] tracking-[0.12em] text-bone-dim uppercase marks-narrow">
            Free during the pilot <span className="text-marker">·</span> No card needed
          </p>
        </div>

        <AuthAside />
      </div>
    </MotionProvider>
  );
}
