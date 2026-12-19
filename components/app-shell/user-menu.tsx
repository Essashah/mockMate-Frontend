"use client";

import Link from "next/link";

import { signOut } from "@/app/(auth)/actions";
import { cx } from "@/lib/cx";

import { useDismissable } from "./use-dismiss";

export type ShellUser = { name: string; email: string | null };

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? "?").slice(0, 2);
  return letters.toUpperCase();
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

const menuItem =
  "block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900 " +
  "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-600";

/** Desktop account menu. On small screens the same items live in MobileNav. */
export function UserMenu({ user }: { user: ShellUser }) {
  const { open, setOpen, containerRef } = useDismissable<HTMLDivElement>();

  return (
    <div ref={containerRef} className="relative hidden md:block">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="user-menu"
        onClick={() => setOpen(!open)}
        className={cx(
          "flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm font-medium text-slate-700 transition-colors",
          "hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
        )}
      >
        <Avatar name={user.name} />
        <span className="max-w-40 truncate">{user.name}</span>
        <svg viewBox="0 0 16 16" className="size-4 text-slate-400" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          id="user-menu"
          className="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
        >
          <div className="border-b border-slate-100 px-3 pt-1.5 pb-2.5">
            <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
            {user.email && <p className="truncate text-sm text-slate-500">{user.email}</p>}
          </div>
          <ul className="pt-1.5">
            <li>
              <Link href="/account" className={menuItem}>
                Account settings
              </Link>
            </li>
            <li>
              <form action={signOut}>
                <button type="submit" className={menuItem}>
                  Sign out
                </button>
              </form>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
