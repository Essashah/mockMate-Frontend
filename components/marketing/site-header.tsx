"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { ctaStyles } from "@/components/marketing/cta";
import { cx } from "@/lib/cx";

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#marking", label: "Marking" },
  { href: "#plans", label: "Plans" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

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
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/login" className={ctaStyles("quiet", "sm")}>
            Log in
          </Link>
          <Link href="/signup" className={ctaStyles("solid", "sm")}>
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
