import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import { getApi, unwrap } from "@/lib/api/server";
import type { Profile, UserRole } from "@/lib/api/types";
import { createClient } from "@/lib/supabase/server";

export type { UserRole };
export type CurrentUser = Profile;

export const STAFF_ROLES: readonly UserRole[] = ["teacher", "admin"];

// cache() makes a layout and its page share one lookup per request instead of calling the API twice.
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const supabase = await createClient();

  // getClaims verifies the JWT, so a forged cookie never reaches the API call below.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) {
    return null;
  }

  // A missing profile (404) is thrown rather than returned as null: null would send a
  // signed-in user to /login, which proxy.ts redirects straight back here.
  const api = await getApi();
  return unwrap(api.GET("/v1/me"));
});

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireRole(
  roles: readonly UserRole[],
): Promise<CurrentUser> {
  const user = await requireUser();
  if (!roles.includes(user.role)) {
    redirect("/subjects");
  }
  return user;
}
