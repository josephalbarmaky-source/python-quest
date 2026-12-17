/* @vitest-environment jsdom */

import { EditorState } from "@codemirror/state";
import { insertBracket } from "@codemirror/autocomplete";
import { expect, test, vi } from "vitest";
import { createEditor } from "../../src/editor/create-editor.js";
import { openInputDialog } from "../../src/ui/dialog.js";
import { renderConsole } from "../../src/ui/console-view.js";
import { renderEditorControls } from "../../src/ui/editor-view.js";
import { renderFeedback } from "../../src/ui/feedback-view.js";

function createShellElements() {
  const editorHost = document.createElement("div");
  const runButton = document.createElement("button");
  const resetButton = document.createElement("button");
  const previousButton = document.createElement("button");
  const nextButton = document.createElement("button");
  const consoleHost = document.createElement("section");
  const stdout = document.createElement("pre");
  const stderr = document.createElement("pre");
  const stderrLabel = document.createElement("p");
  const inputTranscript = document.createElement("div");
  const feedbackHost = document.createElement("section");
  consoleHost.append(stdout, stderrLabel, stderr, inputTranscript);
  document.body.append(
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    consoleHost,
    feedbackHost,
  );
  return {
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    consoleHost,
    stdout,
    stderr,
    stderrLabel,
    inputTranscript,
    feedbackHost,
  };
}

function pressKey(editor, key, options = {}) {
  editor.view.contentDOM.dispatchEvent(
    new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      ...options,
    }),
  );
}

function typeBracket(editor, text) {
  const transaction = insertBracket(editor.view.state, text);
  if (transaction) {
    editor.view.dispatch(transaction);
    return;
  }
  editor.view.dispatch(editor.view.state.replaceSelection(text));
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

test("reports the primary cursor position on creation and editor updates", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const onPositionChange = vi.fn();
  const editor = createEditor(host, {
    code: "first\nsecond",
    onPositionChange,
  });

  expect(onPositionChange).toHaveBeenCalledTimes(1);
  expect(onPositionChange).toHaveBeenLastCalledWith({ line: 1, column: 1 });

  const secondLine = editor.view.state.doc.line(2);
  const head = secondLine.from + 2;
  editor.view.dispatch({ selection: { anchor: head } });

  expect(onPositionChange).toHaveBeenLastCalledWith({
    line: secondLine.number,
    column: head - secondLine.from + 1,
  });

  const callCount = onPositionChange.mock.calls.length;
  editor.view.dispatch({ changes: { from: 0, insert: "#" } });
  expect(onPositionChange).toHaveBeenCalledTimes(callCount + 1);

  editor.destroy();
  host.remove();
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

test("indents Python blocks by exactly four spaces and preserves nested dedent controls", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const editor = createEditor(host, { code: "if age >= 18:" });
  editor.view.focus();
  editor.view.dispatch({
    selection: { anchor: editor.view.state.doc.length },
  });

  pressKey(editor, "Enter");
  expect(editor.getCode()).toBe("if age >= 18:\n    ");

  editor.setCode("if ready:\n    if age >= 18:");
  editor.view.dispatch({
    selection: { anchor: editor.view.state.doc.length },
  });
  pressKey(editor, "Enter");
  expect(editor.getCode()).toBe("if ready:\n    if age >= 18:\n        ");

  pressKey(editor, "Tab", { shiftKey: true });
  expect(editor.getCode()).toBe("if ready:\n    if age >= 18:\n    ");

  editor.destroy();
  host.remove();
});

test.each([
  ["(", "()"],
  ["{", "{}"],
  ['"', '""'],
  ["'", "''"],
])("pairs %s and keeps the caret inside", (typed, expected) => {
  const host = document.createElement("div");
  document.body.append(host);
  const editor = createEditor(host, { code: "" });
  editor.view.focus();

  typeBracket(editor, typed);

  expect(editor.getCode()).toBe(expected);
  expect(editor.view.state.selection.main.head).toBe(1);
  editor.destroy();
  host.remove();
});

test.each([
  ["(", ")", "()"],
  ["{", "}", "{}"],
  ['"', '"', '""'],
  ["'", "'", "''"],
])(
  "typing through an existing %s closer moves the caret without duplicating it",
  (opening, closing, expected) => {
    const host = document.createElement("div");
    document.body.append(host);
    const editor = createEditor(host, { code: "" });
    editor.view.focus();

    typeBracket(editor, opening);
    typeBracket(editor, closing);

    expect(editor.getCode()).toBe(expected);
    expect(editor.view.state.selection.main.head).toBe(2);
    editor.destroy();
    host.remove();
  },
);

test("renders meaningful accessible input labels with supporting prompts in order", () => {
  const host = document.createElement("div");
  const trigger = document.createElement("button");
  document.body.append(trigger, host);
  trigger.focus();

  const dialog = openInputDialog(host, {
    count: 3,
    requests: [
      { label: "First name", prompt: "What is your first name? " },
      { label: "Age", prompt: "How old are you? " },
      { label: "Route", prompt: "Which route? " },
    ],
    trigger,
  });

  expect(dialog.fields.map((field) => field.labels[0].textContent)).toEqual([
    "First name",
    "Age",
    "Route",
  ]);
  expect(
    dialog.fields.map(
      (field) =>
        document.getElementById(field.getAttribute("aria-describedby"))
          ?.textContent,
    ),
  ).toEqual([
    "What is your first name? ",
    "How old are you? ",
    "Which route? ",
  ]);
  expect(document.activeElement).toBe(dialog.fields[0]);

  dialog.cancelButton.click();
  expect(document.activeElement).toBe(trigger);
  host.remove();
  trigger.remove();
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
    onStop: () => selected.push("stop"),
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
  });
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
  expect(selected).toEqual(["stop"]);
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
  expect(elements.feedbackHost.textContent).not.toContain("First hint");
  expect(elements.feedbackHost.textContent).not.toContain("Second hint");
  expect(elements.feedbackHost.textContent).not.toContain("Third hint");
  expect(elements.feedbackHost.textContent).toContain("Show hint");
  expect(elements.feedbackHost.textContent).toContain(
    "Progress cannot be saved",
  );
});

