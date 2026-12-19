"use server";

import { refresh } from "next/cache";

import { getApi, isApiError, unwrap } from "@/lib/api/server";

import { accountSchema, fieldErrorsFrom, parseApiValidationMessage, type AccountFieldErrors } from "./schema";

export type AccountFormState =
  | { fieldErrors?: AccountFieldErrors; error?: string; message?: string }
  | undefined;

export async function updateAccount(
  _prev: AccountFormState,
  formData: FormData,
): Promise<AccountFormState> {
  const parsed = accountSchema.safeParse({
    fullName: formData.get("fullName") ?? "",
    school: formData.get("school") ?? "",
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  // Server Actions are public endpoints. Authorisation is the API's job: it verifies the
  // forwarded token and only ever updates that user's own profile; a 401 redirects to login.
  const api = await getApi();
  try {
    // The API treats an empty school as "clear it".
    await unwrap(api.PATCH("/v1/me", { body: parsed.data }));
  } catch (error) {
    if (!isApiError(error)) {
      throw error; // includes the redirect() thrown for a 401
    }
    if (error.status === 400) {
      const fieldErrors = parseApiValidationMessage(error.message);
      return Object.keys(fieldErrors).length > 0
        ? { fieldErrors }
        : { error: "Some details weren't accepted. Check them and try again." };
    }
    return { error: "We couldn't save your changes. Please try again." };
  }

  // Re-render the current route so the header shows the new name.
  refresh();
  return { message: "Your changes have been saved." };
}
