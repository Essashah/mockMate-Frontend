import type { Metadata } from "next";

import { Logo } from "@/components/logo";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = { title: "Page not found" };

// Unmatched URLs. Static, so it can't depend on whether the visitor is signed in.
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center px-4 pt-10">
      <Logo />
      <NotFoundView homeHref="/" homeLabel="Go to the home page" />
    </main>
  );
}
