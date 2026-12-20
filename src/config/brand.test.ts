import { describe, expect, it } from "vitest";
import { brand } from "./brand";

describe("brand configuration", () => {
  it("provides the placeholder brand details", () => {
    expect(brand.name).toBeTruthy();
    expect(brand.tagline).toBeTruthy();
    expect(brand.supportEmail).toBe("support@example.com");
  });
});
