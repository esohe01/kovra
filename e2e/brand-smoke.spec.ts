import { expect, test } from "@playwright/test";
import { brand } from "../src/config/brand";

test("home page displays the configured brand name", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(
    page.getByRole("heading", { level: 1, name: brand.name }),
  ).toBeVisible();
});
