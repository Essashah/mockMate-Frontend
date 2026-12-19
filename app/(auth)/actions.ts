"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeNextPath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/server";

import { firstIssue, magicLinkSchema, signInSchema, signUpSchema } from "./schemas";

export type AuthFormState = { error?: string; message?: string } | undefined;

// Links in auth emails must point back to this site's /auth/callback route.
async function callbackUrl(next?: string) {
  const origin = (await headers()).get("origin") ?? "http://localhost:3000";
  const url = new URL("/auth/callback", origin);
  url.searchParams.set("next", safeNextPath(next));
  return url.toString();
}

export async function signIn(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error) {
    // Generic on purpose: don't reveal whether the email exists.
    return { error: "Incorrect email or password." };
  }

  redirect(safeNextPath(parsed.data.next));
}

export async function signUp(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: await callbackUrl(),
    },
  });
  if (error) {
    // Supabase's raw message says "User already registered", which reveals accounts.
    // Only password-strength and rate-limit errors are safe and useful to pass through.
    if (error.code === "weak_password") {
      return { error: "Choose a stronger password: at least 8 characters, not a common one." };
    }
    if (error.status === 429) {
      return { error: "Too many attempts. Please wait a minute and try again." };
    }
    return { error: "We couldn't create your account. Check your details or log in instead." };
  }

  // With email confirmation on, there is no session until the user clicks the email link.
  if (!data.session) {
    return { message: "Check your email to confirm your account." };
  }

  redirect(safeNextPath(null));
}

export async function sendMagicLink(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = magicLinkSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: firstIssue(parsed.error) };
  }

  const supabase = await createClient();
  await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      shouldCreateUser: false,
      emailRedirectTo: await callbackUrl(parsed.data.next),
    },
  });

  // Same reply whether or not the account exists, so emails can't be enumerated.
  return {
    message: "If an account exists for that email, a sign-in link is on its way.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
