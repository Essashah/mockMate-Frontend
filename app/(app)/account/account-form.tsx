"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { TextField } from "@/components/ui/text-field";

import { updateAccount } from "./actions";

type AccountFormProps = {
  fullName: string;
  school: string;
};

export function AccountForm(initial: AccountFormProps) {
  const [state, formAction, pending] = useActionState(updateAccount, undefined);
  // Controlled so a rejected submit keeps what the user typed (form actions reset inputs).
  const [fullName, setFullName] = useState(initial.fullName);
  const [school, setSchool] = useState(initial.school);

  const unchanged = fullName === initial.fullName && school === initial.school;

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <FormMessage tone="error">{state.error}</FormMessage>}
      {state?.message && !pending && <FormMessage tone="success">{state.message}</FormMessage>}
      <TextField
        label="Full name"
        name="fullName"
        autoComplete="name"
        required
        maxLength={100}
        value={fullName}
        onChange={(event) => setFullName(event.target.value)}
        error={state?.fieldErrors?.fullName}
      />
      <TextField
        label="School"
        name="school"
        autoComplete="organization"
        maxLength={100}
        hint="Optional. Leave blank to remove it."
        value={school}
        onChange={(event) => setSchool(event.target.value)}
        error={state?.fieldErrors?.school}
      />
      <Button type="submit" loading={pending} disabled={unchanged}>
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
