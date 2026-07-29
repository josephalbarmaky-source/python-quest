/* @vitest-environment jsdom */

import { EditorState } from "@codemirror/state";
import { expect, test, vi } from "vitest";
import { createEditor } from "../../src/editor/create-editor.js";
import { renderConsole } from "../../src/ui/console-view.js";
import { renderEditorControls } from "../../src/ui/editor-view.js";
import { renderFeedback } from "../../src/ui/feedback-view.js";

function createShellElements() {
  const editorHost = document.createElement("div");
  const runButton = document.createElement("button");
  const resetButton = document.createElement("button");
  const previousButton = document.createElement("button");
  const nextButton = document.createElement("button");
  const hintsHost = document.createElement("section");
  const consoleHost = document.createElement("section");
  const stdout = document.createElement("pre");
  const stderr = document.createElement("pre");
  const inputTranscript = document.createElement("div");
  const feedbackHost = document.createElement("section");
  consoleHost.append(stdout, stderr, inputTranscript);
  document.body.append(
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    hintsHost,
    consoleHost,
    feedbackHost,
  );
  return {
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    hintsHost,
    consoleHost,
    stdout,
    stderr,
    inputTranscript,
    feedbackHost,
  };
}

test("creates a Python editor with code API, read-only state, debounced draft callback, and flush", () => {
  vi.useFakeTimers();
  const host = document.createElement("div");
  document.body.append(host);
  const changes = [];
  const drafts = [];
  const editor = createEditor(host, {
    code: "print('start')\n",
    onChange: (code) => changes.push(code),
    onDraftChange: (code) => drafts.push(code),
  });

  expect(editor.getCode()).toBe("print('start')\n");
  editor.setCode("print('next')\n");
  expect(editor.getCode()).toBe("print('next')\n");
  editor.view.dispatch({ changes: { from: 0, insert: "# " } });
  expect(changes).toEqual(["# print('next')\n"]);
  vi.advanceTimersByTime(399);
  expect(drafts).toEqual([]);
  editor.flush();
  expect(drafts).toEqual(["# print('next')\n"]);

  editor.setReadOnly(true);
  expect(editor.view.state.facet(EditorState.readOnly)).toBe(true);
  editor.setReadOnly(false);
  expect(editor.view.state.facet(EditorState.readOnly)).toBe(false);
  editor.destroy();
  expect(host.children).toHaveLength(0);
  host.remove();
  vi.useRealTimers();
});

test("binds keyboard actions for Run, four-space Tab, Shift+Tab, and Ctrl+M announcement", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const runs = [];
  const modes = [];
  const focusExits = [];
  const editor = createEditor(host, {
    code: "line\n",
    onRun: () => runs.push("run"),
    onTabFocusModeChange: (enabled) => modes.push(enabled),
    onTabFocusExit: () => {
      focusExits.push("forward");
      return true;
    },
  });
  editor.view.focus();

  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "Enter",
      ctrlKey: true,
      bubbles: true,
    }),
  );
  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
  );
  expect(editor.getCode()).toBe("    line\n");
  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true }),
  );
  expect(editor.getCode()).toBe("line\n");
  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", { key: "m", ctrlKey: true, bubbles: true }),
  );
  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
  );
  await new Promise((resolve) => setTimeout(resolve, 0));

  expect(runs).toEqual(["run"]);
  expect(modes).toEqual([true]);
  expect(focusExits).toEqual(["forward"]);
  expect(editor.getCode()).toBe("line\n");
  editor.destroy();
  host.remove();
});

test("supplies the fixed CSP nonce to every generated CodeMirror style element", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const editor = createEditor(host, { code: "" });
  const styles = [...document.querySelectorAll("style")].filter((style) =>
    style.textContent.includes("cm-"),
  );

  expect(styles.length).toBeGreaterThan(0);
  expect(
    styles.every(
      (style) => style.getAttribute("nonce") === "python-quest-codemirror",
    ),
  ).toBe(true);
  editor.destroy();
  host.remove();
});

test("renders exact control states plus text-only console and structured feedback", () => {
  const elements = createShellElements();
  const selected = [];

  renderEditorControls(elements, {
    runtimeStatus: "running",
    canReset: true,
    canPrevious: true,
    canNext: false,
    revealedHints: 1,
    onStop: () => selected.push("stop"),
    onShowHint: () => selected.push("hint"),
  });
  elements.runButton.click();
  expect(elements.runButton.textContent).toBe("Stop");
  expect(elements.runButton.disabled).toBe(false);
  expect(elements.resetButton.disabled).toBe(true);
  expect(elements.previousButton.disabled).toBe(true);
  expect(elements.nextButton.disabled).toBe(true);

  renderEditorControls(elements, {
    runtimeStatus: "ready",
    canReset: true,
    canPrevious: true,
    canNext: false,
    revealedHints: 1,
    onShowHint: () => selected.push("hint"),
  });
  elements.hintsHost.querySelector("button").click();
  renderConsole(elements, {
    inputs: [{ prompt: "Name?", answer: "<Mira>" }],
    stdout: "<strong>safe</strong>",
    stderr: "warning",
    hiddenChecking: true,
  });
  renderFeedback(elements.feedbackHost, {
    status: "failed",
    message: "Try the variable in print().",
    expected: "north",
    actual: "south",
    failureCode: "visible_mismatch",
    hints: ["First hint", "Second hint", "Third hint"],
    revealedHints: 2,
    storageWarning: "Progress cannot be saved in this browser session",
  });

  expect(elements.runButton.textContent).toBe("Run");
  expect(elements.runButton.disabled).toBe(false);
  expect(elements.resetButton.disabled).toBe(false);
  expect(elements.previousButton.disabled).toBe(false);
  expect(elements.nextButton.disabled).toBe(true);
  expect(selected).toEqual(["stop", "hint"]);
  expect(elements.stdout.textContent).toBe("<strong>safe</strong>");
  expect(elements.stdout.querySelector("strong")).toBeNull();
  expect(elements.stderr.textContent).toBe("warning");
  expect(elements.inputTranscript.textContent).toContain("Prompt");
  expect(elements.inputTranscript.textContent).toContain("Answer");
  expect(elements.consoleHost.textContent).toContain(
    "Example passed. Checking another input...",
  );
  expect(elements.feedbackHost.textContent).toContain("Expected: north");
  expect(elements.feedbackHost.textContent).toContain("Actual: south");
  expect(
    elements.feedbackHost.querySelector(".failure-feedback")?.dataset
      .failureCode,
  ).toBe("visible_mismatch");
  expect(elements.feedbackHost.textContent).toContain("First hint");
  expect(elements.feedbackHost.textContent).toContain("Second hint");
  expect(elements.feedbackHost.textContent).not.toContain("Third hint");
  expect(elements.feedbackHost.textContent).toContain(
    "Progress cannot be saved",
  );
});
