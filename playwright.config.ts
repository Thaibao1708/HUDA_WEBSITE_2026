import { defineConfig, devices } from "@playwright/test";

const baseURL = `http://127.0.0.1:${process.env.TEST_PORT ?? 4173}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "line",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run build && npm run serve:test",
    url: `${baseURL}/ve-huda/`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
});
