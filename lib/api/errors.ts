import { redirect } from "next/navigation";
import { z } from "zod";

export const NETWORK_ERROR_CODE = "network_error";

// Clears the Supabase session before showing /login; otherwise proxy.ts would bounce a user
// whose token Supabase accepts but the API rejects straight back to the page that failed.
export const SESSION_EXPIRED_PATH = "/auth/session-expired";

/** A failed backend call, normalised from the API's `{ error: { code, message } }` envelope. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId: string | null;

  constructor(status: number, code: string, message: string, requestId: string | null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }
}

export function isApiError(error: unknown, status?: number): error is ApiError {
  return error instanceof ApiError && (status === undefined || error.status === status);
}

const errorEnvelopeSchema = z.object({
  error: z.object({ code: z.string(), message: z.string() }),
});

// Proxies and crashed upstreams can return HTML or empty bodies, so the envelope is not trusted.
export function toApiError(response: Response, body: unknown): ApiError {
  const requestId = response.headers.get("x-request-id");
  const parsed = errorEnvelopeSchema.safeParse(body);
  if (parsed.success) {
    return new ApiError(response.status, parsed.data.error.code, parsed.data.error.message, requestId);
  }
  return new ApiError(
    response.status,
    `http_${response.status}`,
    response.statusText || "Unexpected response from the server.",
    requestId,
  );
}

type ApiResult<T> = { data?: T; error?: unknown; response: Response };

function logApiError(error: ApiError, url: string, cause?: unknown) {
  console.error(
    JSON.stringify({
      level: error.status >= 500 ? "error" : "warn",
      message: "api_request_failed",
      url,
      status: error.status,
      code: error.code,
      requestId: error.requestId,
      cause: cause instanceof Error ? cause.message : undefined,
    }),
  );
}

/**
 * Resolves an openapi-fetch call to its data, or throws a typed ApiError.
 * A 401 never reaches the caller: the session is cleared and the user is sent to log in.
 */
export async function unwrap<T>(request: Promise<ApiResult<T>>): Promise<T> {
  let result: ApiResult<T>;
  try {
    result = await request;
  } catch (cause) {
    const error = new ApiError(503, NETWORK_ERROR_CODE, "Could not reach the server.", null);
    logApiError(error, "unknown", cause);
    throw error;
  }

  const { data, error, response } = result;
  if (response.ok && data !== undefined) {
    return data;
  }

  const apiError = toApiError(response, error);
  if (apiError.status === 401) {
    redirect(SESSION_EXPIRED_PATH);
  }
  logApiError(apiError, response.url);
  throw apiError;
}
