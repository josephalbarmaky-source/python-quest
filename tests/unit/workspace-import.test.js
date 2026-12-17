/* @vitest-environment jsdom */
import { afterEach, expect, test, vi } from "vitest";
import { createDefaultState } from "../../src/persistence/defaults.js";
import {
  loadProgress,
  PROGRESS_STORAGE_KEY,
  serializeProgress,
} from "../../src/persistence/progress-store.js";
import { renderPage } from "../../src/ui/page-views.js";
import { createInitialState } from "../../src/state/reducer.js";

const values = new Map();
const localStorage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
  clear: () => values.clear(),
};
const sample = () => {
  const state = createDefaultState();
  state.onboardingComplete = true;
  state.drafts[1] = {
    code: "print(35)",
    updatedAt: "2026-12-17T11:10:00.000Z",
    baseSnapshot: null,
  };
  return JSON.stringify(serializeProgress(state));
};
const yes = () => true;
afterEach(() => {
  localStorage.clear();
});
test("Settings includes a file picker for course exports", () => {
  const host = document.createElement("div");
  renderPage(host, "settings", createInitialState(), { onImport: vi.fn() });
  expect(host.textContent).toContain("Import saved work");
  expect(host.querySelector("input[type=file]").accept).toContain(".json");
});
test("verified v3 exports restore into a fresh profile after confirmation", async () => {
  const { restoreCourse } =
    await import("../../src/persistence/restore-course.js");
  const input = sample();
  expect(restoreCourse(localStorage, input, () => false)).toBe(false);
  expect(localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
  expect(restoreCourse(localStorage, input, yes)).toBe(true);
  expect(
    JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)).drafts[
      "variables-input/profit"
    ].code,
  ).toBe("print(35)");
  expect(loadProgress(localStorage).drafts[1].code).toBe("print(35)");
});
test("decline an import when course work, notes or an unreadable record already exist", async () => {
  const { restoreCourse } =
    await import("../../src/persistence/restore-course.js");
  for (const record of [
    sample(),
    "{bad",
    JSON.stringify({
      ...JSON.parse(sample()),
      drafts: {},
      onboardingComplete: false,
      notes: { something: "hello" },
    }),
  ]) {
    localStorage.setItem(PROGRESS_STORAGE_KEY, record);
    expect(() => restoreCourse(localStorage, sample(), yes)).toThrow();
    expect(localStorage.getItem(PROGRESS_STORAGE_KEY)).toBe(record);
  }
});
test("reject damaged, unsupported or unrelated backups without a write", async () => {
  const { restoreCourse } =
    await import("../../src/persistence/restore-course.js");
  const record = JSON.parse(sample());
  for (const data of [
    "{}",
    "invalid",
    JSON.stringify({ ...record, schemaVersion: 0 }),
    JSON.stringify({ ...record, drafts: { unknown: { code: "test" } } }),
  ]) {
    expect(() => restoreCourse(localStorage, data, yes)).toThrow();
    expect(localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
  }
});
