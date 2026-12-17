import test from "node:test";
import assert from "node:assert/strict";
import { applyTab, autoIndent, INDENT } from "../../server/static/js/editor.js";

test("tab at the caret inserts indentation", () => {
  const result = applyTab("x = 1", 0, 0);
  assert.equal(result.value, `${INDENT}x = 1`);
  assert.equal(result.start, INDENT.length);
  assert.equal(result.end, INDENT.length);
});

test("tab indents every selected line", () => {
  const value = "a = 1\nb = 2";
  const result = applyTab(value, 0, value.length);
  assert.equal(result.value, `${INDENT}a = 1\n${INDENT}b = 2`);
});

test("shift-tab dedents selected lines", () => {
  const value = `${INDENT}a = 1\n${INDENT}b = 2`;
  const result = applyTab(value, 0, value.length, true);
  assert.equal(result.value, "a = 1\nb = 2");
});

test("dedent tolerates partial indentation", () => {
  const result = applyTab("  a = 1", 0, 0, true);
  assert.equal(result.value, "a = 1");
});

test("autoIndent keeps leading whitespace", () => {
  assert.equal(autoIndent("    x = 1", 9), "    ");
});

test("autoIndent adds a level after a colon", () => {
  assert.equal(autoIndent("if x:", 5), `${INDENT}`);
  assert.equal(autoIndent("    if x:", 9), `${INDENT}${INDENT}`);
});

test("autoIndent adds a level after an opening bracket", () => {
  assert.equal(autoIndent("items = [", 9), INDENT);
});
