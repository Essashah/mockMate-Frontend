"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { signOut } from "@/app/(auth)/actions";
import { cx } from "@/lib/cx";

import { isActive, type NavLink } from "./links";
import { useDismissable } from "./use-dismiss";
import { Avatar, type ShellUser } from "./user-menu";

const itemBase =
  "flex h-11 w-full items-center rounded-lg px-3 text-base font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-600";

export function MobileNav({ links, user }: { links: readonly NavLink[]; user: ShellUser }) {
  const pathname = usePathname();
  const { open, setOpen, containerRef } = useDismissable<HTMLDivElement>();

  return (
    <div ref={containerRef} className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className={cx(
          "grid size-11 place-items-center rounded-lg text-slate-700 hover:bg-slate-100",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-20 border-b border-slate-200 bg-white px-4 pt-2 pb-4 shadow-lg"
        >
          <nav aria-label="Main">
            <ul className="space-y-1">
              {links.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        itemBase,
                        active ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:bg-slate-100",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-3 px-3 pb-2">
              <Avatar name={user.name} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
                {user.email && <p className="truncate text-sm text-slate-500">{user.email}</p>}
              </div>
            </div>
            <Link href="/account" className={cx(itemBase, "text-slate-700 hover:bg-slate-100")}>
              Account settings
            </Link>
            <form action={signOut}>
              <button type="submit" className={cx(itemBase, "text-slate-700 hover:bg-slate-100")}>
                Sign out
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
