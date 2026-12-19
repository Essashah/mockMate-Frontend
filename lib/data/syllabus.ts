import "server-only";

import { cache } from "react";

import { getApi, isApiError, unwrap } from "@/lib/api/server";

// Fetched per request with the user's token. Not "use cache": the API authorises each call,
// and caching would require putting the token in the cache key.

export async function getSubjects() {
  const api = await getApi();
  const { subjects } = await unwrap(api.GET("/v1/subjects"));
  return subjects;
}

/**
 * Returns null when the subject code does not exist, so the page can call notFound().
 * cache() lets generateMetadata and the page share one request.
 */
export const getSubjectTopics = cache(async (code: string) => {
  const api = await getApi();
  try {
    return await unwrap(api.GET("/v1/subjects/{code}/topics", { params: { path: { code } } }));
  } catch (error) {
    if (isApiError(error, 404)) {
      return null;
    }
    throw error;
  }
});
