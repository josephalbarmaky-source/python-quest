import { expect, test } from "@playwright/test";

import { getLevel, getValidation } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";

const referenceCode = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

async function waitForRuntime(page) {
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
}

async function seedProgress(page, state) {
  await page.addInitScript(
    ({ key, value }) => {
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    { key: STORAGE_KEY, value: state },
  );
}

test("public grading gates progression and preserves completion after a replay failure", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await app.startCourse();
  await app.waitForPython();
  await app.goToStage("task");
  await expect(app.nextButton).toBeDisabled();

  expect((await app.runCode()).status).toBe("failed");
  await expect(app.nextButton).toBeDisabled();
  await app.feedbackHost.getByRole("button", { name: "Show a hint" }).click();
  await expect(page.locator(".hint-card")).toContainText("Hint 1 of 3");

  await app.setEditorCode(referenceCode.get(1));
  expect((await app.runCode()).status).toBe("passed");
  await expect(page.locator(".xp-status")).toHaveText("10 tokens");
  await expect(app.nextButton).toBeEnabled();

  const firstPass = await app.readNumberedProgress();
  expect(firstPass.highestUnlockedLevelId).toBe(2);
  expect(firstPass.completed[1].passingCode).toBe(referenceCode.get(1));
  expect(firstPass.revealedHints[1]).toBe(1);

  await app.setEditorCode('print("Not the mission")\n');
  await expect(app.feedbackHost).toContainText("Your code has changed");
  expect((await app.runCode()).status).toBe("failed");
  await expect(page.locator(".xp-status")).toHaveText("10 tokens");
  await expect(app.nextButton).toBeEnabled();

  const replay = await app.readNumberedProgress();
  expect(replay.highestUnlockedLevelId).toBe(2);
  expect(replay.completed[1].passingCode).toBe(referenceCode.get(1));
  expect(replay.drafts[1].code).toBe('print("Not the mission")\n');
});

test("code that prints the right answer passes, whatever way it is written", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(21, referenceCode) });
  await app.waitForPython();
  await app.goToLevel(1);
  await app.setEditorCode("print(98456 - 45000)");
  expect((await app.runCode()).status).toBe("passed");

  // A later tool, in an early mission.
  await app.goToLevel(21);
  await app.setEditorCode(
    'from statistics import mean\nprint(f"Mean: {mean([float(input()) for _ in range(2)]):.2f}")',
  );
  expect((await app.runCode()).status).toBe("passed");

  // Printing the sample answer does not work when the input changes.
  await app.setEditorCode(
    `input()\ninput()\nprint(${JSON.stringify(getLevel(21).challenge.sample.stdout)})`,
  );
  const copied = await app.runCode();
  expect(copied).toMatchObject({
    status: "failed",
    failureCode: "hidden_mismatch",
  });
  await expect(page.locator(".input-column")).toContainText(
    "Input that failed",
  );
});

test("a running program locks navigation and ignores messages from older runs", async ({
  page,
}) => {
  const level = getLevel(17);
  const seeded = {
    ...buildProgressThrough(17, referenceCode),
    drafts: {
      17: {
        code: referenceCode.get(17),
        updatedAt: FIXED_TIME,
        baseSnapshot: null,
      },
    },
  };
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
              window.__pythonQuestReleaseRun = () => {
                if (transfer === undefined) {
                  nativePostMessage(message);
                } else {
                  nativePostMessage(message, transfer);
                }
              };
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

  const app = new AppDriver(page);
  await page.goto(`/#/learn/${level.key}/task`);
  await expect(app.missionTitle).toHaveText(level.title);
  await app.waitForPython();
  await app.showPane("code");
  await app.runButton.click();
  await expect
    .poll(() => page.evaluate(() => window.__pythonQuestActiveRequestId))
    .not.toBeUndefined();
  await expect(app.previousButton).toBeDisabled();
  await expect(app.nextButton).toBeDisabled();

  // Leaving is not possible while the program runs.
  await page.evaluate((key) => {
    window.location.hash = `#/learn/${key}/learn`;
  }, getLevel(1).key);
  await expect(app.missionTitle).toHaveText(level.title);
  await expect
    .poll(() => page.evaluate(() => window.location.hash))
    .toContain(level.key);

  const results = page.locator("#console-region");
  const beforeStale = await results.textContent();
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
  expect(await results.textContent()).toBe(beforeStale);

  await page.evaluate(() => window.__pythonQuestReleaseRun());
  await expect(app.feedbackHost).toHaveAttribute("data-status", "passed");
  await app.waitForPython();
  await expect(app.previousButton).toBeEnabled();
  await expect(app.nextButton).toBeEnabled();
  const saved = await app.readNumberedProgress();
  expect(saved.completed[17].passingCode).toBe(referenceCode.get(17));
  expect(saved.highestUnlockedLevelId).toBe(18);
});

