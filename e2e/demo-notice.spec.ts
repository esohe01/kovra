import { expect, test, type Page } from "@playwright/test";

const DEMO_NOTICE_TEXT =
  "Demo only. This is a design preview, not a real bank. Do not enter real personal details.";

async function expectDemoNotice(page: Page) {
  await expect(page.getByText(DEMO_NOTICE_TEXT, { exact: true })).toBeVisible();
}

test("demo notice is visible on every auth page and the dashboard placeholder", async ({ page }) => {
  test.setTimeout(180_000);

  await page.goto("/sign-up");
  await expectDemoNotice(page);

  const start = await page.request.post("/api/auth/start", { data: { flow: "sign-up" } });
  expect(start.ok()).toBeTruthy();

  await page.goto("/verify");
  await expectDemoNotice(page);

  const verify = await page.request.post("/api/auth/verify", { data: { code: "123456" } });
  expect(verify.ok()).toBeTruthy();
  expect(await verify.json()).toMatchObject({ next: "/create-passcode" });

  await page.goto("/create-passcode");
  await expectDemoNotice(page);

  const complete = await page.request.post("/api/auth/complete-sign-up");
  expect(complete.ok()).toBeTruthy();
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Good afternoon, Demo User" })).toBeVisible();
  await expectDemoNotice(page);

  const signOut = await page.request.post("/api/auth/sign-out");
  expect(signOut.ok()).toBeTruthy();
  await page.goto("/sign-in");
  await expectDemoNotice(page);
});
