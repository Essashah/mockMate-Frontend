import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";

import { AccountForm } from "./account-form";

export const metadata: Metadata = {
  title: "Account",
};

export default function AccountPage() {
  return (
    <div className="max-w-xl">
      <PageHeader title="Account" description="Manage your profile details." />
      <Suspense fallback={<AccountSkeleton />}>
        <AccountDetails />
      </Suspense>
    </div>
  );
}

async function AccountDetails() {
  const user = await requireUser();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your name appears on your results and to your teachers.</CardDescription>
        </CardHeader>
        <CardContent>
          <AccountForm fullName={user.fullName ?? ""} school={user.school ?? ""} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sign-in and plan</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="divide-y divide-slate-100 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <dt className="text-slate-600">Email</dt>
              <dd className="min-w-0 truncate font-medium text-slate-900">{user.email ?? "Not set"}</dd>
            </div>
            <div className="flex items-center justify-between gap-2 pt-3">
              <dt className="text-slate-600">Plan</dt>
              <dd>
                {user.isPaid ? (
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800 ring-1 ring-brand-100">
                    Paid
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                    Free
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}

function AccountSkeleton() {
  return (
    <Card aria-hidden="true">
      <CardContent className="space-y-5">
        <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />
        {[0, 1].map((i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-20 animate-pulse rounded bg-slate-100" />
            <div className="h-11 animate-pulse rounded-lg bg-slate-100" />
          </div>
        ))}
        <div className="h-11 w-32 animate-pulse rounded-lg bg-slate-200" />
      </CardContent>
    </Card>
  );
}
