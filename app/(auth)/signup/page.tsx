import type { Metadata } from "next";
import Link from "next/link";


import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create an account",
};

export default function SignupPage() {
  return (
    <>
      <p className="flex items-center gap-3 font-marks text-[11px] tracking-[0.18em] text-bone-dim uppercase marks-narrow">
        <span aria-hidden="true" className="h-px w-8 bg-marker" />
        Create an account
      </p>
      <h1 className="mt-5 font-display-tight text-6xl leading-[0.9] font-bold">Start practising.</h1>
      <p className="mt-4 font-prose text-xl text-bone-muted">
        A free account for O Level Maths and Physics, <em className="text-bone">marked instantly</em>.
      </p>

      <div className="mt-10">
        <SignupForm />
      </div>

      <p className="mt-10 border-t border-white/10 pt-6 text-sm text-bone-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-bone underline decoration-marker decoration-2 underline-offset-4 hover:text-white"
        >
          Log in
        </Link>
      </p>
    </>
  );
}
