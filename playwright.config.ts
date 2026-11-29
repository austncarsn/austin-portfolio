import type { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  testDir: "tests",
  testMatch: /redesign.*\.spec\.ts/,
  timeout: 60000,
  workers: 1, // Prevent launching too many concurrent browsers on M2 Mac (fixes system freezes)
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02,
    },
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        viewport: { width: 1280, height: 900 },
        launchOptions: {
          args: ["--disable-gpu", "--disable-dev-shm-usage"], // Prevent GPU crashes/freezes on macOS Tahoe
        },
      },
    },
    {
      name: "firefox",
      use: { browserName: "firefox", viewport: { width: 1280, height: 900 } },
    },
    {
      name: "webkit",
      use: { browserName: "webkit", viewport: { width: 1280, height: 900 } },
    },
  ],
  use: {
    baseURL: "http://127.0.0.1:5187",
    actionTimeout: 30000,
    navigationTimeout: 45000,
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5187 --strictPort",
    url: "http://127.0.0.1:5187",
    timeout: 120000,
    reuseExistingServer: false,
  },
};

export default config;
