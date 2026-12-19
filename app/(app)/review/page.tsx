import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";
import { RoleGate } from "@/components/role-gate";
import { STAFF_ROLES } from "@/lib/auth";

export const metadata: Metadata = { title: "Review" };

export default function ReviewPage() {
  return (
    <RoleGate roles={STAFF_ROLES}>
      <ComingSoon
        title="Review queue"
        description="Check, edit and approve AI-drafted questions before students see them."
      />
    </RoleGate>
  );
}
