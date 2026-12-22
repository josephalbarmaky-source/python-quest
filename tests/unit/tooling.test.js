/* @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { expect, test, vi } from "vitest";
import { createController } from "../../src/app/controller.js";
import { CSP_NONCE } from "../../src/app/security.js";
import { getLevel } from "../../src/curriculum/index.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { openDestructiveDialog } from "../../src/ui/dialog.js";
import { renderLesson } from "../../src/ui/lesson-view.js";
import { renderPage } from "../../src/ui/page-views.js";
import viteConfig, {
  PYODIDE_ASSETS,
  PYODIDE_VERSION,
} from "../../vite.config.js";

const expectedAssets = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

test("exposes pinned pyodide runtime constants", () => {
  expect(PYODIDE_VERSION).toBe("314.0.3");
  expect(CSP_NONCE).toBe("python-quest-codemirror");
  expect(PYODIDE_ASSETS).toEqual(expectedAssets);
});

test("emits the production manifest required by the build budget gate", () => {
  expect(viteConfig.build.manifest).toBe(true);
});

test("creates the locked semantic shell without inline assets", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector("#app");
  const elements = createAppShell(root);
  const indexDocument =
    document.implementation.createHTMLDocument("Python Quest");
  indexDocument.documentElement.innerHTML = readFileSync("index.html", "utf8");

  expect(root.querySelector("header")).not.toBeNull();
  expect(
    root.querySelector("nav[aria-label='Trailcraft sections']"),
  ).not.toBeNull();
  expect(root.querySelector("main#main-content")).not.toBeNull();
  expect(root.textContent).not.toContain(
    "Python Quest runs locally in your browser.",
  );
  expect(elements.editorHost.getAttribute("aria-label")).toBe(
    "Python code editor",
  );
  expect(elements.editorHost.contains(elements.runButton)).toBe(true);
  expect(elements.editorHost.contains(elements.resetButton)).toBe(true);
  expect(elements.editorPositionStatus.textContent).toBe("Ln 1, Col 1");
  expect(elements.editorPositionStatus.hasAttribute("role")).toBe(false);
  expect(elements.editorPositionStatus.hasAttribute("aria-live")).toBe(false);
  expect(elements.outputColumn.getAttribute("aria-label")).toBe(
    "Your program’s output",
  );
  expect(elements.feedbackHost.getAttribute("aria-live")).toBe("polite");
  expect(elements.settingsButton.textContent).toBe("Settings");
  expect(root.querySelector("a[href='#main-content']")).not.toBeNull();
  expect(indexDocument.querySelectorAll("style, [style]")).toHaveLength(0);
  expect(
    [...indexDocument.querySelectorAll("script")].every((script) => script.src),
  ).toBe(true);
});

test("a first visit starts on the lesson, and Python loads with it", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const controller = createController({
    elements,
    initialState: createInitialState(),
    storage: { getItem: () => null, setItem: vi.fn() },
  });
  controller.start();
  expect(elements.runtimeStatus.textContent).toBe(
    "Python starts with your first mission",
  );
  elements.pageHost.querySelector('[data-action="continue-learning"]').click();
  expect(controller.getState().onboardingComplete).toBe(true);
  expect(elements.levelShell.hidden).toBe(false);
  controller.destroy();
});

test("keeps teaching and assessment separate and renders authored copy as text", () => {
  const host = document.createElement("div");
  const level = structuredClone(getLevel(1));
  level.lesson.what = '<img src=x onerror="alert(1)">Teaching text';
  renderLesson(host, level, { stage: "learn" });
  expect(host.querySelector("img")).toBeNull();
  expect(host.textContent).toContain(level.lesson.what);
  expect(host.textContent).not.toContain(level.challenge.goal);
  renderLesson(host, level, { stage: "task", revealedHints: 2 });
  expect(host.textContent).toContain(level.challenge.goal);
  expect(host.textContent).not.toContain(level.lesson.example.code);
  expect(host.textContent).toContain("Hint 2 of 3");
  expect(host.textContent).not.toContain(level.challenge.hints[2]);
});
test("renders beginner teaching without internal validation identifiers", () => {
  const host = document.createElement("div");
  renderLesson(host, getLevel(1), { stage: "learn" });
  expect(host.textContent).toContain("variable");
  expect(host.textContent).not.toMatch(
    /stdout|stderr|AST|source validation|C_PRINT/,
  );
});
test("renders teaching points in a semantic definition list", () => {
  const host = document.createElement("div");
  renderLesson(host, getLevel(2), { stage: "learn" });
  expect(host.querySelector("dl.symbol-list")).not.toBeNull();
});

test("offers an accessible optional blue-green theme", () => {
  const host = document.createElement("div");
  const onChange = vi.fn();

  renderPage(host, "settings", createInitialState(), { onSettings: onChange });

  const choices = [...host.querySelectorAll('input[name="theme"]')];
  expect(choices.map(({ value }) => value)).toEqual([
    "dark",
    "light",
    "decoder",
  ]);
  const blueGreen = choices.find(({ value }) => value === "decoder");
  expect(blueGreen?.parentElement?.textContent).toContain("Blue-green");
  blueGreen.checked = true;
  blueGreen.dispatchEvent(new Event("change"));
  expect(onChange).toHaveBeenCalledWith({ theme: "decoder" });

  const tokens = readFileSync("src/styles/tokens.css", "utf8");
  expect(tokens).toContain('html[data-theme="decoder"] {');
});

test("hints stay hidden until asked for, and show one at a time", () => {
  const host = document.createElement("div");
  const onRevealHint = vi.fn();
  const { hints } = getLevel(1).challenge;
  renderLesson(host, getLevel(1), { stage: "task", onRevealHint });
  expect(host.querySelector(".hint-card")).toBeNull();
  host.querySelector("[data-action='show-hint']").click();
  expect(onRevealHint).toHaveBeenCalledTimes(1);

  renderLesson(host, getLevel(1), { stage: "task", revealedHints: 3 });
  const card = host.querySelector(".hint-card");
  expect(card.textContent).toContain(`Hint 3 of ${hints.length}`);
  card.querySelector("[aria-label='Previous hint']").click();
  expect(card.textContent).toContain(`Hint 2 of ${hints.length}`);
  card.querySelector("[aria-label='Next hint']").click();
  expect(card.querySelector("[aria-label='Next hint']").disabled).toBe(true);
  expect(host.querySelector("[data-action='show-hint']").hidden).toBe(true);
});

test("opens destructive dialogs with Cancel focused and restores focus on Escape", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const trigger = document.createElement("button");
  trigger.textContent = "Reset all progress";
  document.body.append(trigger);
  trigger.focus();
  let cancelled = false;

  const dialog = openDestructiveDialog(host, {
    trigger,
    onCancel: () => {
      cancelled = true;
    },
  });

  expect(dialog.cancelButton).toBe(document.activeElement);
  dialog.element.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
  );

  expect(cancelled).toBe(true);
  expect(host.children).toHaveLength(0);
  expect(document.activeElement).toBe(trigger);
  trigger.remove();
  host.remove();
});

test("keeps Playwright browser specifications out of the default Vitest scope", async () => {
  const { default: config } = await import("../../vite.config.js");
  expect(config.test.exclude).toContain("tests/browser/**");
});
