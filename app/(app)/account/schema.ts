import { z } from "zod";

import type { UpdateProfile } from "@/lib/api/types";

export type AccountField = keyof Required<UpdateProfile>;
export type AccountFieldErrors = Partial<Record<AccountField, string>>;

// Mirrors the API's UpdateProfile rules so users get field errors without a round trip.
export const accountSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Enter your full name.")
    .max(100, "Keep your name under 100 characters."),
  school: z.string().trim().max(100, "Keep your school name under 100 characters."),
});

export function fieldErrorsFrom(error: z.ZodError<z.input<typeof accountSchema>>): AccountFieldErrors {
  const { fieldErrors } = z.flattenError(error);
  return {
    fullName: fieldErrors.fullName?.[0],
    school: fieldErrors.school?.[0],
  };
}

const ACCOUNT_FIELDS: readonly AccountField[] = ["fullName", "school"];

/**
 * The API reports a 400 as one z.prettifyError() string:
 *   "✖ Too small: expected string to have >=1 characters\n  → at fullName"
 * Pulls out per-field messages so they can sit next to the right input.
 */
export function parseApiValidationMessage(message: string): AccountFieldErrors {
  const errors: AccountFieldErrors = {};
  const lines = message.split("\n").map((line) => line.trim());

  lines.forEach((line, index) => {
    const field = line.match(/^→ at (\w+)$/)?.[1] as AccountField | undefined;
    const issue = lines[index - 1]?.replace(/^✖\s*/, "");
    if (field && issue && ACCOUNT_FIELDS.includes(field) && !errors[field]) {
      errors[field] = issue;
    }
  });
  return errors;
}
