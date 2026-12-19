import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";

// Reached when the API rejects the access token. Signing out locally breaks the
// /login -> /subjects redirect loop that a still-present Supabase cookie would cause.
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  return NextResponse.redirect(new URL("/login?error=session", request.nextUrl.origin));
}
