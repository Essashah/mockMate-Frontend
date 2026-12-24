import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";


import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Log in",
};

// Messages for the ?error= values set by /auth/callback and /auth/session-expired.
const URL_ERRORS: Record<string, string> = {
  link: "That sign-in link is invalid or has expired. Request a new one below.",
  session: "Your session has ended. Please log in again.",
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

async function LoginFormWithParams({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const params = await searchParams;
  const errorCode = firstValue(params.error);
  return (
    <LoginForm
      next={firstValue(params.next) ?? ""}
      urlError={errorCode ? URL_ERRORS[errorCode] : undefined}
    />
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <p className="flex items-center gap-3 font-marks text-[11px] tracking-[0.18em] text-bone-dim uppercase marks-narrow">
        <span aria-hidden="true" className="h-px w-8 bg-marker" />
        Log in
      </p>
      <h1 className="mt-5 font-display-tight text-6xl leading-[0.9] font-bold">Welcome back.</h1>
      <p className="mt-4 font-prose text-xl text-bone-muted">Pick up where you left off.</p>

      <div className="mt-10">
        {/* searchParams is request data, so the form streams in after the static heading. */}
        <Suspense fallback={<FormSkeleton />}>
          <LoginFormWithParams searchParams={searchParams} />
        </Suspense>
      </div>

      <p className="mt-10 border-t border-white/10 pt-6 text-sm text-bone-muted">
        New to MockMate?{" "}
        <Link
          href="/signup"
          className="font-medium text-bone underline decoration-marker decoration-2 underline-offset-4 hover:text-white"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}

function FormSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
          <div className="h-11 animate-pulse rounded-lg bg-white/[0.06]" />
        </div>
      ))}
      <div className="h-11 animate-pulse rounded-lg bg-white/10" />
    </div>
  );
}
