import Link from "next/link";

import { Logo } from "@/components/logo";
import { buttonStyles } from "@/components/ui/button";

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#marking", label: "Marking" },
  { href: "#plans", label: "Plans" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-slate-600">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-slate-900">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/login" className={buttonStyles({ variant: "ghost", size: "sm" })}>
            Log in
          </Link>
          <Link href="/signup" className={buttonStyles({ size: "sm", className: "bg-slate-900 hover:bg-slate-800" })}>
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
