import type { ComponentProps } from "react";

import { cx } from "@/lib/cx";

// text-base (16px) stops iOS Safari from zooming into the field on focus.
export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cx(
        "block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900",
        "placeholder:text-slate-400 transition-colors",
        "focus:border-brand-600 focus:outline-2 focus:outline-offset-0 focus:outline-brand-600/30",
        "aria-invalid:border-red-600 aria-invalid:focus:outline-red-600/30",
        "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500",
        "ink:border-white/15 ink:bg-white/[0.04] ink:text-bone ink:placeholder:text-bone-dim",
        "ink:focus:border-marker ink:focus:outline-marker/25 ink:aria-invalid:border-marker",
        className,
      )}
      {...props}
    />
  );
}
