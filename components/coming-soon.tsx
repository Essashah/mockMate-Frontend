import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ComingSoonProps = {
  title: string;
  description: string;
};

/** Placeholder for sections in the nav that later sprints will build. */
export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <>
      <PageHeader title={title} />
      <Card>
        <CardContent className="flex flex-col items-start gap-4">
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
            Coming soon
          </span>
          <p className="max-w-prose text-slate-600">{description}</p>
          <Link href="/subjects" className={buttonStyles({ variant: "secondary" })}>
            Browse the syllabus
          </Link>
        </CardContent>
      </Card>
    </>
  );
}
