// @vitest-environment jsdom
import { afterEach, describe, expect, test, vi } from "vitest";
import { getLevel, levels } from "../../src/curriculum/index.js";
import { spacedKey, wordKeys } from "../../src/editor/code-keys.js";
import { createEditor } from "../../src/editor/create-editor.js";
import { createKeyBar } from "../../src/ui/key-bar.js";

const labels = (level, stage) =>
  wordKeys(level, stage).map(({ label }) => label);

test("offers the words the mission already shows", () => {
  expect(labels(getLevel(1), "task")).toEqual([
    "print()",
    "98456",
    "revenue",
    "45000",
    "costs",
    "profit",
  ]);
  for (const level of levels)
    for (const stage of ["practice", "task"]) {
      const words = labels(level, stage);
      expect(words[0]).toBe("print()");
      expect(words.length).toBeLessThanOrEqual(14);
      expect(new Set(words).size).toBe(words.length);
    }
});

describe("tap keys", () => {
  let editor;
  afterEach(() => editor.destroy());
  function open(code = "") {
    document.body.innerHTML = "<div id=code></div><div id=keys></div>";
    editor = createEditor(document.querySelector("#code"), { code });
    editor.moveToEnd();
    return (...keys) => {
      for (const key of keys) editor.insert(key);
      return editor.getCode();
    };
  }

  test.each([
    [["costs", "=", "45000"], "costs = 45000"],
    [["print()", "a", "-", "b"], "print(a - b)"],
    [["print()", '""', "Total:", "-"], 'print("Total:-")'],
    [["if ", "a", "=", "=", "b", ":"], "if a == b:"],
    [["a", "!", "=", "b"], "a != b"],
    [["a", "+", "=", "1"], "a += 1"],
    [["a", "*", "*", "2"], "a ** 2"],
    [["a", "=", "-", "5"], "a = -5"],
    [["print()", "-", "5"], "print(-5)"],
    [["[]", "1", ",", "2"], "[1, 2]"],
  ])("%j writes %s", (keys, code) => {
    expect(open()(...keys)).toBe(code);
  });

  test("a pair goes around the selected text", () => {
    open("name");
    editor.view.dispatch({ selection: { anchor: 0, head: 4 } });
    editor.insert("print()");
    expect(editor.getCode()).toBe("print(name)");
  });

  test("nothing is typed into the read-only example", () => {
    const type = open("x = 1");
    editor.setReadOnly(true);
    expect(type("print()")).toBe("x = 1");
  });

  test("curly quotes and long dashes from a phone become plain", () => {
    open();
    const type = (text) => {
      const { from, to } = editor.view.state.selection.main;
      const handled = editor.view.state
        .facet(editor.view.constructor.inputHandler)
        .some((handler) => handler(editor.view, from, to, text, () => null));
      if (!handled) editor.insert(text);
    };
    type("“");
    type("hi");
    type("”");
    expect(editor.getCode()).toBe('"hi"');
    type("—");
    expect(editor.getCode()).toBe('"hi"--');
  });

  test("the key bar keeps the keyboard open and can undo", () => {
    open();
    const host = document.querySelector("#keys");
    const onUndo = vi.fn();
    const bar = createKeyBar(host, {
      onInsert: (text) => editor.insert(text),
      onUndo,
    });
    bar.setWords(wordKeys(getLevel(1), "task"));
    const press = new MouseEvent("mousedown", {
      bubbles: true,
      cancelable: true,
    });
    const key = host.querySelector("[aria-label='Insert revenue']");
    key.dispatchEvent(press);
    expect(press.defaultPrevented).toBe(true);
    key.click();
    expect(editor.getCode()).toBe("revenue");
    host.querySelector("[aria-label='Undo']").click();
    expect(onUndo).toHaveBeenCalled();
  });
});

test("an apostrophe in a note does not stop spacing on the next line", () => {
  expect(spacedKey("total", "=")).toEqual({ insert: " = ", remove: 0 });
});
