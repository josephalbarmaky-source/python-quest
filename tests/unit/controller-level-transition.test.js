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
  expect(elements.outputColumn.textContent).not.toContain("stale stdout");
  expect(["idle", "running"]).toContain(elements.feedbackHost.dataset.status);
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
    "Your code has changed since this run.",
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

test("an input lesson runs with the sample answers, or with the ones typed beside it", () => {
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

  const level = getLevel("variables-input/typed-input");
  const { sample, validationId } = level.challenge;
  expect(elements.programInput.value).toBe(sample.inputs.join("\n"));
  elements.programInput.value = "Ada\n21\n23.5";
  elements.programInput.dispatchEvent(new Event("input", { bubbles: true }));
  elements.runButton.click();
  expect(runtime.run).toHaveBeenCalledWith(
    expect.objectContaining({
      previewInputs: ["Ada", "21", "23.5"],
      validation: expect.objectContaining({ id: validationId }),
    }),
  );
  controller.destroy();
});

test("a new mission always starts at the top of its instructions", () => {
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

  elements.lessonHost.scrollTop = 120;
  elements.nextButton.click();
  expect(controller.getState().currentLevelId).toBe(2);
  expect(elements.lessonHost.scrollTop).toBe(0);
  controller.destroy();
});
