import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <ComingSoon
      title="Progress"
      description="See your scores by topic, spot your weak areas, and get a practice plan to fix them."
    />
  );
}
