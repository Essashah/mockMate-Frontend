"use client";

import { ErrorView } from "@/components/error-view";

export default function RootError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="flex-1 px-4">
      <ErrorView error={error} retry={retry} homeHref="/" />
    </main>
  );
}
