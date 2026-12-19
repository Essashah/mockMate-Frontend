import Link from "next/link";

import { cx } from "@/lib/cx";

import { isActive, type NavLink } from "./links";

type NavListProps = {
  links: readonly NavLink[];
  /** Omitted in the static shell, where the URL (and so the active link) is not known yet. */
  pathname?: string;
};

export function NavList({ links, pathname }: NavListProps) {
  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {links.map((link) => {
          const active = pathname !== undefined && isActive(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
                  active ? "bg-brand-50 text-brand-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
