"use client";

import { useActionState, useState } from "react";

import { sendMagicLink, signIn } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import { TextField } from "@/components/ui/text-field";

type LoginFormProps = {
  next: string;
  urlError?: string;
};

type Mode = "password" | "link";

export function LoginForm({ next, urlError }: LoginFormProps) {
  const [mode, setMode] = useState<Mode>("password");
  // Controlled so the address survives switching modes and failed submissions.
  const [email, setEmail] = useState("");

  return mode === "password" ? (
    <PasswordForm
      next={next}
      urlError={urlError}
      email={email}
      onEmailChange={setEmail}
      onUseLink={() => setMode("link")}
    />
  ) : (
    <MagicLinkForm
      next={next}
      email={email}
      onEmailChange={setEmail}
      onUsePassword={() => setMode("password")}
    />
  );
}

type EmailProps = {
  next: string;
  email: string;
  onEmailChange: (email: string) => void;
};

function PasswordForm({
  next,
  urlError,
  email,
  onEmailChange,
  onUseLink,
}: EmailProps & { urlError?: string; onUseLink: () => void }) {
  const [state, formAction, pending] = useActionState(signIn, undefined);
  const error = state?.error ?? (state ? undefined : urlError);

  return (
    <form action={formAction} className="space-y-4">
      {error && <FormMessage tone="error">{error}</FormMessage>}
      <input type="hidden" name="next" value={next} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <Button type="submit" loading={pending} className="w-full">
        {pending ? "Logging in…" : "Log in"}
      </Button>
      <Divider />
      <Button variant="secondary" className="w-full" onClick={onUseLink}>
        Email me a sign-in link
      </Button>
    </form>
  );
}

function MagicLinkForm({
  next,
  email,
  onEmailChange,
  onUsePassword,
}: EmailProps & { onUsePassword: () => void }) {
  const [state, formAction, pending] = useActionState(sendMagicLink, undefined);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <FormMessage tone="error">{state.error}</FormMessage>}
      {state?.message && <FormMessage tone="success">{state.message}</FormMessage>}
      <p className="text-sm text-slate-600 ink:text-bone-muted">
        We&apos;ll email you a link that logs you in without a password.
      </p>
      <input type="hidden" name="next" value={next} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
      />
      <Button type="submit" loading={pending} className="w-full">
        {pending ? "Sending…" : "Send sign-in link"}
      </Button>
      <Divider />
      <Button variant="secondary" className="w-full" onClick={onUsePassword}>
        Use my password instead
      </Button>
    </form>
  );
}

function Divider() {
  return (
    <div
      className="flex items-center gap-3 text-xs tracking-wide text-slate-400 uppercase ink:font-marks ink:text-bone-dim"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-slate-200 ink:bg-white/10" />
      or
      <span className="h-px flex-1 bg-slate-200 ink:bg-white/10" />
    </div>
  );
}
