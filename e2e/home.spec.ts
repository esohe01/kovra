import { expect, test } from "@playwright/test";
import { brand } from "../src/config/brand";

for (const width of [360, 768, 1280]) {
  test(`landing page fits a ${width}px viewport`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || message.type() === "warning") errors.push(message.text());
    });
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: brand.tagline })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test("FAQ opens without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await page.locator("#faq summary").first().click();
  await expect(page.getByText("Account opening will be available when the sign-up flow is ready.")).toBeVisible();
  await page.close();
});
