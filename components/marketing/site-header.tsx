"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { ctaStyles } from "@/components/marketing/cta";
import { MobileMenu } from "@/components/marketing/mobile-menu";
import { useActiveSection } from "@/components/marketing/use-active-section";
import { cx } from "@/lib/cx";

const NAV = [
  { id: "how-it-works", label: "How it works" },
  { id: "marking", label: "Marking" },
  { id: "plans", label: "Plans" },
] as const;

const SECTION_IDS = NAV.map((item) => item.id);

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="sticky top-0 z-40 h-16 px-3 sm:px-5">
      {/* Full width and borderless at the top; a floating capsule once the page scrolls. */}
      <div
        className={cx(
          "mx-auto flex h-full items-center justify-between gap-6 border transition-[max-width,height,margin,padding,background-color,border-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "mt-3 h-12 max-w-4xl rounded-full border-white/10 bg-ink-900/80 pr-1.5 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "max-w-7xl rounded-none border-transparent bg-transparent px-2 sm:px-3",
        )}
      >
        <Logo tone="light" animated />

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-bone-muted">
            {NAV.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? "location" : undefined}
                    className={cx(
                      "relative py-1 transition-colors hover:text-bone",
                      current && "text-bone",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-marker transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        current ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <Link href="/login" className={ctaStyles("quiet", "sm")}>
              Log in
            </Link>
          </div>
          <Link href="/signup" className={ctaStyles("solid", "sm")}>
            Start free
          </Link>
          <div className="md:hidden">
            <MobileMenu links={NAV} />
          </div>
        </div>
      </div>
    </header>
  );
}