test("hides the empty input transcript and shows recorded answers", () => {
  const elements = createShellElements();

  renderConsole(elements, { inputs: [] });
  expect(elements.inputTranscript.hidden).toBe(true);
  expect(elements.inputTranscript.textContent).toBe("");

  renderConsole(elements, {
    inputs: [{ prompt: "Name?", answer: "Mira" }],
  });
  expect(elements.inputTranscript.hidden).toBe(false);
  expect(elements.inputTranscript.textContent).toContain("Prompt: Name?");
  expect(elements.inputTranscript.textContent).toContain("Answer: Mira");

  renderConsole(elements, { inputs: [] });
  expect(elements.inputTranscript.hidden).toBe(true);
  expect(elements.inputTranscript.textContent).toBe("");
});

test("keeps runtime errors out of the console and reveals technical details once in feedback", () => {
  const elements = createShellElements();
  const error = {
    type: "EOFError",
    message: "The program asked for more input than this mission provides.",
    traceback: "Traceback details",
  };

  renderConsole(elements, { stderr: "Traceback details", error });
  renderFeedback(elements.feedbackHost, {
    status: "failed",
    message: "Your program needs one more answer.",
    technicalError: error,
  });

  expect(elements.consoleHost.querySelector(".console-error")).toBeNull();
  expect(elements.stderr.hidden).toBe(true);
  expect(elements.feedbackHost.textContent).toContain(
    "Your program needs one more answer.",
  );
  expect(elements.feedbackHost.textContent).toContain("Technical details");
  expect(elements.feedbackHost.textContent).toContain("Traceback details");
});

test("supports exactly sixteen input answers and rejects a seventeenth", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const received = [];
  const dialog = openInputDialog(host, {
    count: 16,
    onSubmit: (inputs) => received.push(inputs),
  });
  expect(dialog.fields).toHaveLength(16);
  dialog.fields.forEach((field, index) => {
    field.value = String(index + 1);
  });
  dialog.confirmButton.click();
  expect(received[0]).toHaveLength(16);
  expect(received[0][15]).toBe("16");
  expect(() => openInputDialog(host, { count: 17 })).toThrow(/16/);
  host.remove();
});
test("practice success offers the next stage without implying mission completion", () => {
  const host = document.createElement("div");
  renderFeedback(host, {
    status: "passed",
    message: "Practice complete.",
    canAdvance: false,
  });
  expect(host.textContent).toContain("Practice complete.");
  expect(host.textContent).not.toContain("Choose Next");
});
test("edited code labels a previous passing run as stale", () => {
  const host = document.createElement("div");
  renderFeedback(host, {
    status: "passed",
    codeChanged: true,
    canAdvance: false,
  });
  expect(host.textContent).toContain("Your code has changed; run it again");
  expect(host.textContent).toContain("All checks passed");
});
