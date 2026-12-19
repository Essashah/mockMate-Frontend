"use client";

import { useActionState, useState } from "react";

import { signUp } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { TextField } from "@/components/ui/text-field";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signUp, undefined);
  // Controlled because form actions reset uncontrolled inputs, which would wipe them on an error.
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  // With email confirmation on, the account exists but needs the emailed link first.
  if (state?.message) {
    return <FormMessage tone="success">{state.message}</FormMessage>;
  }

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <FormMessage tone="error">{state.error}</FormMessage>}
      <TextField
        label="Full name"
        name="fullName"
        autoComplete="name"
        required
        minLength={2}
        maxLength={100}
        value={fullName}
        onChange={(event) => setFullName(event.target.value)}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={8}
        hint="At least 8 characters."
      />
      <Button type="submit" loading={pending} className="w-full">
        {pending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
