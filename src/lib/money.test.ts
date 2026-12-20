import { describe, expect, it } from "vitest";
import { formatNaira } from "./money";

describe("formatNaira", () => {
  it("formats zero and kobo boundaries exactly", () => {
    expect(formatNaira(0)).toBe("₦0.00");
    expect(formatNaira(99)).toBe("₦0.99");
    expect(formatNaira(100)).toBe("₦1.00");
    expect(formatNaira(101)).toBe("₦1.01");
    expect(formatNaira(99999)).toBe("₦999.99");
  });

  it("formats negative and very large amounts", () => {
    expect(formatNaira(-1)).toBe("-₦0.01");
    expect(formatNaira(-125000000)).toBe("-₦1,250,000.00");
    expect(formatNaira(123456789012345678901n)).toBe(
      "₦1,234,567,890,123,456,789.01",
    );
  });

  it("rejects fractional kobo and unsafe numbers instead of rounding money", () => {
    expect(() => formatNaira(1.5)).toThrow(RangeError);
    expect(() => formatNaira(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
    expect(() => formatNaira(NaN)).toThrow(RangeError);
  });
});
