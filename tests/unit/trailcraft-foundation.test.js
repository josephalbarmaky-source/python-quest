/* @vitest-environment jsdom */

import { beforeEach, describe, expect, test, vi } from "vitest";
import { EditorView } from "@codemirror/view";

import { createController } from "../../src/app/controller.js";
import {
  createInitialState,
  reduce,
  ACTIONS,
} from "../../src/state/reducer.js";
import {
  selectMastery,
  selectPortfolio,
  selectProgress,
} from "../../src/state/selectors.js";
import { createAppShell } from "../../src/ui/app-shell.js";

const TIME = "2026-07-30T10:00:00.000Z";

function controllerHarness(initialState = createInitialState()) {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const runtime = {
    status: "ready",
    start: vi.fn(() => Promise.resolve()),
    run: vi.fn(),
    check: vi.fn(() => ({ activeRequestId: null })),
    destroy: vi.fn(),
  };
  const controller = createController({
    elements,
    initialState: {
      ...initialState,
      onboardingComplete: true,
      runtime: { status: "ready", progress: null, result: null },
    },
    storage: { setItem: vi.fn(), getItem: vi.fn(() => null) },
    runtime,
  });
  controller.start();
  return { controller, elements };
}

describe("Trailcraft Foundation shell", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  test("names the platform and exposes local-first learner surfaces", () => {
    document.body.innerHTML = '<div id="app"></div>';
    const elements = createAppShell(document.querySelector("#app"));

    expect(elements.header.querySelector("h1").textContent).toBe("Trailcraft");
    expect(elements.platformNav.getAttribute("aria-label")).toBe(
      "Trailcraft sections",
    );
    expect(
      [...elements.platformNav.querySelectorAll("button")].map(
        ({ textContent }) => textContent,
      ),
    ).toEqual(["Learn", "Study Shelf", "Notes", "Mastery", "Portfolio"]);
  });

  test("stores a bounded note for the current level", () => {
    const initial = createInitialState();
    const saved = reduce(initial, {
      type: ACTIONS.NOTE_CHANGED,
      levelId: 1,
      text: "Remember that print() shows a value.",
      updatedAt: TIME,
    });
    const unchanged = reduce(saved, {
      type: ACTIONS.NOTE_CHANGED,
      levelId: 1,
      text: "x".repeat(5001),
      updatedAt: TIME,
    });

    expect(saved.notes[1]).toEqual({
      text: "Remember that print() shows a value.",
      updatedAt: TIME,
    });
    expect(unchanged).toBe(saved);
  });

  test("shows Trail Tokens while preserving the lifetime xp contract", () => {
    const state = { ...createInitialState(), xp: 70 };
    expect(selectProgress(state)).toMatchObject({
      total: 100,
      trailTokens: 70,
      xp: 70,
    });
  });

  test("applies the selected theme to the app root and document root", () => {
    const initialState = {
      ...createInitialState(),
      settings: { ...createInitialState().settings, theme: "light" },
    };
    const { controller, elements } = controllerHarness(initialState);

    expect(elements.root.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    controller.destroy();
  });

  test("applies the optional blue-green theme to both roots", () => {
    const initialState = {
      ...createInitialState(),
      settings: { ...createInitialState().settings, theme: "decoder" },
    };
    const { controller, elements } = controllerHarness(initialState);

    expect(elements.root.getAttribute("data-theme")).toBe("decoder");
    expect(document.documentElement.getAttribute("data-theme")).toBe("decoder");

    controller.destroy();
  });

  test("updates the visible cursor position from the mounted editor selection", () => {
    const initialState = {
      ...createInitialState(),
      drafts: {
        1: {
          code: "first\nsecond",
          updatedAt: TIME,
          baseSnapshot: null,
        },
      },
    };
    const { controller, elements } = controllerHarness(initialState);
    const editorElement = elements.editorMount.querySelector(".cm-editor");
    const editorView = EditorView.findFromDOM(editorElement);
    const secondLine = editorView.state.doc.line(2);

    editorView.dispatch({ selection: { anchor: secondLine.from + 2 } });

    expect(elements.editorPositionStatus.textContent).toBe("Ln 2, Col 3");
    expect(elements.editorPositionStatus.getAttribute("aria-label")).toBe(
      "Cursor position: line 2, column 3",
    );

    controller.destroy();
  });

  test("derives mastery and Portfolio from local progress records", () => {
    const project = {
      passedAt: TIME,
      attemptsAtPass: 3,
      hintsUsed: 1,
      xpAwarded: 10,
      passingCode: 'print("project")',
      projectRevision: 2,
    };
    const state = {
      ...createInitialState(),
      completed: { 85: project },
      attempts: { 1: 2, 85: 3 },
      revealedHints: { 1: 1, 85: 1 },
      projectSnapshots: {
        85: {
          code: project.passingCode,
          revision: 2,
          savedAt: TIME,
        },
      },
    };

    expect(selectMastery(state)).toMatchObject({
      completed: 1,
      attempted: 2,
      hintsUsed: 2,
    });
    expect(selectPortfolio(state)).toEqual([
      expect.objectContaining({
        levelId: 85,
        title: "Project: Parse Quantities",
        code: 'print("project")',
      }),
    ]);
  });

  test("opens the Unit 4 Study Shelf pilot and saves current-level Notes", () => {
    const { controller, elements } = controllerHarness();

    elements.studyShelfButton.click();
    expect(elements.dialogHost.textContent).toContain("Study Shelf");
    expect(elements.dialogHost.textContent).toContain("Repetition");
    expect(elements.dialogHost.textContent).toContain("range(start, stop)");
    elements.dialogHost.querySelector(".dialog-actions button").click();

    elements.notesButton.click();
    const textarea = elements.dialogHost.querySelector("textarea");
    textarea.value = "A local Level 1 note.";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    elements.dialogHost
      .querySelector(".dialog-actions .primary-button")
      .click();

    expect(controller.getState().notes[1].text).toBe("A local Level 1 note.");
    controller.destroy();
  });
});
