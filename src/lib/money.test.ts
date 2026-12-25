import { describe, expect, it } from "vitest";
import { formatMoney } from "./money";

describe("formatMoney", () => {
  it("formats zero and cent boundaries exactly", () => {
    expect(formatMoney(0)).toBe("$0.00");
    expect(formatMoney(1)).toBe("$0.01");
    expect(formatMoney(99)).toBe("$0.99");
    expect(formatMoney(100)).toBe("$1.00");
    expect(formatMoney(101)).toBe("$1.01");
    expect(formatMoney(199)).toBe("$1.99");
    expect(formatMoney(99999)).toBe("$999.99");
  });

  it("formats negative and very large integer amounts exactly", () => {
    expect(formatMoney(-1)).toBe("-$0.01");
    expect(formatMoney(-125000000)).toBe("-$1,250,000.00");
    expect(formatMoney(123456789012345678901n)).toBe(
      "$1,234,567,890,123,456,789.01",
    );
  });

  it("uses the requested currency instead of a hard-coded symbol", () => {
    expect(formatMoney(1234, "EUR")).toBe("€12.34");
  });

  it("rejects fractional minor units and unsafe numbers", () => {
    expect(() => formatMoney(1.5)).toThrow(RangeError);
    expect(() => formatMoney(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
    expect(() => formatMoney(NaN)).toThrow(RangeError);
  });
});
