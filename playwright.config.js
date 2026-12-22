import { defineConfig, devices } from "@playwright/test";

const usePreview = process.env.PYQUEST_SERVER === "preview";
const serverCommand = usePreview
  ? "npm run build && npm run preview"
  : "npm run dev";

const baseURL = "http://127.0.0.1:14173";
const nonChromiumIgnores = [
  /curriculum-(?:reference|near-miss|content)\.spec\.js$/,
  /performance\.spec\.js$/,
];

export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 5000,
  },
  use: {
    baseURL,
    actionTimeout: 10_000,
    trace: "on-first-retry",
  },
  webServer: {
    command: serverCommand,
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
      testMatch: /\.spec\.js$/,
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
      },
      testIgnore: nonChromiumIgnores,
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
      },
      testIgnore: nonChromiumIgnores,
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 5"],
      },
      testIgnore: nonChromiumIgnores,
    },
    {
      name: "mobile-webkit",
      use: {
        ...devices["iPhone 13"],
      },
      testIgnore: nonChromiumIgnores,
    },
  ],
});
