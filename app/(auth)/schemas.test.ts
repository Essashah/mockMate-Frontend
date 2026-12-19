import { describe, expect, it } from "vitest";

import { firstIssue, magicLinkSchema, signInSchema, signUpSchema } from "./schemas";

describe("signUpSchema", () => {
  const valid = { fullName: "  Ayesha Khan  ", email: "ayesha@example.com", password: "longenough" };

  it("accepts valid input and trims the name", () => {
    expect(signUpSchema.parse(valid).fullName).toBe("Ayesha Khan");
  });

  it.each([
    [{ ...valid, fullName: " A " }, "Enter your full name."],
    [{ ...valid, email: "not-an-email" }, "Enter a valid email address."],
    [{ ...valid, password: "short" }, "Password must be at least 8 characters."],
  ])("rejects %j with a readable message", (input, message) => {
    const result = signUpSchema.safeParse(input);
    expect(result.success).toBe(false);
    expect(firstIssue(result.error!)).toBe(message);
  });
});

describe("signInSchema", () => {
  it("requires a password", () => {
    const result = signInSchema.safeParse({ email: "a@b.co", password: "" });
    expect(result.success).toBe(false);
    expect(firstIssue(result.error!)).toBe("Enter your password.");
  });

  it("keeps an optional next path for the redirect", () => {
    expect(signInSchema.parse({ email: "a@b.co", password: "x", next: "/subjects" }).next).toBe(
      "/subjects",
    );
  });
});

describe("magicLinkSchema", () => {
  it("rejects an invalid email", () => {
    expect(magicLinkSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});
