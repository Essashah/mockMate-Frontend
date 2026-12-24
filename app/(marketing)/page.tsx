import Link from "next/link";

import { Logo } from "@/components/logo";
import { buttonStyles } from "@/components/ui/button";

const FEATURES = [
  { title: "Timed papers", body: "Sit full papers against the clock, just like exam day." },
  { title: "Instant marking", body: "See your score the moment you submit, mark by mark." },
  { title: "Worked answers", body: "Follow every step so you know exactly where marks were lost." },
];

// Placeholder until the Sprint 2 landing page.
export default function HomePage() {
  return (
    <>
      <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <Link href="/login" className={buttonStyles({ variant: "ghost", size: "sm" })}>
          Log in
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <p className="text-sm font-medium text-brand-700">O Level Maths 4024 · Physics 5054</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Know your grade before the exam.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600">
          Exam-style practice with instant marking and step-by-step worked answers, built for students in
          Pakistan.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/signup" className={buttonStyles({ className: "px-6" })}>
            Create a free account
          </Link>
          <Link href="/login" className={buttonStyles({ variant: "secondary", className: "px-6" })}>
            I already have an account
          </Link>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-semibold text-slate-900">{feature.title}</p>
              <p className="mt-1 text-sm text-slate-600">{feature.body}</p>
            </li>
          ))}
        </ul>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-slate-500 sm:px-6">
        © MockMate
      </footer>
    </>
  );
}
