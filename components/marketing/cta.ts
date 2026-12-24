import { cx } from "@/lib/cx";

type CtaVariant = "solid" | "outline" | "quiet";
type CtaSize = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap " +
  "transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marker";

const variants: Record<CtaVariant, string> = {
  solid: "bg-bone text-ink-950 hover:bg-white",
  outline: "border border-white/15 text-bone hover:border-white/35 hover:bg-white/5",
  quiet: "text-bone-muted hover:text-bone",
};

// Sizes live apart from variants so two height classes never compete in one class list.
const sizes: Record<CtaSize, string> = {
  md: "h-12 px-7 text-[15px]",
  sm: "h-9 px-4 text-sm",
};

/** Link styling for calls to action on the dark marketing pages. */
export function ctaStyles(variant: CtaVariant = "solid", size: CtaSize = "md") {
  return cx(base, variants[variant], sizes[size]);
}
