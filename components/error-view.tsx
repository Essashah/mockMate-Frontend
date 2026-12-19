"use client";

import Link from "next/link";
import { useEffect } from "react";

import { StatusPage } from "@/components/status-page";
import { Button, buttonStyles } from "@/components/ui/button";

type ErrorViewProps = {
  error: unknown;
  retry: () => void;
  homeHref: string;
};

/**
 * Body for error.tsx boundaries. In production, server errors reach the client as a generic
 * message plus a digest (details stay in the server logs), so the digest is shown as a
 * reference the user can quote.
 */
export function ErrorView({ error, retry, homeHref }: ErrorViewProps) {
  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : undefined;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      title="Something went wrong"
      description="We couldn't load this page. Check your connection and try again."
      actions={
        <>
          <Button onClick={retry}>Try again</Button>
          <Link href={homeHref} className={buttonStyles({ variant: "secondary" })}>
            Go back home
          </Link>
        </>
      }
      footer={digest && <>Reference: {digest}</>}
    />
  );
}
