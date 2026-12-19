import type { ReactNode } from "react";

type StatusPageProps = {
  code?: string;
  title: string;
  description: string;
  actions: ReactNode;
  footer?: ReactNode;
};

/** Shared body for 404 and error pages, so they look the same inside and outside the app shell. */
export function StatusPage({ code, title, description, actions, footer }: StatusPageProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-12 text-center sm:py-20">
      {code && <p className="font-mono text-sm font-semibold text-brand-700">{code}</p>}
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">{description}</p>
      <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">{actions}</div>
      {footer && <div className="mt-6 text-xs text-slate-400">{footer}</div>}
    </div>
  );
}
