import Link from "next/link";

import { Logo } from "@/components/logo";
import { ctaStyles } from "@/components/marketing/cta";

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#marking", label: "Marking" },
  { href: "#plans", label: "Plans" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-ink-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo tone="light" animated />

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-9 text-sm text-bone-muted">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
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
