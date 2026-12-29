import { expect, test } from "@playwright/test";

test("sign in, view overview, change range, hide balance and check responsive layouts", async ({ page }, testInfo) => {
  const browserErrors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
  page.on("pageerror", (error) => browserErrors.push(error.message));
  await page.goto("/sign-in");
  await page.getByLabel("Country code").selectOption("US");
  await page.getByLabel("Phone number").fill("415 555 2671");
  await page.getByLabel("Six-digit passcode").fill("246810");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page).toHaveURL(/\/verify$/);
  await page.locator(".ui-otp input").first().fill("123456");
  await page.getByRole("button", { name: "Verify code" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Good afternoon, Demo User" })).toBeVisible();
  await expect(page.getByText(/Sample data/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Money in & out" })).toBeVisible();
  await page.getByRole("button", { name: "90D" }).click();
  await expect(page.getByRole("button", { name: "90D" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Hide balance" }).click();
  await expect(page.getByRole("button", { name: "Show balance" })).toBeVisible();
  await expect(page.locator(".dash-balance-amount")).toHaveText("••••••");
  await expect(page.locator(".dash-flow-totals")).toContainText("••••••");
  await expect(page.locator(".dash-transaction-amount").first()).toContainText("••••••");
  await page.getByRole("button", { name: "Show balance" }).click();

  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(120);
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(dimensions.scroll, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    const path = testInfo.outputPath(`phase-5-dashboard-${width}.png`);
    await page.screenshot({ path, fullPage: true });
    await testInfo.attach(`dashboard-${width}px`, { path, contentType: "image/png" });
    const clipped = await page.locator(".dash-overview h1, .dash-overview h2").evaluateAll((nodes) => nodes.some((node) => {
      const element = node as HTMLElement;
      return element.scrollWidth > element.clientWidth + 1;
    }));
    expect(clipped, `clipped heading at ${width}px`).toBe(false);
  }
  expect(browserErrors).toEqual([]);
});
