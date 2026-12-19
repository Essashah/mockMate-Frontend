import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError, NETWORK_ERROR_CODE, SESSION_EXPIRED_PATH, isApiError, toApiError, unwrap } from "./errors";

const redirect = vi.hoisted(() =>
  vi.fn((path: string) => {
    throw new Error(`NEXT_REDIRECT:${path}`);
  }),
);
vi.mock("next/navigation", () => ({ redirect }));

function response(status: number, requestId: string | null = "req-1", statusText = "") {
  const headers = new Headers();
  if (requestId) headers.set("X-Request-Id", requestId);
  return new Response(null, { status, statusText, headers });
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  redirect.mockClear();
});

describe("toApiError", () => {
  it("maps the API error envelope and request id", () => {
    const error = toApiError(response(404), {
      error: { code: "subject_not_found", message: "Subject not found." },
    });

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 404,
      code: "subject_not_found",
      message: "Subject not found.",
      requestId: "req-1",
    });
  });

  it.each([undefined, "<html>Bad gateway</html>", { error: "nope" }, { message: "x" }])(
    "falls back to an http_<status> code for a non-envelope body %j",
    (body) => {
      const error = toApiError(response(502, null, "Bad Gateway"), body);
      expect(error).toMatchObject({
        status: 502,
        code: "http_502",
        message: "Bad Gateway",
        requestId: null,
      });
    },
  );
});

describe("isApiError", () => {
  it("narrows by status when given one", () => {
    const error = new ApiError(404, "not_found", "Missing", null);
    expect(isApiError(error)).toBe(true);
    expect(isApiError(error, 404)).toBe(true);
    expect(isApiError(error, 400)).toBe(false);
    expect(isApiError(new Error("x"))).toBe(false);
  });
});

describe("unwrap", () => {
  it("returns data on success", async () => {
    const data = { subjects: [] };
    await expect(unwrap(Promise.resolve({ data, response: response(200) }))).resolves.toBe(data);
  });

  it("throws a typed ApiError on a non-2xx response", async () => {
    const request = Promise.resolve({
      error: { error: { code: "validation_error", message: "fullName: Too small" } },
      response: response(400),
    });

    await expect(unwrap(request)).rejects.toMatchObject({
      status: 400,
      code: "validation_error",
      message: "fullName: Too small",
      requestId: "req-1",
    });
  });

  it("redirects to the session-expired route on 401", async () => {
    const request = Promise.resolve({
      error: { error: { code: "invalid_token", message: "Invalid token." } },
      response: response(401),
    });

    await expect(unwrap(request)).rejects.toThrow(`NEXT_REDIRECT:${SESSION_EXPIRED_PATH}`);
    expect(redirect).toHaveBeenCalledWith(SESSION_EXPIRED_PATH);
  });

  it("maps a network failure to a 503 network_error", async () => {
    await expect(unwrap(Promise.reject(new TypeError("fetch failed")))).rejects.toMatchObject({
      status: 503,
      code: NETWORK_ERROR_CODE,
    });
  });
});
