/** Joins class names, skipping falsy values. Enough for this app without adding clsx. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
