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
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-500">
            Exam-style practice for Cambridge O Level Maths and Physics.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-slate-900">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto w-full max-w-6xl border-t border-stone-200 px-5 py-6 text-xs text-slate-500 sm:px-8">
        © {year} MockMate. Not affiliated with Cambridge International.
      </div>
    </footer>
  );
}
