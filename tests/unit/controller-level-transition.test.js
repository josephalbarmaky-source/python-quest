/* @vitest-environment jsdom */

import { expect, test, vi } from "vitest";
import { EditorView } from "@codemirror/view";

import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { getLevel } from "../../src/curriculum/index.js";

const REQUEST_ID = "run-level-1";

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

function successfulResult() {
  return {
    requestId: REQUEST_ID,
    status: "passed",
    visible: {
      stdout: "stale stdout\n",
      stderr: "",
      inputs: [],
      error: null,
      durationMs: 5,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
      feedbackKey: null,
    },
  };
}

function createPendingLevelOneController({ storage = null } = {}) {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const running = deferred();
  const runtime = {
    status: "ready",
    start: vi.fn(() => Promise.resolve()),
    run: vi.fn(() => {
      runtime.status = "running";
      controller.handleRuntimeState({ status: "running" });
      return running.promise;
    }),
    check: vi.fn(() => ({ activeRequestId: REQUEST_ID })),
    reset: vi.fn(() => new Promise(() => {})),
    destroy: vi.fn(),
  };
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentStage: "task",
      runtime: { status: "ready", progress: null, result: null },
    },
    storage,
    runtime,
  });
  controller.start();
  elements.runButton.click();
  return { controller, elements, runtime, running };
}

function createDeferredController() {
  const harness = createPendingLevelOneController();
  const { controller, elements } = harness;
  controller.dispatch({
    type: "HYDRATE",
    state: {
      ...controller.getState(),
      currentLevelId: 2,
      highestUnlockedLevelId: 2,
      completed: {
        1: { passingCode: "# saved prerequisite", projectRevision: null },
      },
      drafts: {
        ...controller.getState().drafts,
        2: {
          code: "print('level 2')\n",
          updatedAt: "2026-07-28T10:00:00.000Z",
          baseSnapshot: null,
        },
      },
      runtime: { status: "running", progress: null, result: null },
    },
  });
  expect(document.activeElement).toBe(elements.main);
  return harness;
}

function confirmResetAll(elements) {
  elements.settingsButton.click();
  [...elements.pageHost.querySelectorAll("button")]
    .find((button) => button.textContent === "Clear new-course work")
    .click();
  elements.dialogHost
    .querySelector(".destructive-dialog .danger-button")
    .click();
}

function expectEmptyDestinationPresentation(elements) {
  expect(elements.stdout.textContent).toBe("(no output)");
  expect(elements.stderr.textContent).toBe("");
  expect(elements.inputTranscript.querySelectorAll(".input-row")).toHaveLength(
    0,
  );
  expect(
    elements.consoleHost.querySelectorAll(".console-progress"),
  ).toHaveLength(0);
  expect(elements.consoleHost.querySelectorAll(".console-error")).toHaveLength(
    0,
  );
  expect(elements.feedbackHost.querySelectorAll(".feedback-card")).toHaveLength(
    0,
  );
}

async function settleCallbacks() {
  await Promise.resolve();
  await Promise.resolve();
}

test("editing after a pass labels the result as a previous run without revoking completion", async () => {
  const { controller, elements, runtime, running } =
    createPendingLevelOneController();
  const view = EditorView.findFromDOM(
    elements.editorMount.querySelector(".cm-editor"),
  );
  const executedCode = view.state.doc.toString();
  runtime.status = "ready";
  controller.handleRuntimeState({ status: "ready" });
  running.resolve(successfulResult());
  await settleCallbacks();
  expect(controller.getState().completed[1].passingCode).toBe(executedCode);
  const earnedTokens = controller.getState().xp;
  view.dispatch({
    changes: {
      from: 0,
      to: view.state.doc.length,
      insert: "print('changed draft')",
    },
  });
  expect(elements.feedbackHost.textContent).toContain(
    "Your code has changed; run it again",
  );
  expect(controller.getState().completed[1].passingCode).toBe(executedCode);
  expect(controller.getState().xp).toBe(earnedTokens);
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: executedCode },
  });
  expect(elements.feedbackHost.textContent).not.toContain(
    "Your code has changed",
  );
  controller.destroy();
});

test("ignores delayed progress from a run belonging to the departed level", () => {
  const { controller, elements } = createDeferredController();

  controller.handleRuntimeProgress({
    requestId: REQUEST_ID,
    stage: "hidden-checking",
    completedCases: 1,
    totalCases: 3,
  });

  expectEmptyDestinationPresentation(elements);
  expect(controller.getState().runtime.progress).toBeNull();
  expect(document.activeElement).toBe(elements.main);
  controller.destroy();
});

test("discards a stale successful resolution after accepting final ready state", async () => {
  const { controller, elements, runtime, running } = createDeferredController();
  runtime.status = "ready";
  controller.handleRuntimeState({ status: "ready" });
  running.resolve(successfulResult());
  await settleCallbacks();

  expect(controller.getState().runtime.status).toBe("ready");
  expectEmptyDestinationPresentation(elements);
  expect(document.activeElement).toBe(elements.main);
  expect(elements.allLevelsButton.disabled).toBe(false);
  expect(elements.previousButton.disabled).toBe(false);
  controller.destroy();
});

