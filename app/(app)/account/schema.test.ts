import { describe, expect, it } from "vitest";

import { accountSchema, fieldErrorsFrom, parseApiValidationMessage } from "./schema";

describe("accountSchema", () => {
  it("trims values and allows an empty school (clears it)", () => {
    expect(accountSchema.parse({ fullName: "  Ali Raza ", school: "  " })).toEqual({
      fullName: "Ali Raza",
      school: "",
    });
  });

  it("returns friendly per-field errors", () => {
    const result = accountSchema.safeParse({ fullName: "   ", school: "x".repeat(101) });
    expect(result.success).toBe(false);
    expect(fieldErrorsFrom(result.error!)).toEqual({
      fullName: "Enter your full name.",
      school: "Keep your school name under 100 characters.",
    });
  });
});

describe("parseApiValidationMessage", () => {
  it("maps prettified Zod issues to fields", () => {
    const message =
      '✖ Unrecognized key: "role"\n' +
      "✖ Too small: expected string to have >=1 characters\n  → at fullName\n" +
      "✖ Too big: expected string to have <=100 characters\n  → at school";

    expect(parseApiValidationMessage(message)).toEqual({
      fullName: "Too small: expected string to have >=1 characters",
      school: "Too big: expected string to have <=100 characters",
    });
  });

  it("ignores unknown fields and messages without a path", () => {
    expect(parseApiValidationMessage("✖ Provide at least one field to update.")).toEqual({});
    expect(parseApiValidationMessage("✖ Bad\n  → at role")).toEqual({});
  });
});
