import { expect, test } from "@playwright/test";
import { brand } from "../src/config/brand";
import { formatMoney } from "../src/lib/money";

test("landing amounts use the configured currency", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".mk-balance-card .money")).toHaveText(
    formatMoney(2450320),
  );
  await expect(page.locator("meta[property='og:description']")).toHaveAttribute(
    "content",
    new RegExp(brand.currency),
  );
});

test("landing page fits and screenshots at requested widths", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      dimensions.viewport,
    );

    const path = testInfo.outputPath(`phase-4b-${width}.png`);
    await page.screenshot({ path, fullPage: true });
    await testInfo.attach(`landing-${width}px`, { path, contentType: "image/png" });
  }
});