test("discards a stale rejection after accepting final failed state", async () => {
  const { controller, elements, runtime, running } = createDeferredController();
  runtime.status = "failed";
  controller.handleRuntimeState({
    status: "failed",
    error: { message: "worker failed after departure" },
  });
  running.reject(new Error("stale runtime rejection"));
  await settleCallbacks();

  expect(controller.getState().runtime.status).toBe("failed");
  expectEmptyDestinationPresentation(elements);
  expect(document.activeElement).toBe(elements.main);
  expect(elements.allLevelsButton.disabled).toBe(false);
  expect(elements.previousButton.disabled).toBe(false);
  controller.destroy();
});

test("a stale passing result cannot repopulate or persist after Reset all", async () => {
  const writes = [];
  const removals = [];
  const storage = {
    setItem: (...args) => writes.push(args),
    removeItem: (...args) => removals.push(args),
  };
  const { controller, elements, running } = createPendingLevelOneController({
    storage,
  });

  confirmResetAll(elements);
  const pristine = structuredClone(controller.getState());
  const resetFocus = document.activeElement;
  writes.length = 0;
  running.resolve(successfulResult());
  await settleCallbacks();

  expect(pristine).toEqual({
    ...createInitialState(),
    runtime: { status: "loading", progress: null, result: null },
  });
  expect(controller.getState()).toEqual(pristine);
  expect(writes).toHaveLength(0);
  expect(removals).toHaveLength(0);
  expectEmptyDestinationPresentation(elements);
  expect(document.activeElement).toBe(resetFocus);
  controller.destroy();
});

test("a stale rejection cannot mutate presentation or focus after Reset all", async () => {
  const storage = {
    setItem: vi.fn(),
    removeItem: vi.fn(),
  };
  const { controller, elements, running } = createPendingLevelOneController({
    storage,
  });

  confirmResetAll(elements);
  const pristine = structuredClone(controller.getState());
  const resetFocus = document.activeElement;
  storage.setItem.mockClear();
  running.reject(new Error("stale rejection after reset"));
  await settleCallbacks();

  expect(pristine).toEqual({
    ...createInitialState(),
    runtime: { status: "loading", progress: null, result: null },
  });
  expect(controller.getState()).toEqual(pristine);
  expect(storage.setItem).not.toHaveBeenCalled();
  expectEmptyDestinationPresentation(elements);
  expect(document.activeElement).toBe(resetFocus);
  controller.destroy();
});

test("asks for a learner answer before running an input lesson", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const runtime = {
    status: "ready",
    start: vi.fn(() => Promise.resolve()),
    run: vi.fn(() => new Promise(() => {})),
    check: vi.fn(() => ({ activeRequestId: REQUEST_ID })),
    destroy: vi.fn(),
  };
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentLevelId: getLevel("variables-input/typed-input").id,
      currentStage: "task",
      highestUnlockedLevelId: 2,
      completed: {
        1: { passingCode: "# saved prerequisite", projectRevision: null },
      },
      runtime: { status: "ready", progress: null, result: null },
    },
    storage: null,
    runtime,
  });
  controller.start();

  elements.runButton.click();

  expect(elements.dialogHost.querySelector("[role='dialog']")).not.toBeNull();
  expect(runtime.run).not.toHaveBeenCalled();

  elements.dialogHost.querySelector(".secondary-button").click();
  expect(runtime.run).not.toHaveBeenCalled();

  elements.runButton.click();
  const answers = [...elements.dialogHost.querySelectorAll("input")];
  expect(answers).toHaveLength(3);
  ["Ada", "21", "23.5"].forEach((value, index) => {
    answers[index].value = value;
  });
  elements.dialogHost.querySelector(".primary-button").click();

  expect(runtime.run).toHaveBeenCalledWith(
    expect.objectContaining({
      previewInputs: ["Ada", "21", "23.5"],
      validation: expect.objectContaining({
        id: getLevel("variables-input/typed-input").challenge.validationId,
      }),
    }),
  );
  controller.destroy();
});

test("resets only content-pane scroll positions when changing levels", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      highestUnlockedLevelId: 2,
      completed: {
        1: {
          passedAt: "2026-07-30T10:00:00.000Z",
          attemptsAtPass: 1,
          hintsUsed: 0,
          xpAwarded: 10,
          passingCode: 'print("Hello")',
          projectRevision: null,
        },
      },
      runtime: { status: "ready", progress: null, result: null },
    },
    storage: null,
    runtime: {
      status: "ready",
      start: vi.fn(() => Promise.resolve()),
      destroy: vi.fn(),
    },
  });
  controller.start();

  elements.main.scrollTop = 120;
  elements.workspace.scrollTop = 140;
  elements.trailNav.scrollTop = 160;
  elements.nextButton.click();

  expect(controller.getState().currentLevelId).toBe(2);
  expect(elements.main.scrollTop).toBe(0);
  expect(elements.workspace.scrollTop).toBe(0);
  expect(elements.trailNav.scrollTop).toBe(160);

  elements.main.scrollTop = 220;
  elements.workspace.scrollTop = 240;
  elements.trailNav.scrollTop = 260;
  elements.previousButton.click();

  expect(controller.getState().currentLevelId).toBe(1);
  expect(elements.main.scrollTop).toBe(0);
  expect(elements.workspace.scrollTop).toBe(0);
  expect(elements.trailNav.scrollTop).toBe(260);
  controller.destroy();
});
