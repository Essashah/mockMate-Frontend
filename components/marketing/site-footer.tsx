import Link from "next/link";

import { Logo } from "@/components/logo";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#plans", label: "Plans" },
  { href: "/login", label: "Log in" },
  { href: "/signup", label: "Sign up" },
];

// Cached so the page stays static; the year is fixed at build or revalidation time.
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await copyrightYear();

  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo tone="light" />
          <p className="mt-3 max-w-xs font-prose text-base text-bone-dim">
            Exam-style practice for Cambridge O Level Maths and Physics.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-bone-muted">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-bone">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto w-full max-w-7xl border-t border-white/[0.07] px-5 py-6 font-marks text-[10px] tracking-[0.12em] text-bone-dim uppercase marks-narrow sm:px-8">
        © {year} MockMate. Not affiliated with Cambridge International.
      </div>
    </footer>
  );
}
