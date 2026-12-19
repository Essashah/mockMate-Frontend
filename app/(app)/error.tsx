"use client";

import { ErrorView } from "@/components/error-view";

// Inside the app shell, so the header and navigation stay usable when a page fails.
export default function AppError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView error={error} retry={retry} homeHref="/subjects" />;
}
