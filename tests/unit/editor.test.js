/* @vitest-environment jsdom */

import { EditorState } from "@codemirror/state";
import { insertBracket } from "@codemirror/autocomplete";
import { expect, test, vi } from "vitest";
import { createEditor } from "../../src/editor/create-editor.js";
import { renderExpected, renderOutput } from "../../src/ui/console-view.js";
import { renderEditorControls } from "../../src/ui/editor-view.js";
import { renderFeedback } from "../../src/ui/feedback-view.js";

function createShellElements() {
  const editorHost = document.createElement("div");
  const runButton = document.createElement("button");
  const resetButton = document.createElement("button");
  const previousButton = document.createElement("button");
  const nextButton = document.createElement("button");
  const filesColumn = document.createElement("section");
  const expectedColumn = document.createElement("section");
  const outputColumn = document.createElement("section");
  const feedbackHost = document.createElement("section");
  document.body.append(
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    filesColumn,
    expectedColumn,
    outputColumn,
    feedbackHost,
  );
  return {
    editorHost,
    runButton,
    resetButton,
    previousButton,
    nextButton,
    filesColumn,
    expectedColumn,
    outputColumn,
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

test("Run turns into Stop while a program runs, and the other controls wait", () => {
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
  expect(elements.runButton.textContent).toBe("Run");
  expect(elements.resetButton.disabled).toBe(false);
  expect(elements.previousButton.disabled).toBe(false);
  expect(elements.nextButton.disabled).toBe(true);
  expect(selected).toEqual(["stop"]);
});

test("shows program output as text and marks only the lines that differ", () => {
  const elements = createShellElements();
  renderOutput(elements, {
    hasRun: true,
    stdout: "same\n<strong>wrong</strong>\n",
    expected: "same\nright\n",
  });
  const output = elements.outputColumn;
  expect(output.querySelector("strong")).toBeNull();
  expect(
    [...output.querySelectorAll(".is-different")].map((n) => n.textContent),
  ).toEqual(["<strong>wrong</strong>"]);
  renderOutput(elements, { hasRun: true, stdout: "" });
  expect(output.textContent).toContain("Your program printed nothing.");
  renderOutput(elements, {});
  expect(output.textContent).toContain("Select Run to see it here.");
});

test("shows starting files and the files a program should create as literal text", () => {
  const elements = createShellElements();
  const contents = '<img src=x onerror="alert(1)">\nsecond row\n';
  renderExpected(elements, {
    sample: {
      inputs: [],
      stdout: "done\n",
      seedFiles: { "sample.txt": contents },
      outputFiles: { "report.txt": "Total: 3\n" },
    },
  });
  expect(elements.filesColumn.hidden).toBe(false);
  expect(elements.filesColumn.textContent).toContain(contents);
  expect(elements.filesColumn.querySelector("img")).toBeNull();
  expect(elements.expectedColumn.textContent).toContain(
    "report.txt should contain",
  );
  renderExpected(elements, {
    sample: { inputs: [], stdout: "x", seedFiles: {}, outputFiles: {} },
  });
  expect(elements.filesColumn.hidden).toBe(true);
});

test("explains an error in plain words and shows the Python details once", () => {
  const elements = createShellElements();
  renderOutput(elements, {
    hasRun: true,
    stdout: "before\n",
    error: { type: "EOFError", message: "no input", traceback: "Line 2: oops" },
  });
  renderFeedback(elements.feedbackHost, {
    status: "failed",
    message: "Your program needs one more answer.",
    failureCode: "runtime_error",
  });
  expect(elements.outputColumn.textContent).toContain("before");
  expect(elements.outputColumn.textContent.match(/Line 2: oops/g)).toHaveLength(
    1,
  );
  expect(elements.feedbackHost.dataset.failureCode).toBe("runtime_error");
  expect(elements.feedbackHost.textContent).not.toContain("Line 2");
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
  expect(host.textContent).toContain("Your code has changed since this run.");
});
