import { expect, test } from "@playwright/test";
import { brand } from "../src/config/brand";

test("landing page displays the configured brand", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole("link", { name: brand.name + " home" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: brand.tagline })).toBeVisible();
});
