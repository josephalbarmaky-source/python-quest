import { expect, test } from "@playwright/test";

import { AppDriver } from "./helpers/app-driver.js";
import { fixtures } from "../fixtures/v3/index.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const referenceLevelOne = fixtures.find(
  ({ levelId }) => levelId === 1,
).reference;

function median(samples) {
  const sorted = [...samples].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

async function installPerformanceObserver(context) {
  await context.addInitScript(() => {
    const performanceState = {
      observerSupported: typeof PerformanceObserver === "function",
      shellReadyAt: Number.POSITIVE_INFINITY,
      longTasks: [],
    };
    globalThis.__pythonQuestPerformance = performanceState;
    if (!performanceState.observerSupported) {
      return;
    }
    const recordLongTasks = (entries) => {
      for (const entry of entries) {
        if (entry.startTime >= performanceState.shellReadyAt) {
          performanceState.longTasks.push({
            name: entry.name,
            startTime: entry.startTime,
            duration: entry.duration,
          });
        }
      }
    };
    const observer = new PerformanceObserver((list) => {
      recordLongTasks(list.getEntries());
    });
    observer.observe({ type: "longtask", buffered: true });
    performanceState.observer = observer;
    performanceState.snapshot = () => {
      recordLongTasks(observer.takeRecords());
      return {
        observerSupported: performanceState.observerSupported,
        longTasks: [...performanceState.longTasks],
      };
    };
  });
}

function watchErrors(page, errors, sampleIndex) {
  page.on("pageerror", (error) => {
    errors.push({
      type: "pageerror",
      sampleIndex,
      message: error.message,
    });
  });
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push({
        type: "console",
        sampleIndex,
        message: message.text(),
      });
    }
  });
}

test("desktop Chromium records cold starts, warm attempts, and authored long tasks", async ({
  browser,
  baseURL,
}, testInfo) => {
  test.setTimeout(180_000);
  const coldRuntimeInitializationMs = [];
  const warmAttemptMs = [];
  const longTasks = [];
  const errors = [];
  const observerSupport = [];
  let warmContext = null;
  let warmPage = null;

  for (let sampleIndex = 0; sampleIndex < 3; sampleIndex += 1) {
    const context = await browser.newContext({ baseURL });
    await installPerformanceObserver(context);
    const page = await context.newPage();
    watchErrors(page, errors, sampleIndex);
    await page.goto("/");
    await expect(
      page.locator("[data-action='continue-learning']"),
    ).toBeVisible();
    const startedAt = await page.evaluate(() => {
      const now = performance.now();
      globalThis.__pythonQuestPerformance.shellReadyAt = now;
      return now;
    });
    await page.locator("[data-action='continue-learning']").click();
    await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
      timeout: 45_000,
    });
    const readyAt = await page.evaluate(() => performance.now());
    coldRuntimeInitializationMs.push(readyAt - startedAt);
    await page.waitForTimeout(100);

    if (sampleIndex < 2) {
      const observed = await page.evaluate(() =>
        globalThis.__pythonQuestPerformance.snapshot(),
      );
      observerSupport.push(observed.observerSupported);
      longTasks.push(
        ...observed.longTasks.map((entry) => ({
          ...entry,
          sampleIndex,
        })),
      );
      await context.close();
    } else {
      warmContext = context;
      warmPage = page;
    }
  }

  await warmPage.locator("button[data-stage='task']").click();
  await new AppDriver(warmPage).setEditorCode(referenceLevelOne);
  const runButton = warmPage.getByRole("button", {
    name: "Run",
    exact: true,
  });
  for (let sampleIndex = 0; sampleIndex < 5; sampleIndex += 1) {
    const attemptsBefore = await warmPage.evaluate((key) => {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved?.attempts?.["variables-input/profit"] ?? 0;
    }, STORAGE_KEY);
    const startedAt = await warmPage.evaluate(() => performance.now());
    await runButton.click();
    await warmPage.waitForFunction(
      ({ key, expectedAttempts }) => {
        const saved = JSON.parse(localStorage.getItem(key));
        return (
          saved.attempts["variables-input/profit"] === expectedAttempts &&
          document.querySelector(".runtime-status")?.textContent ===
            "Python ready" &&
          document.querySelector(".feedback-host").dataset.status === "passed"
        );
      },
      {
        key: STORAGE_KEY,
        expectedAttempts: attemptsBefore + 1,
      },
    );
    const finishedAt = await warmPage.evaluate(() => performance.now());
    warmAttemptMs.push(finishedAt - startedAt);
  }

  await warmPage.waitForTimeout(100);
  const warmObserved = await warmPage.evaluate(() =>
    globalThis.__pythonQuestPerformance.snapshot(),
  );
  observerSupport.push(warmObserved.observerSupported);
  longTasks.push(
    ...warmObserved.longTasks.map((entry) => ({
      ...entry,
      sampleIndex: 2,
    })),
  );
  await warmContext.close();

  const medians = {
    coldRuntimeInitializationMs: median(coldRuntimeInitializationMs),
    warmAttemptMs: median(warmAttemptMs),
  };
  const rawSamples = {
    coldRuntimeInitializationMs,
    warmAttemptMs,
    longTasks,
    errors,
  };
  await testInfo.attach("performance-raw-samples", {
    body: Buffer.from(JSON.stringify(rawSamples, null, 2)),
    contentType: "application/json",
  });
  await testInfo.attach("performance-medians", {
    body: Buffer.from(
      JSON.stringify(
        {
          ...medians,
          reportedTargetsMs: {
            coldRuntimeInitialization: 5_000,
            warmAttempt: 500,
          },
        },
        null,
        2,
      ),
    ),
    contentType: "application/json",
  });
  console.log(
    `Cold runtime median: ${medians.coldRuntimeInitializationMs.toFixed(1)} ms (reported target <= 5000 ms)`,
  );
  console.log(
    `Warm attempt median: ${medians.warmAttemptMs.toFixed(1)} ms (reported target <= 500 ms)`,
  );

  expect(coldRuntimeInitializationMs).toHaveLength(3);
  expect(warmAttemptMs).toHaveLength(5);
  expect(observerSupport).toEqual([true, true, true]);
  expect(errors).toEqual([]);
  expect(longTasks.filter(({ duration }) => duration > 100)).toEqual([]);
});
