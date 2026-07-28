import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const HIDDEN_PROGRESS = "Example passed. Checking another input...";

const referenceCode = new Map(
  await Promise.all(
    [1, 6].map(async (levelId) => [
      levelId,
      await readFile(
        new URL(
          `../fixtures/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      ),
    ]),
  ),
);

async function waitForRuntime(page) {
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
}

async function setEditorCode(page, code) {
  const editor = page.locator(".cm-content");
  await expect(editor).toBeVisible();
  await editor.fill(code);
}

async function observeProgress(page) {
  await page.evaluate(() => {
    window.__pythonQuestProgressAnnouncements = [];
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const added of record.addedNodes) {
          if (!(added instanceof Element)) {
            continue;
          }
          const progressNodes = added.matches(".console-progress")
            ? [added]
            : [...added.querySelectorAll(".console-progress")];
          for (const progress of progressNodes) {
            window.__pythonQuestProgressAnnouncements.push(
              progress.textContent,
            );
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.__pythonQuestProgressObserver = observer;
  });
}

function completion(levelId) {
  const level = getLevel(levelId);
  return {
    passedAt: FIXED_TIME,
    attemptsAtPass: 1,
    hintsUsed: 0,
    xpAwarded: level.reward.xp,
    passingCode: `# structurally valid level ${levelId} completion\n`,
    projectRevision: null,
  };
}

function prefixThroughLevelFive(levelSixCode) {
  return {
    schemaVersion: 1,
    onboardingComplete: true,
    currentLevelId: 6,
    highestUnlockedLevelId: 6,
    completed: Object.fromEntries(
      Array.from({ length: 5 }, (_, index) => {
        const levelId = index + 1;
        return [levelId, completion(levelId)];
      }),
    ),
    drafts: {
      6: {
        code: levelSixCode,
        updatedAt: FIXED_TIME,
        baseSnapshot: null,
      },
    },
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 70,
    badges: ["Signal Starter"],
    settings: { motion: "system", fontScale: "normal" },
  };
}

test("public grading gates progression and preserves completion after a replay failure", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start level 1" }).click();
  await waitForRuntime(page);
  await observeProgress(page);

  const next = page.getByRole("button", { name: "Next" });
  const levelTwo = page.locator("[data-level-id='2']");
  const levelThree = page.locator("[data-level-id='3']");

  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".failure-feedback")).toBeVisible();
  await expect(next).toBeDisabled();
  await expect(levelTwo).toBeDisabled();
  await expect(levelTwo).toHaveAttribute("data-state", "locked");

  await page.locator("[data-action='show-hint']").click();
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();

  await setEditorCode(page, referenceCode.get(1));
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 XP");
  await expect(next).toBeEnabled();
  await expect(levelTwo).toBeEnabled();
  await expect(levelTwo).toHaveAttribute("data-state", "available");
  await expect(levelThree).toBeDisabled();
  await expect(levelThree).toHaveAttribute("data-state", "locked");
  expect(
    await page.evaluate(() => window.__pythonQuestProgressAnnouncements),
  ).toEqual([]);

  const firstPass = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(firstPass.highestUnlockedLevelId).toBe(2);
  expect(firstPass.completed["1"].passingCode).toBe(referenceCode.get(1));
  expect(firstPass.drafts["1"].code).toBe(referenceCode.get(1));
  expect(firstPass.revealedHints["1"]).toBe(1);

  await setEditorCode(page, 'print("Not the mission")\n');
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".failure-feedback")).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 XP");
  await expect(next).toBeEnabled();
  await expect(levelTwo).toBeEnabled();

  const replay = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(replay.highestUnlockedLevelId).toBe(2);
  expect(replay.completed["1"].passingCode).toBe(referenceCode.get(1));
  expect(replay.drafts["1"].code).toBe('print("Not the mission")\n');
});

test("public level 6 run announces hidden checking once and ignores stale progress", async ({
  page,
}) => {
  const seeded = prefixThroughLevelFive(referenceCode.get(6));
  await page.addInitScript(
    ({ key, value }) => {
      localStorage.setItem(key, JSON.stringify(value));
      const NativeWorker = window.Worker;
      window.Worker = new Proxy(NativeWorker, {
        construct(Target, argumentsList) {
          const worker = new Target(...argumentsList);
          const nativePostMessage = worker.postMessage.bind(worker);
          worker.postMessage = (message, transfer) => {
            if (message?.type === "run") {
              window.__pythonQuestActiveRequestId = message.requestId;
              window.setTimeout(() => {
                if (transfer === undefined) {
                  nativePostMessage(message);
                } else {
                  nativePostMessage(message, transfer);
                }
              }, 120);
              return;
            }
            if (transfer === undefined) {
              nativePostMessage(message);
            } else {
              nativePostMessage(message, transfer);
            }
          };
          window.__pythonQuestInjectWorkerMessage = (data) => {
            worker.onmessage?.call(
              worker,
              new MessageEvent("message", { data }),
            );
          };
          return worker;
        },
      });
    },
    { key: STORAGE_KEY, value: seeded },
  );

  await page.goto("/");
  await expect(page.locator(".app-layout")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Level 6:/ })).toBeVisible();
  await waitForRuntime(page);
  await observeProgress(page);

  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => window.__pythonQuestActiveRequestId))
    .not.toBeUndefined();

  const beforeStale = await page.locator("#console-region").textContent();
  await page.evaluate(() => {
    window.__pythonQuestInjectWorkerMessage({
      type: "progress",
      requestId: "stale-task-23-request",
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 3,
    });
  });
  await page.waitForTimeout(30);
  await expect(page.locator(".console-progress")).toHaveCount(0);
  expect(await page.locator("#console-region").textContent()).toBe(
    beforeStale,
  );

  await expect(page.locator(".success-feedback")).toBeVisible({
    timeout: 10_000,
  });
  const announcements = await page.evaluate(
    () => window.__pythonQuestProgressAnnouncements,
  );
  expect(announcements).toEqual([HIDDEN_PROGRESS]);

  const saved = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(saved.completed["6"].passingCode).toBe(referenceCode.get(6));
  expect(saved.highestUnlockedLevelId).toBe(7);
  expect(saved.xp).toBe(80);
});
