import { expect, test } from "@playwright/test";

import { getLevel, getValidation } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const HIDDEN_PROGRESS = "Example passed. Checking another input...";

const referenceCode = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

async function waitForRuntime(page) {
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
}

async function readProgressView(page) {
  return page.evaluate(async () => {
    const { loadProgress } = await import("/src/persistence/progress-store.js");
    const { levels } = await import("/src/curriculum/index.js");
    return loadProgress(window.localStorage, levels);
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
  await app.completeOnboarding();
  await app.goToStage("task");

  const next = page.getByRole("button", { name: "Next" });
  const run = page.getByRole("button", { name: /^Run( example| code)?$/ });

  await run.click();
  await expect(page.locator(".failure-feedback")).toBeVisible();
  await expect(next).toBeDisabled();

  await page.locator(".lesson-anatomy [data-action='show-hint']").click();
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();

  await app.setEditorCode(referenceCode.get(1));
  await run.click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 Trail Tokens");
  await expect(next).toBeEnabled();

  const firstPass = await readProgressView(page);
  expect(firstPass.highestUnlockedLevelId).toBe(2);
  expect(firstPass.completed[1].passingCode).toBe(referenceCode.get(1));
  expect(firstPass.drafts[1].code).toBe(referenceCode.get(1));
  expect(firstPass.revealedHints[1]).toBe(1);

  await app.setEditorCode('print("Not the mission")\n');
  await run.click();
  await expect(page.locator(".failure-feedback")).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 Trail Tokens");
  await expect(next).toBeEnabled();

  const replay = await readProgressView(page);
  expect(replay.highestUnlockedLevelId).toBe(2);
  expect(replay.completed[1].passingCode).toBe(referenceCode.get(1));
  expect(replay.drafts[1].code).toBe('print("Not the mission")\n');
});

test("public level 17 run announces hidden checking once and ignores stale progress", async ({
  page,
}) => {
  const level = getLevel(17);
  const visibleInputs = getValidation(level.challenge.validationId).cases.find(
    (testCase) => testCase.visibility === "visible",
  ).inputs;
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

  await page.goto("/");
  await expect(page.locator(".app-body")).toBeVisible();
  await expect(page.locator(".lesson-header h2")).toHaveText(level.title);
  await waitForRuntime(page);
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.locator("button[data-stage='task']").click();
  await observeProgress(page);

  await page.getByRole("button", { name: /^Run( example| code)?$/ }).click();
  const inputDialog = page.getByRole("dialog", {
    name: "Your program is waiting for input",
  });
  await expect(inputDialog).toBeVisible();
  const fields = inputDialog.getByRole("textbox");
  for (const [index, value] of visibleInputs.entries()) {
    await fields.nth(index).fill(value);
  }
  await inputDialog
    .getByRole("button", { name: "Run with these answers" })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__pythonQuestActiveRequestId))
    .not.toBeUndefined();

  const previous = page.getByRole("button", { name: "Previous" });
  const next = page.getByRole("button", { name: "Next" });
  await expect(previous).toBeDisabled();
  await expect(next).toBeDisabled();

  await page.evaluate((key) => {
    window.location.hash = `#/learn/${key}/learn`;
  }, getLevel(1).key);
  await expect(page.locator(".lesson-header h2")).toHaveText(level.title);
  await expect
    .poll(() => page.evaluate(() => window.location.hash))
    .toContain(level.key);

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
  expect(await page.locator("#console-region").textContent()).toBe(beforeStale);

  await page.evaluate(() => window.__pythonQuestReleaseRun());

  await expect
    .poll(async () => (await readProgressView(page)).completed[17])
    .toBeTruthy();
  await expect(page.locator("#feedback-region")).toContainText("complete");
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
  await expect(previous).toBeEnabled();
  await expect(next).toBeEnabled();
  const announcements = await page.evaluate(
    () => window.__pythonQuestProgressAnnouncements,
  );
  expect(announcements).toEqual([HIDDEN_PROGRESS]);

  const saved = await readProgressView(page);
  expect(saved.completed[17].passingCode).toBe(referenceCode.get(17));
  expect(saved.highestUnlockedLevelId).toBe(18);
});

