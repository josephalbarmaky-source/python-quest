import { defineConfig, devices } from "@playwright/test";

const usePreview = process.env.PYQUEST_SERVER === "preview";
const serverCommand = usePreview
  ? "npm run build && npm run preview"
  : "npm run dev";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/browser",
  timeout: 60_000,
  expect: {
    timeout: 5000,
  },
  use: {
    baseURL,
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
      testMatch:
        /(?<!curriculum-(reference|near-miss|content)\.spec\.js)\.spec\.js$/,
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
      },
      testMatch:
        /(?<!curriculum-(reference|near-miss|content)\.spec\.js)\.spec\.js$/,
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 5"],
      },
      testMatch:
        /(?<!curriculum-(reference|near-miss|content)\.spec\.js)\.spec\.js$/,
    },
    {
      name: "mobile-webkit",
      use: {
        ...devices["iPhone 13"],
      },
      testMatch:
        /(?<!curriculum-(reference|near-miss|content)\.spec\.js)\.spec\.js$/,
    },
  ],
});
