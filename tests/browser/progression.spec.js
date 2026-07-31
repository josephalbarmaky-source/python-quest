import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const HIDDEN_PROGRESS = "Example passed. Checking another input...";

const referenceCode = new Map(
  await Promise.all(
    [1, 6, 17, 85, 86].map(async (levelId) => [
      levelId,
      await readFile(
        new URL(
          `../fixtures/v2/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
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

function prefixThroughLevelSixteen(levelSeventeenCode) {
  return {
    schemaVersion: 1,
    onboardingComplete: true,
    currentLevelId: 17,
    highestUnlockedLevelId: 17,
    completed: Object.fromEntries(
      Array.from({ length: 16 }, (_, index) => {
        const levelId = index + 1;
        return [levelId, completion(levelId)];
      }),
    ),
    drafts: {
      17: {
        code: levelSeventeenCode,
        updatedAt: FIXED_TIME,
        baseSnapshot: null,
      },
    },
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 200,
    badges: ["Signal Starter"],
    settings: { motion: "system", fontScale: "normal" },
  };
}

function prefixState(lastCompletedLevelId, currentLevelId, draftCode) {
  return {
    schemaVersion: 1,
    onboardingComplete: true,
    currentLevelId,
    highestUnlockedLevelId: currentLevelId,
    completed: Object.fromEntries(
      Array.from({ length: lastCompletedLevelId }, (_, index) => {
        const levelId = index + 1;
        return [levelId, completion(levelId)];
      }),
    ),
    drafts: {
      [currentLevelId]: {
        code: draftCode,
        updatedAt: FIXED_TIME,
        baseSnapshot: null,
      },
    },
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 0,
    badges: [],
    settings: { motion: "system", fontScale: "normal" },
  };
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

  await page.locator(".lesson-anatomy [data-action='show-hint']").click();
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();

  await setEditorCode(page, referenceCode.get(1));
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 Trail Tokens");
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
  await expect(page.locator(".xp-status")).toHaveText("10 Trail Tokens");
  await expect(next).toBeEnabled();
  await expect(levelTwo).toBeEnabled();

  const replay = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(replay.highestUnlockedLevelId).toBe(2);
  expect(replay.completed["1"].passingCode).toBe(referenceCode.get(1));
  expect(replay.drafts["1"].code).toBe('print("Not the mission")\n');
});

test("public level 17 run announces hidden checking once and ignores stale progress", async ({
  page,
}) => {
  const seeded = prefixThroughLevelSixteen(referenceCode.get(17));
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
  await expect(page.locator(".app-layout")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Level 17:/ })).toBeVisible();
  await waitForRuntime(page);
  await observeProgress(page);

  await page.getByRole("button", { name: "Run", exact: true }).click();
  const inputDialog = page.getByRole("dialog", {
    name: "Your program is waiting for input",
  });
  await expect(inputDialog).toBeVisible();
  await inputDialog.getByRole("textbox").fill("10");
  await inputDialog
    .getByRole("button", { name: "Run with these answers" })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__pythonQuestActiveRequestId))
    .not.toBeUndefined();

  const previous = page.getByRole("button", { name: "Previous" });
  const next = page.getByRole("button", { name: "Next" });
  const allLevels = page.locator(".all-levels-button");
  await expect(previous).toBeDisabled();
  await expect(next).toBeDisabled();
  await expect(allLevels).toBeDisabled();
  for (let levelId = 1; levelId <= 17; levelId += 1) {
    await expect(page.locator(`[data-level-id='${levelId}']`)).toBeDisabled();
  }

  await page.evaluate(() => {
    window.location.hash = "#level=1";
  });
  await expect(page.getByRole("heading", { name: /Level 17:/ })).toBeVisible();
  await expect(page).toHaveURL(/#level=17$/);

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

  await expect(page.locator(".success-feedback")).toBeVisible({
    timeout: 10_000,
  });
  await expect(previous).toBeEnabled();
  await expect(next).toBeEnabled();
  await expect(allLevels).toBeEnabled();
  for (let levelId = 1; levelId <= 18; levelId += 1) {
    await expect(page.locator(`[data-level-id='${levelId}']`)).toBeEnabled();
  }
  const announcements = await page.evaluate(
    () => window.__pythonQuestProgressAnnouncements,
  );
  expect(announcements).toEqual([HIDDEN_PROGRESS]);

  const saved = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(saved.completed["17"].passingCode).toBe(referenceCode.get(17));
  expect(saved.highestUnlockedLevelId).toBe(18);
  expect(saved.xp).toBe(210);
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
      heading: elements.lessonHost.querySelector("h2")?.textContent,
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
  expect(snapshot.after.heading).toMatch(/^Level 2:/);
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
  await seedProgress(page, prefixState(5, 6, referenceCode.get(6)));
  await page.goto("/");
  await waitForRuntime(page);
  await page.getByRole("button", { name: "Run", exact: true }).click();

  const celebration = page.locator(".celebration-card");
  await expect(celebration).toBeVisible();
  await expect(celebration).toContainText("30 Trail Tokens earned.");
  await expect(celebration).toContainText("First Signal");
  await expect(page.locator(".xp-status")).toHaveText("80 Trail Tokens");
  await expect(page.getByRole("heading", { name: /Level 6:/ })).toBeVisible();

  await celebration.getByRole("button", { name: "Rest here" }).click();
  await expect(celebration).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Level 6:/ })).toBeVisible();

  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(celebration).toBeVisible();
  await expect(celebration).toContainText(
    "Replay complete. Trail Tokens are earned only on first completion.",
  );
  await expect(page.locator(".xp-status")).toHaveText("80 Trail Tokens");
  const replayed = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(replayed.badges).toEqual(["First Signal"]);
  expect(replayed.xp).toBe(80);

  await celebration
    .getByRole("button", { name: "Continue to level 7" })
    .click();
  await expect(page.getByRole("heading", { name: /Level 7:/ })).toBeVisible();
});

test("project lineage preserves downstream work and repairs authoritative snapshots", async ({
  page,
}) => {
  await seedProgress(page, prefixState(84, 85, referenceCode.get(85)));
  await page.goto("/");
  await waitForRuntime(page);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();

  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("heading", { name: /Level 86:/ })).toBeVisible();
  await setEditorCode(page, referenceCode.get(86));
  await page.waitForTimeout(450);
  const level47BeforeReplay = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key)).drafts["86"];
  }, STORAGE_KEY);
  expect(level47BeforeReplay.baseSnapshot).toEqual({
    levelId: 85,
    revision: 1,
  });

  await page.getByRole("button", { name: "Previous" }).click();
  await expect(page.getByRole("heading", { name: /Level 85:/ })).toBeVisible();
  await setEditorCode(page, referenceCode.get(85));
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await page.getByRole("button", { name: "Next" }).click();

  await expect(page.locator(".cm-content")).toContainText("class QuestPack");
  await expect(
    page.getByRole("button", {
      name: "Use latest previous stage",
    }),
  ).toBeVisible();
  const unchanged = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key)).drafts["86"];
  }, STORAGE_KEY);
  expect(unchanged.code).toBe(referenceCode.get(86));
  expect(unchanged.baseSnapshot.revision).toBe(1);

  await page.getByRole("button", { name: "Use latest previous stage" }).click();
  const latestDialog = page.getByRole("dialog", {
    name: "Use latest previous stage?",
  });
  await latestDialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator(".cm-content")).toContainText("class QuestPack");
  expect(
    await page.evaluate((key) => {
      return JSON.parse(localStorage.getItem(key)).drafts["86"].code;
    }, STORAGE_KEY),
  ).toBe(referenceCode.get(86));

  await page.getByRole("button", { name: "Use latest previous stage" }).click();
  await latestDialog
    .getByRole("button", { name: "Use latest previous stage" })
    .click();
  const replaced = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key)).drafts["86"];
  }, STORAGE_KEY);
  expect(replaced.baseSnapshot).toEqual({
    levelId: 85,
    revision: 2,
  });
  expect(replaced.code).toBe(
    `${referenceCode.get(85)}${getLevel(86).challenge.starter.append}`,
  );

  await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key));
    state.projectSnapshots["85"] = {
      code: "corrupt",
      revision: 99,
      savedAt: "not-a-date",
    };
    localStorage.setItem(key, JSON.stringify(state));
  }, STORAGE_KEY);
  await page.reload();
  await page.locator("[data-action='show-hint']").click();
  const reconstructed = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key)).projectSnapshots["85"];
  }, STORAGE_KEY);
  expect(reconstructed).toMatchObject({
    code: referenceCode.get(85),
    revision: 2,
  });

  await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key));
    state.completed["85"].projectRevision = 0;
    state.projectSnapshots["85"].revision = 0;
    state.currentLevelId = 86;
    localStorage.setItem(key, JSON.stringify(state));
  }, STORAGE_KEY);
  await page.reload();
  await expect(page.getByRole("heading", { name: /Level 85:/ })).toBeVisible();
  await expect(page.locator("[data-level-id='86']")).toBeDisabled();
  await page.locator("[data-action='show-hint']").click();
  const truncated = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(truncated.completed["85"]).toBeUndefined();
  expect(truncated.projectSnapshots["85"]).toBeUndefined();
  expect(truncated.highestUnlockedLevelId).toBe(85);
});
