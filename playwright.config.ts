import { defineConfig, devices } from "@playwright/test";

// 🎭 Playwright settings for the Bug Switchboard
export default defineConfig({
  // Where our test files live
  testDir: "./tests",

  // Run test files at the same time to save time
  fullyParallel: true,

  // On GitHub Actions (CI), fail if someone left a test.only in the code
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI only (we'll talk about why later 👀)
  retries: process.env.CI ? 2 : 0,

  // Make a pretty HTML report after every run
  reporter: "html",

  use: {
    // Every page.goto('/') goes to our store
    baseURL: "http://localhost:5173",

    // Save a trace when a test fails, so we can replay exactly what happened
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  // Which browsers to test in
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  // Start the store automatically before the tests run
  webServer: {
    command: "npm run dev --prefix store -- --port 5173 --strictPort",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
