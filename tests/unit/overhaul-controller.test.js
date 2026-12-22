/* @vitest-environment jsdom */
import { test, expect, vi } from "vitest";
import { createAppShell } from "../../src/ui/app-shell.js";
import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { EditorView } from "@codemirror/view";
import { bootstrap } from "../../src/app/bootstrap.js";
function harness() {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const controller = createController({
    elements,
    initialState: { ...createInitialState(), onboardingComplete: true },
    storage: { getItem: () => null, setItem: vi.fn() },
  });
  controller.start();
  return { elements, controller };
}
test("page changes retain mounted editor and the draft", () => {
  const { elements, controller } = harness();
  elements.stageNav.querySelector('[data-stage="task"]').click();
  const view = EditorView.findFromDOM(
    elements.editorMount.querySelector(".cm-editor"),
  );
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: "# my draft" },
  });
  elements.notesButton.click();
  expect(controller.getState().currentPage).toBe("notes");
  expect(elements.pageHost.textContent).toContain("Notes");
  elements.learnButton.click();
  expect(
    EditorView.findFromDOM(elements.editorMount.querySelector(".cm-editor")),
  ).toBe(view);
  expect(view.state.doc.toString()).toBe("# my draft");
  controller.destroy();
});
test("stage switches save separate drafts and show the correct instructions", () => {
  const { elements, controller } = harness();
  const view = EditorView.findFromDOM(
    elements.editorMount.querySelector(".cm-editor"),
  );
  elements.stageNav.querySelector('[data-stage="practice"]').click();
  expect(controller.getState().currentStage).toBe("practice");
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: "# practice draft" },
  });
  elements.stageNav.querySelector('[data-stage="task"]').click();
  expect(view.state.doc.toString()).not.toBe("# practice draft");
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: "# task draft" },
  });
  elements.stageNav.querySelector('[data-stage="practice"]').click();
  expect(view.state.doc.toString()).toBe("# practice draft");
  expect(elements.lessonHost.textContent).toContain("What to do");
  controller.destroy();
});

test("reports a load-time persistence failure before any edit", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      persistence: { status: "backup-failed" },
    },
    storage: { getItem: () => null, setItem: vi.fn() },
  });
  controller.start();
  expect(elements.storageStatus.hidden).toBe(false);
  expect(elements.storageStatus.textContent).toContain("cannot be saved");
  controller.destroy();
});
test("navigation drawer closes with Escape and restores the menu button", () => {
  const { elements, controller } = harness();
  elements.menuButton.click();
  expect(elements.main.inert).toBe(true);
  expect(elements.menuButton.getAttribute("aria-expanded")).toBe("true");
  elements.root.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
  );
  expect(elements.main.inert).toBe(false);
  expect(document.activeElement).toBe(elements.menuButton);
  controller.destroy();
});

test("legacy archive links open their requested record, including navigation within the archive", () => {
  document.body.innerHTML = '<div id="app"></div>';
  window.history.replaceState(null, "", "#level=1");
  const app = bootstrap({
    root: document.querySelector("#app"),
    storage: {
      getItem: () =>
        JSON.stringify({
          schemaVersion: 3,
          onboardingComplete: true,
          notes: { 1: { text: "first note" }, 2: { text: "second note" } },
        }),
      setItem: vi.fn(),
    },
    window,
  });
  expect(document.querySelector(".archive-record").textContent).toContain(
    "first note",
  );
  window.history.replaceState(null, "", "#/archive/2");
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  const record = document.querySelector(".archive-record").textContent;
  expect(record).toContain("second note");
  expect(record).not.toContain("first note");
  app.destroy();
});
