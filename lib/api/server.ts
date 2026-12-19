import "server-only";

import createClient from "openapi-fetch";
import { cache } from "react";

import { publicEnv } from "@/lib/env";
import { createClient as createSupabaseClient } from "@/lib/supabase/server";

import type { paths } from "./schema";

export { ApiError, isApiError, unwrap } from "./errors";

// Users are on slow mobile data; fail fast enough that the error UI can offer a retry.
const REQUEST_TIMEOUT_MS = 10_000;

// One client per request (cache() is request-scoped), never shared between users.
export const getApi = cache(async () => {
  const supabase = await createSupabaseClient();
  // The token is only forwarded: the API verifies its signature itself. Identity checks in this
  // app use getClaims(), never getSession().
  const { data } = await supabase.auth.getSession();
  const accessToken = data.session?.access_token;

  return createClient<paths>({
    baseUrl: publicEnv.NEXT_PUBLIC_API_URL,
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
    fetch: (request) => fetch(request, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }),
  });
});
