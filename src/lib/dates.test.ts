import { describe, expect, it } from "vitest";
import { formatDate, formatTime } from "./dates";

describe("formatDate", () => {
  it("formats dates in the configured UTC time zone", () => {
    expect(formatDate("2026-12-20T12:00:00Z")).toBe("20 Dec 2026");
    expect(formatDate("2026-12-19T23:30:00Z")).toBe("19 Dec 2026");
    expect(formatDate(new Date("2026-12-20T22:59:59Z"))).toBe("20 Dec 2026");
  });

  it("rejects invalid dates", () => {
    expect(() => formatDate("invalid")).toThrow(RangeError);
  });
});

describe("formatTime", () => {
  it("formats time in the configured UTC time zone", () => {
    expect(formatTime("2026-12-28T15:20:00Z")).toBe("3:20 PM");
  });

  it("rejects invalid times", () => {
    expect(() => formatTime("invalid")).toThrow(RangeError);
  });
});