test("changing levels clears previous run presentation and preserves destination progress", async ({
  page,
}) => {
  await page.goto("/");

  const snapshot = await page.evaluate(async (fixedTime) => {
    const [{ createAppShell }, { createController }, { createInitialState }] =
      await Promise.all([
        import("/src/ui/app-shell.js"),
        import("/src/app/controller.js"),
        import("/src/state/reducer.js"),
      ]);
    const root = document.createElement("div");
    root.id = "level-transition-test-app";
    document.body.replaceChildren(root);
    const elements = createAppShell(root);
    const destinationDraft = {
      code: "print('saved level 2 draft')\n",
      updatedAt: fixedTime,
      baseSnapshot: null,
    };
    const initialState = {
      ...createInitialState(),
      onboardingComplete: true,
      currentLevelId: 1,
      highestUnlockedLevelId: 2,
      completed: {
        1: {
          passedAt: fixedTime,
          attemptsAtPass: 2,
          hintsUsed: 1,
          xpAwarded: 10,
          passingCode: "print('complete')\n",
          projectRevision: null,
        },
      },
      drafts: { 2: destinationDraft },
      attempts: { 1: 2, 2: 4 },
      revealedHints: { 1: 1, 2: 2 },
      projectSnapshots: {
        46: {
          code: "def parse_quantity(text):\n    return 1\n",
          revision: 1,
          savedAt: fixedTime,
        },
      },
      xp: 10,
      badges: ["Signal Starter"],
      runtime: {
        status: "ready",
        progress: {
          requestId: "run-level-1",
          stage: "hidden-checking",
          completedCases: 1,
          totalCases: 3,
        },
        result: {
          status: "failed",
          message: "Old feedback",
          expected: "expected",
          actual: "actual",
          visible: {
            stdout: "old stdout\n",
            stderr: "old stderr\n",
            inputs: [{ prompt: "Name? ", answer: "Ada" }],
            error: {
              type: "ValueError",
              message: "old error",
              traceback: "old traceback",
            },
          },
        },
      },
    };
    const controller = createController({
      elements,
      initialState,
      storage: null,
    });
    controller.start();

    const before = {
      stdout: elements.stdout.textContent,
      stderr: elements.stderr.textContent,
      inputRows: elements.inputTranscript.querySelectorAll(".input-row").length,
      progressRows:
        elements.consoleHost.querySelectorAll(".console-progress").length,
      errorRows: elements.consoleHost.querySelectorAll(".console-error").length,
      feedbackCards:
        elements.feedbackHost.querySelectorAll(".feedback-card").length,
      technicalDetails: elements.consoleHost.querySelectorAll(
        ".console-error details",
      ).length,
      feedbackText: elements.feedbackHost.textContent,
    };

    controller.dispatch({ type: "SELECT_LEVEL", levelId: 2 });
    controller.dispatch({ type: "SELECT_STAGE", stage: "task" });
    const state = controller.getState();
    const after = {
      stdout: elements.stdout.textContent,
      stderr: elements.stderr.textContent,
      inputRows: elements.inputTranscript.querySelectorAll(".input-row").length,
      progressRows:
        elements.consoleHost.querySelectorAll(".console-progress").length,
      errorRows: elements.consoleHost.querySelectorAll(".console-error").length,
      feedbackCards:
        elements.feedbackHost.querySelectorAll(".feedback-card").length,
      technicalDetails: elements.consoleHost.querySelectorAll(
        ".console-error details",
      ).length,
      heading: elements.lessonHeader.querySelector("h2")?.textContent,
      editorCode: elements.editorHost.querySelector(".cm-content")?.textContent,
      state: {
        currentLevelId: state.currentLevelId,
        draft: state.drafts[2],
        hintCount: state.revealedHints[2],
        attempts: state.attempts,
        completed: state.completed,
        xp: state.xp,
        badges: state.badges,
        projectSnapshots: state.projectSnapshots,
      },
    };
    controller.destroy();
    return { before, after };
  }, FIXED_TIME);

  expect(snapshot.before).toMatchObject({
    stdout: "old stdout\n",
    stderr: "",
    inputRows: 1,
    progressRows: 1,
    errorRows: 0,
    feedbackCards: 1,
    technicalDetails: 0,
  });
  expect(snapshot.before.feedbackText).toContain("Old feedback");
  expect(snapshot.before.feedbackText).toContain("Expected: expected");
  expect(snapshot.before.feedbackText).toContain("Actual: actual");
  expect(snapshot.after.stdout).toBe("(no output)");
  expect(snapshot.after.stderr).toBe("");
  expect(snapshot.after.inputRows).toBe(0);
  expect(snapshot.after.progressRows).toBe(0);
  expect(snapshot.after.errorRows).toBe(0);
  expect(snapshot.after.feedbackCards).toBe(0);
  expect(snapshot.after.technicalDetails).toBe(0);
  expect(snapshot.after.heading).toBe(getLevel(2).title);
  expect(snapshot.after.editorCode).toContain("saved level 2 draft");
  expect(snapshot.after.state).toMatchObject({
    currentLevelId: 2,
    draft: {
      code: "print('saved level 2 draft')\n",
      updatedAt: FIXED_TIME,
      baseSnapshot: null,
    },
    hintCount: 2,
    attempts: { 1: 2, 2: 4 },
    completed: {
      1: {
        passingCode: "print('complete')\n",
      },
    },
    xp: 10,
    badges: ["Signal Starter"],
    projectSnapshots: {
      46: {
        revision: 1,
      },
    },
  });
});

