import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";
import { RoleGate } from "@/components/role-gate";

export const metadata: Metadata = { title: "Admin" };

const ADMIN_ONLY = ["admin"] as const;

export default function AdminPage() {
  return (
    <RoleGate roles={ADMIN_ONLY}>
      <ComingSoon
        title="Admin"
        description="Manage users and paid access, triage reported questions and see usage."
      />
    </RoleGate>
  );
}
