import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <ComingSoon
      title="Practice"
      description="Pick a topic and answer exam-style questions with instant marking and worked answers."
    />
  );
}
