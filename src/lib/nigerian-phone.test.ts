import { describe, expect, it } from "vitest";
import { isValidNigerianPhone, normalizeNigerianPhone } from "./nigerian-phone";

describe("normalizeNigerianPhone", () => {
  it.each(["08030000000", "+2348030000000", "2348030000000", "8030000000"])(
    "normalizes Nigerian mobile format %s",
    (value) => {
      expect(normalizeNigerianPhone(value)).toBe("+2348030000000");
    },
  );

  it("supports spacing and separators", () => {
    expect(normalizeNigerianPhone("+234 (803) 000-0000")).toBe(
      "+2348030000000",
    );
  });

  it.each(["0803000000", "+23480300000000", "6040000000", "letters"])(
    "rejects invalid Nigerian mobile format %s",
    (value) => {
      expect(normalizeNigerianPhone(value)).toBeNull();
    },
  );
});

describe("isValidNigerianPhone", () => {
  it("accepts and rejects normalized mobile formats", () => {
    expect(isValidNigerianPhone("08030000000")).toBe(true);
    expect(isValidNigerianPhone("+1 415 555 0100")).toBe(false);
  });
});
