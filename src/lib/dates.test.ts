import { describe, expect, it } from "vitest";
import { formatDate } from "./dates";

describe("formatDate", () => {
  it("formats dates in WAT, including midnight rollover", () => {
    expect(formatDate("2026-12-20T12:00:00Z")).toBe("20 Dec 2026");
    expect(formatDate("2026-12-19T23:30:00Z")).toBe("20 Dec 2026");
    expect(formatDate(new Date("2026-12-20T22:59:59Z"))).toBe("20 Dec 2026");
  });

  it("rejects invalid dates", () => {
    expect(() => formatDate("invalid")).toThrow(RangeError);
  });
});
