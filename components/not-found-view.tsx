import Link from "next/link";

import { StatusPage } from "@/components/status-page";
import { buttonStyles } from "@/components/ui/button";

export function NotFoundView({ homeHref, homeLabel }: { homeHref: string; homeLabel: string }) {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="The page you're looking for doesn't exist or may have moved."
      actions={
        <Link href={homeHref} className={buttonStyles()}>
          {homeLabel}
        </Link>
      }
    />
  );
}
