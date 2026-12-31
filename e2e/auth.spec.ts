import { expect, test } from "@playwright/test";

test("sign-up, verify and create a demo session", async ({ page }) => {
  await page.goto("/sign-up");
  await page.getByLabel("Full name").fill("Demo User");
  await expect(page.getByLabel("Country code")).toHaveValue("US");
  await page.getByLabel("Phone number").fill("415 555 2671");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page).toHaveURL(/\/verify$/);
  await page.locator(".ui-otp input").first().fill("123456");
  await page.getByRole("button", { name: "Verify code" }).click();

  await expect(page).toHaveURL(/\/create-passcode$/);
  await page.getByLabel("Create a six-digit passcode").fill("246810");
  await page.getByLabel("Confirm passcode").fill("246810");
  await page.getByRole("button", { name: "Finish sign-up" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Good afternoon, Demo User" })).toBeVisible();
});

test("sign-in accepts the selected country calling code", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Country code").selectOption("GB");
  await page.getByLabel("Phone number").fill("020 7946 0958");
  await page.getByLabel("Six-digit passcode").fill("246810");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page).toHaveURL(/\/verify$/);
});

test("signed-out dashboard visits redirect to sign-in", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole("heading", { name: "Log in to the demo." })).toBeVisible();
});
