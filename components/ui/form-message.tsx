import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

type FormMessageProps = {
  tone: "error" | "success";
  children: ReactNode;
  className?: string;
};

const tones = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-brand-100 bg-brand-50 text-brand-900",
};

/** Form-level feedback. Announced by screen readers when it appears. */
export function FormMessage({ tone, children, className }: FormMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cx("rounded-lg border px-3 py-2.5 text-sm", tones[tone], className)}
    >
      {children}
    </div>
  );
}
