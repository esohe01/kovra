import { expect, test } from "@playwright/test";

test("sign-up, verify and create a demo session", async ({ page }) => {
  await page.goto("/sign-up");
  await page.getByLabel("Full name").fill("Demo User");
  await page.getByLabel("Nigerian phone number").fill("08030000000");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page).toHaveURL(/\/verify$/);
  await page.locator(".ui-otp input").first().fill("123456");
  await page.getByRole("button", { name: "Verify code" }).click();

  await expect(page).toHaveURL(/\/create-passcode$/);
  await page.getByLabel("Create a six-digit passcode").fill("246810");
  await page.getByLabel("Confirm passcode").fill("246810");
  await page.getByRole("button", { name: "Finish sign-up" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Welcome, Demo User" })).toBeVisible();
});

test("signed-out dashboard visits redirect to sign-in", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole("heading", { name: "Log in to the demo." })).toBeVisible();
});
