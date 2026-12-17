/* @vitest-environment jsdom */

import { expect, test } from "vitest";

import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";

function createRuntimeController(stage = "learn") {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentStage: stage,
    },
    storage: null,
  });
  controller.start();
  return { controller, elements };
}

test.each(["learn", "practice", "task"])(
  "keeps interrupted-run copy and run actions disabled through reload in %s",
  (stage) => {
    const { controller, elements } = createRuntimeController(stage);

    controller.handleRuntimeState({ status: "running" });
    controller.handleRuntimeState({ status: "stopping" });
    controller.handleRuntimeState({ status: "restarting" });
    expect(elements.runtimeStatus.textContent).toBe(
      "That run was stopped. Rebuilding the Python workspace...",
    );

    controller.handleRuntimeState({ status: "loading" });
    expect(elements.runtimeStatus.textContent).toBe(
      "That run was stopped. Rebuilding the Python workspace...",
    );
    expect(elements.runButton.disabled).toBe(true);

    controller.dispatch({
      type: "RUNTIME_STATUS_CHANGED",
      status: "loading",
      result: {
        status: "unavailable",
        message: "Python execution was stopped",
        visible: {},
      },
    });
    const runAgain = [...elements.feedbackHost.querySelectorAll("button")].find(
      (button) => button.textContent === "Run again",
    );
    expect(runAgain?.disabled).toBe(true);

    controller.handleRuntimeState({ status: "ready" });
    expect(elements.runtimeStatus.textContent).toBe("Python ready");
    controller.destroy();
  },
);

test("shows a bounded technical diagnostic disclosure while the runtime is degraded", () => {
  const { controller, elements } = createRuntimeController();

  controller.handleRuntimeState({
    status: "failed",
    error: { message: "pyodide.asm.wasm could not be loaded" },
  });

  expect(elements.runtimeStatus.textContent).toBe(
    "Python engine is unavailable. Retry Python.",
  );
  expect(elements.runtimeDiagnostic.hidden).toBe(false);
  expect(elements.runtimeDiagnostic.textContent).toContain(
    "Technical diagnostic",
  );
  expect(elements.runtimeDiagnostic.textContent).toContain("Browser:");
  expect(elements.runtimeDiagnostic.textContent).toContain(
    "WebAssembly: available",
  );
  expect(elements.runtimeDiagnostic.textContent).toContain("Worker: missing");
  expect(elements.runtimeDiagnostic.textContent).toContain(
    "pyodide.asm.wasm could not be loaded",
  );

  controller.handleRuntimeState({ status: "ready" });
  expect(elements.runtimeDiagnostic.hidden).toBe(true);
  controller.destroy();
});

test("Tab focus mode exits to Retry when Python is unavailable", async () => {
  const { controller, elements } = createRuntimeController();
  controller.handleRuntimeState({
    status: "failed",
    error: { message: "runtime unavailable" },
  });
  const editor = elements.editorHost.querySelector(".cm-content");
  const retry = elements.controlsHost.querySelector(
    "[data-action='retry-runtime']",
  );

  editor.focus();
  editor.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "m",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    }),
  );
  const tab = new KeyboardEvent("keydown", {
    key: "Tab",
    bubbles: true,
    cancelable: true,
  });
  Object.defineProperty(tab, "keyCode", { value: 9 });
  editor.dispatchEvent(tab);
  await new Promise((resolve) => setTimeout(resolve, 0));

  expect(tab.defaultPrevented).toBe(true);
  expect(retry.hidden).toBe(false);
  expect(document.activeElement).toBe(retry);
  controller.destroy();
});

test("Tab focus mode leaves native Tab available when recovery controls are disabled", async () => {
  const { controller, elements } = createRuntimeController();
  controller.handleRuntimeState({ status: "loading" });
  const editor = elements.editorHost.querySelector(".cm-content");

  editor.focus();
  editor.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "m",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    }),
  );
  const tab = new KeyboardEvent("keydown", {
    key: "Tab",
    bubbles: true,
    cancelable: true,
  });
  Object.defineProperty(tab, "keyCode", { value: 9 });
  editor.dispatchEvent(tab);
  await new Promise((resolve) => setTimeout(resolve, 0));

  expect(elements.runButton.disabled).toBe(true);
  expect(tab.defaultPrevented).toBe(false);
  controller.destroy();
});
