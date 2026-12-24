import type { ComponentProps } from "react";

import { cx } from "@/lib/cx";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cx("block text-sm font-medium text-slate-800 ink:text-bone", className)} {...props} />;
}
