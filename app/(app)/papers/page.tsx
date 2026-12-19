import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Papers" };

export default function PapersPage() {
  return (
    <ComingSoon
      title="Papers"
      description="Sit full timed papers under exam conditions and get a predicted grade when you finish."
    />
  );
}