test("checkpoint completion awards once and waits for Rest or Continue", async ({
  page,
}) => {
  const checkpoint = getLevel(5);
  expect(checkpoint.kind).toBe("checkpoint");
  await seedProgress(page, buildProgressThrough(5, referenceCode));
  await page.goto("/");
  await waitForRuntime(page);
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.locator("button[data-stage='task']").click();
  await setEditorCode(page, referenceCode.get(5));

  const app = new AppDriver(page);
  await app.runCode();

  const celebration = page.locator(".celebration-card");
  await expect(celebration).toBeVisible();
  await expect(celebration).toContainText("30 Trail Tokens earned");
  await expect(celebration).toContainText("First Calculations");
  await expect(page.locator(".xp-status")).toHaveText("70 Trail Tokens");
  await expect(page.locator(".lesson-header h2")).toHaveText(checkpoint.title);

  await celebration.getByRole("button", { name: "Rest here" }).click();
  await expect(celebration).toHaveCount(0);
  await expect(page.locator(".lesson-header h2")).toHaveText(checkpoint.title);

  await app.runCode();
  await expect(celebration).toBeVisible();
  await expect(celebration).toContainText(
    "Replay complete. Trail Tokens are earned only on first completion.",
  );
  await expect(page.locator(".xp-status")).toHaveText("70 Trail Tokens");
  const replayed = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(replayed.badges).toEqual(["First Calculations"]);
  expect(replayed.xp).toBe(70);

  await celebration
    .getByRole("button", { name: "Continue to level 6" })
    .click();
  await expect(page.locator(".lesson-header h2")).toHaveText(getLevel(6).title);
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
  await expect(
    page.getByRole("button", { name: "Use latest previous stage" }),
  ).toBeVisible();
  const unchanged = (await view()).drafts[nextId];
  expect(unchanged.code).toBe(referenceCode.get(nextId));
  expect(unchanged.baseSnapshot.revision).toBe(1);

  const dialog = page.getByRole("dialog", {
    name: "Use latest previous stage?",
  });
  await page.getByRole("button", { name: "Use latest previous stage" }).click();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  expect((await view()).drafts[nextId].code).toBe(referenceCode.get(nextId));

  await page.getByRole("button", { name: "Use latest previous stage" }).click();
  await dialog
    .getByRole("button", { name: "Use latest previous stage" })
    .click();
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
  await page.locator("[data-action='show-hint']").click();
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
  await expect(page.locator(".lesson-header h2")).toHaveText(previous.title);
  await page.locator("[data-action='show-hint']").click();
  const truncated = await raw();
  expect(truncated.completed[previous.key]).toBeUndefined();
  expect(truncated.projectSnapshots[previous.key]).toBeUndefined();
  expect((await view()).highestUnlockedLevelId).toBe(previousId);
});
