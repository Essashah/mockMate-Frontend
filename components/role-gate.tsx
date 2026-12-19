import { Suspense, type ReactNode } from "react";

import type { UserRole } from "@/lib/api/types";
import { requireRole } from "@/lib/auth";

type RoleGateProps = {
  roles: readonly UserRole[];
  children: ReactNode;
};

/**
 * Renders children only for the given roles; everyone else is redirected by requireRole.
 * Use it inside a page, never a layout: Next renders a page segment independently of its
 * layout, so a layout gate would still send the page's output to the browser. Children are
 * only rendered after the check, so nothing reaches the static shell. The API enforces
 * roles again on every staff endpoint.
 */
export function RoleGate({ roles, children }: RoleGateProps) {
  return (
    <Suspense fallback={<GateFallback />}>
      <Gate roles={roles}>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ roles, children }: RoleGateProps) {
  await requireRole(roles);
  return children;
}

function GateFallback() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
      <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
    </div>
  );
}
