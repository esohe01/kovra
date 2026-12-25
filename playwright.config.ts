import { defineConfig, devices } from "@playwright/test";

const port = process.env.PLAYWRIGHT_PORT ?? "3000";
const baseURL = `http://127.0.0.1:${port}`;
const distDir = process.env.PLAYWRIGHT_DIST_DIR;

export default defineConfig({
  testDir: "./e2e",
  expect: { timeout: 45_000 },
  use: { baseURL },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm dev --hostname 127.0.0.1 --port ${port}`,
    url: `${baseURL}/sign-up`,
    timeout: 120_000,
    env: distDir ? { NEXT_DIST_DIR: distDir } : {},
    reuseExistingServer: !process.env.CI,
  },
});
