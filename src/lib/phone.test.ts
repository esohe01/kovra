import { describe, expect, it } from "vitest";
import { normalizePhone, type CountryCode } from "./phone";

describe("normalizePhone", () => {
  it.each([
    ["415 555 2671", "US", "+14155552671"],
    ["020 7946 0958", "GB", "+442079460958"],
    ["0803 000 0000", "NG", "+2348030000000"],
  ] as const)("normalizes %s for %s to E.164", (input, country, expected) => {
    expect(normalizePhone(input, country as CountryCode)).toBe(expected);
  });

  it.each([
    ["nonsense", "US"],
    ["123", "GB"],
    ["0803000000", "NG"],
  ] as const)("rejects invalid number %s for %s", (input, country) => {
    expect(normalizePhone(input, country as CountryCode)).toBeNull();
  });

  it("accepts an international number regardless of the selected country", () => {
    expect(normalizePhone("+44 20 7946 0958", "US")).toBe("+442079460958");
  });
});
