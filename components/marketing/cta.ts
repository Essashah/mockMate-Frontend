import { cx } from "@/lib/cx";

type CtaVariant = "solid" | "outline" | "quiet";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium whitespace-nowrap " +
  "transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marker";

const variants: Record<CtaVariant, string> = {
  solid: "bg-bone text-ink-950 hover:bg-white",
  outline: "border border-white/15 text-bone hover:border-white/35 hover:bg-white/5",
  quiet: "h-9 px-3 text-sm text-bone-muted hover:text-bone",
};

/** Link styling for calls to action on the dark marketing pages. */
export function ctaStyles(variant: CtaVariant = "solid", className?: string) {
  return cx(base, variants[variant], className);
}