test("another mission opens without the last mission's output, and keeps its own code", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: {
      ...buildProgressThrough(2, referenceCode),
      drafts: {
        2: {
          code: 'print("saved mission two code")\n',
          updatedAt: FIXED_TIME,
          baseSnapshot: null,
        },
      },
    },
  });
  await app.waitForPython();
  await app.goToLevel(1);
  await app.setEditorCode('print("old output")');
  await app.runCode();
  await expect(app.output).toHaveText("old output");
  await app.goToNextMission();
  await expect(app.missionTitle).toHaveText(getLevel(2).title);
  await app.goToStage("task");
  await expect(app.output).toHaveCount(0);
  await expect(app.feedbackHost).toHaveAttribute("data-status", "idle");
  await expect(app.editor).toContainText("saved mission two code");
});

test("a unit's last mission gives its badge and tokens once", async ({
  page,
}) => {
  const checkpoint = getLevel(5);
  expect(checkpoint.kind).toBe("checkpoint");
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(5, referenceCode) });
  await app.waitForPython();
  await app.goToLevel(5);
  await app.setEditorCode(referenceCode.get(5));
  const first = await app.runCode();
  expect(first.feedback).toContain("You earned 30 tokens.");
  expect(first.feedback).toContain("New badge: First Calculations!");
  await expect(page.locator(".xp-status")).toHaveText("70 tokens");

  const again = await app.runCode();
  expect(again.feedback).not.toContain("You earned");
  const replayed = await app.readProgress();
  expect(replayed.badges).toEqual(["First Calculations"]);
  expect(replayed.xp).toBe(70);

  await app.feedbackHost.getByRole("button", { name: "Next mission" }).click();
  await expect(app.missionTitle).toHaveText(getLevel(6).title);
});

test("project lineage preserves downstream work and repairs authoritative snapshots", async ({
  page,
}) => {
  const previousId = 153;
  const nextId = 154;
  const previous = getLevel(previousId);
  const next = getLevel(nextId);
  const app = new AppDriver(page);
  const previousInputs = getValidation(
    previous.challenge.validationId,
  ).cases.find((testCase) => testCase.visibility === "visible").inputs;

  await seedProgress(page, {
    ...buildProgressThrough(nextId, referenceCode),
    drafts: {
      [nextId]: {
        code: referenceCode.get(nextId),
        updatedAt: FIXED_TIME,
        baseSnapshot: { levelId: previousId, revision: 1 },
      },
    },
  });
  await page.goto("/");
  await waitForRuntime(page);

  const raw = () =>
    page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORAGE_KEY);
  const view = () =>
    page.evaluate(async () => {
      const { loadProgress } =
        await import("/src/persistence/progress-store.js");
      const { levels } = await import("/src/curriculum/index.js");
      return loadProgress(window.localStorage, levels);
    });

  expect((await view()).drafts[nextId].baseSnapshot).toEqual({
    levelId: previousId,
    revision: 1,
  });

  // Replaying the previous project stage publishes revision 2.
  await app.goToLevel(previousId);
  await app.setEditorCode(referenceCode.get(previousId));
  await app.runCode({ inputAnswers: previousInputs });
  expect((await view()).completed[previousId].projectRevision).toBe(2);

  await app.goToLevel(nextId);
  await app.showPane("code");
  await expect(
    page.getByRole("button", { name: "Use newest previous step" }),
  ).toBeVisible();
  const unchanged = (await view()).drafts[nextId];
  expect(unchanged.code).toBe(referenceCode.get(nextId));
  expect(unchanged.baseSnapshot.revision).toBe(1);

  const dialog = page.getByRole("dialog", {
    name: "Use your newest code from the last step?",
  });
  await page.getByRole("button", { name: "Use newest previous step" }).click();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  expect((await view()).drafts[nextId].code).toBe(referenceCode.get(nextId));

  await page.getByRole("button", { name: "Use newest previous step" }).click();
  await dialog.getByRole("button", { name: "Use newest code" }).click();
  const replaced = (await view()).drafts[nextId];
  expect(replaced.baseSnapshot).toEqual({
    levelId: previousId,
    revision: 2,
  });
  expect(replaced.code).toBe(
    `${referenceCode.get(previousId)}${next.challenge.starter.append}`,
  );

  // A corrupt snapshot is rebuilt from the authoritative completion.
  await page.evaluate(
    ({ key, previousKey }) => {
      const state = JSON.parse(localStorage.getItem(key));
      state.projectSnapshots[previousKey] = {
        code: "corrupt",
        revision: 99,
        savedAt: "not-a-date",
      };
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: STORAGE_KEY, previousKey: previous.key },
  );
  await page.reload();
  await app.showHint();
  expect((await raw()).projectSnapshots[previous.key]).toMatchObject({
    code: referenceCode.get(previousId),
    revision: 2,
  });

  // An impossible revision is dropped rather than trusted.
  await page.evaluate(
    ({ key, previousKey, nextKey }) => {
      const state = JSON.parse(localStorage.getItem(key));
      state.completed[previousKey].projectRevision = 0;
      state.projectSnapshots[previousKey].revision = 0;
      state.currentLessonKey = nextKey;
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: STORAGE_KEY, previousKey: previous.key, nextKey: next.key },
  );
  await page.reload();
  await expect(app.missionTitle).toHaveText(previous.title);
  await app.showHint();
  const truncated = await raw();
  expect(truncated.completed[previous.key]).toBeUndefined();
  expect(truncated.projectSnapshots[previous.key]).toBeUndefined();
  expect((await view()).highestUnlockedLevelId).toBe(previousId);
});
