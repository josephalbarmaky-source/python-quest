/* @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { expect, test, vi } from "vitest";
import { createController } from "../../src/app/controller.js";
import { CSP_NONCE } from "../../src/app/security.js";
import { getLevel, levels } from "../../src/curriculum/index.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { renderCelebration } from "../../src/ui/celebration.js";
import {
  openDestructiveDialog,
  openSettingsDialog,
} from "../../src/ui/dialog.js";
import { renderLesson } from "../../src/ui/lesson-view.js";
import { renderTrailMap } from "../../src/ui/trail-map.js";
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

test("creates the locked semantic shell without a static footer or inline assets", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector("#app");
  const elements = createAppShell(root);
  const indexDocument =
    document.implementation.createHTMLDocument("Python Quest");
  indexDocument.documentElement.innerHTML = readFileSync("index.html", "utf8");

  expect(root.querySelector("header")).not.toBeNull();
  expect(root.querySelector("nav[aria-label='Quest trail']")).not.toBeNull();
  expect(root.querySelector("main#main-content")).not.toBeNull();
  expect(root.querySelector("footer")).toBeNull();
  expect(root.textContent).not.toContain(
    "Python Quest runs locally in your browser.",
  );
  expect(elements.onboardingHost).not.toBeNull();
  expect(elements.editorHost.getAttribute("role")).toBe("region");
  expect(elements.editorHeader.textContent).toContain("Your code");
  expect(elements.editorHeader).toContain(elements.runButton);
  expect(elements.editorHeader).toContain(elements.resetButton);
  expect(elements.editorMount.nextElementSibling).toBe(
    elements.editorPositionStatus,
  );
  expect(elements.editorPositionStatus.textContent).toBe("Ln 1, Col 1");
  expect(elements.editorPositionStatus.getAttribute("aria-label")).toBe(
    "Cursor position: line 1, column 1",
  );
  expect(elements.editorPositionStatus.hasAttribute("role")).toBe(false);
  expect(elements.editorPositionStatus.hasAttribute("aria-live")).toBe(false);
  expect(elements.workspace).toContain(elements.feedbackHost);
  expect([...elements.workspace.children]).not.toContain(elements.controlsHost);
  expect(elements.consoleHost.getAttribute("role")).toBe("region");
  expect(elements.consoleHost.textContent).toContain("Your program’s output");
  expect(elements.consoleHost.textContent).toContain(
    "Errors and helpful hints",
  );
  expect(elements.stdout.getAttribute("aria-label")).toBe(
    "Your program’s output",
  );
  expect(elements.stderr.getAttribute("aria-label")).toBe(
    "Errors and helpful hints",
  );
  expect(elements.feedbackHost.getAttribute("aria-live")).toBe("polite");
  expect(elements.settingsButton.textContent).toBe("Settings");
  expect(root.querySelectorAll("h1")).toHaveLength(1);
  expect(root.querySelector("a[href='#main-content']")).not.toBeNull();
  expect(indexDocument.querySelectorAll("style, [style]")).toHaveLength(0);
  expect(
    [...indexDocument.querySelectorAll("script")].every((script) => script.src),
  ).toBe(true);
  expect(readFileSync("src/styles/layout.css", "utf8")).toContain(
    "grid-template-rows: auto minmax(0, 1fr);",
  );
  const editorStyles = readFileSync("src/styles/editor.css", "utf8");
  expect(editorStyles).toContain(".editor-position-status {");
  expect(editorStyles).toContain("font-family: var(--font-code);");
});

test("renders the exact onboarding and transitions through the permanent controller", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const writes = [];
  const controller = createController({
    elements,
    initialState: createInitialState(),
    storage: { setItem: (...args) => writes.push(args) },
  });

  controller.start();

  expect(elements.onboardingHost.textContent).toContain(
    "Learn Python by writing it. One hundred focused missions lead from your first print to a complete local data automation. Your code, notes, and progress stay in this browser.",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Read one tiny lesson.",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Change the starter code and press Run.",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Pass the checks to unlock the next mission.",
  );
  expect(elements.startButton.textContent).toBe("Start level 1");
  expect(elements.runtimeStatus.textContent).toBe(
    "Python engine starts when your quest begins.",
  );

  elements.startButton.click();

  expect(controller.getState().onboardingComplete).toBe(true);
  expect(elements.onboardingHost.hidden).toBe(true);
  expect(elements.levelShell.hidden).toBe(false);
  expect(writes).toHaveLength(1);
  controller.destroy();
});

test("renders lesson anatomy in locked order with text-only curriculum content", () => {
  const host = document.createElement("div");
  const level = structuredClone(getLevel(5));
  level.lesson.what = '<img src=x onerror="alert(1)">Teaching text';

  renderLesson(host, level, { revealedHints: 2 });

  expect(
    [...host.querySelectorAll(".lesson-section > h3")].map(
      (heading) => heading.textContent,
    ),
  ).toEqual([
    "Mission",
    "Here's the idea",
    "Tiny example",
    "Try it",
    "Reward",
    "Hints",
  ]);
  expect(host.querySelector("details > summary")?.textContent).toBe(
    "More detail",
  );
  expect(host.querySelector("details > summary > h3")?.textContent).toBe(
    "More detail",
  );
  expect(host.querySelector("details")?.open).toBe(false);
  expect(host.querySelector("details")?.textContent).toContain("Why it helps");
  expect(host.querySelector("img")).toBeNull();
  expect(host.textContent).toContain(
    '<img src=x onerror="alert(1)">Teaching text',
  );
  expect(host.textContent).toContain("Lesson");
  expect(host.textContent).toContain("10 Trail Tokens");
  expect(host.textContent).toContain(level.challenge.hints[0]);
  expect(host.textContent).toContain(level.challenge.hints[1]);
  expect(host.textContent).not.toContain(level.challenge.hints[2]);
});

test("renders Level 1 teaching points in beginner-friendly language", () => {
  const host = document.createElement("div");

  renderLesson(host, getLevel(1));

  expect(host.textContent).toContain(
    "The instruction that tells Python to show a result.",
  );
  expect(host.textContent).toContain("Matching quotes");
  expect(host.textContent).toContain("result");
  expect(host.textContent).not.toMatch(
    /string literal|stdout|stderr|AST|source validation|argument|executable statements/i,
  );
});

test("renders an example's authored error output in the Tiny example region", () => {
  const host = document.createElement("div");

  renderLesson(host, getLevel(49));

  const example = [...host.querySelectorAll(".lesson-section")].find(
    (section) => section.querySelector("h3")?.textContent === "Tiny example",
  );
  expect(example?.textContent).toContain("Error output");
  expect(example?.textContent).toContain(
    'TypeError: can only concatenate str (not "int") to str',
  );
  expect(example?.querySelectorAll(".lesson-output")).toHaveLength(1);
});

test("renders teaching points as a scoped definition-list grid", () => {
  const host = document.createElement("div");

  renderLesson(host, getLevel(2));

  const points = host.querySelector(".lesson-details");
  expect(
    points?.querySelector("dl")?.classList.contains("teaching-points-list"),
  ).toBe(true);

  const styles = readFileSync("src/styles/components.css", "utf8");
  expect(styles).toContain(".teaching-points-list {");
  expect(styles).toContain(
    "grid-template-columns: max-content minmax(0, 1fr);",
  );
  expect(styles).toContain(".teaching-points-list dt,");
  expect(styles).toContain(".teaching-points-list dd {");
});

test("offers an accessible optional blue-green theme", () => {
  const host = document.createElement("div");
  const onChange = vi.fn();

  openSettingsDialog(host, {
    settings: { theme: "dark", motion: "system", fontScale: "normal" },
    onChange,
  });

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
  expect(tokens).toContain("--page-background: #020617;");
  expect(tokens).toContain("--accent: #10b981;");
});

test("renders no authored hints initially and invokes the lesson hint callback once", () => {
  const host = document.createElement("div");
  const onRevealHint = vi.fn();

  renderLesson(host, getLevel(1), { onRevealHint });

  const hints = [...host.querySelectorAll(".lesson-section")].find(
    (section) => section.querySelector("h3")?.textContent === "Hints",
  );
  expect(hints.querySelectorAll("li")).toHaveLength(0);
  expect(hints.querySelector("button")?.textContent).toBe("Reveal a hint");
  hints.querySelector("button")?.click();
  expect(onRevealHint).toHaveBeenCalledTimes(1);
});

test("renders exactly the revealed hints and disables the exhausted control", () => {
  const host = document.createElement("div");
  const level = getLevel(1);

  for (const revealedHints of [1, 2, 3]) {
    renderLesson(host, level, { revealedHints });
    const hints = [...host.querySelectorAll(".lesson-section")].find(
      (section) => section.querySelector("h3")?.textContent === "Hints",
    );
    expect(hints.querySelectorAll("li")).toHaveLength(revealedHints);
  }

  const button = host.querySelector(
    ".lesson-section [data-action='show-hint']",
  );
  expect(button?.textContent).toBe("All hints revealed");
  expect(button?.disabled).toBe(true);
});

test("renders 100 gated trail nodes with visible state text and hides locked details", () => {
  const mapHost = document.createElement("div");
  const unitSelector = document.createElement("div");
  const state = {
    ...createInitialState(),
    currentLevelId: 2,
    highestUnlockedLevelId: 5,
    completed: { 1: { passingCode: "print('done')" } },
  };

  renderTrailMap({ mapHost, unitSelector, levels, state });

  const completed = mapHost.querySelector("[data-level-id='1']");
  const current = mapHost.querySelector("[data-level-id='2']");
  const locked = mapHost.querySelector("[data-level-id='6']");
  const checkpoint = mapHost.querySelector("[data-level-id='6']");

  expect(mapHost.querySelectorAll("[data-level-id]")).toHaveLength(100);
  expect(mapHost.querySelectorAll("[data-unit-id]")).toHaveLength(16);
  expect(unitSelector.querySelectorAll("button")).toHaveLength(16);
  expect(completed.dataset.state).toBe("completed");
  expect(completed.textContent).toContain("Completed");
  expect(current.dataset.state).toBe("current");
  expect(current.textContent).toContain("Current");
  expect(locked.dataset.state).toBe("locked");
  expect(locked.textContent).toBe("Level 6 Locked Checkpoint");
  expect(locked.disabled).toBe(true);
  expect(checkpoint.textContent).toContain("Checkpoint");
});

test("temporarily disables every navigable trail node without changing visible state", () => {
  const mapHost = document.createElement("div");
  const unitSelector = document.createElement("div");
  const state = {
    ...createInitialState(),
    currentLevelId: 2,
    highestUnlockedLevelId: 5,
    completed: { 1: { passingCode: "print('done')" } },
  };

  renderTrailMap({
    mapHost,
    unitSelector,
    levels,
    state,
    navigationDisabled: true,
  });

  for (const levelId of [1, 2, 3, 4, 5]) {
    expect(mapHost.querySelector(`[data-level-id='${levelId}']`).disabled).toBe(
      true,
    );
  }
  expect(mapHost.querySelector("[data-level-id='1']").dataset.state).toBe(
    "completed",
  );
  expect(mapHost.querySelector("[data-level-id='2']").dataset.state).toBe(
    "current",
  );
  expect(mapHost.querySelector("[data-level-id='3']").dataset.state).toBe(
    "available",
  );
  expect(mapHost.querySelector("[data-level-id='6']").dataset.state).toBe(
    "locked",
  );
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

test("renders checkpoint rewards and suppresses celebration sparks under reduced motion", () => {
  const host = document.createElement("div");

  renderCelebration(host, {
    level: getLevel(6),
    firstPass: true,
    reducedMotion: false,
  });

  expect(host.textContent).toContain("30 Trail Tokens");
  expect(host.textContent).toContain("First Signal");
  expect(host.querySelectorAll(".celebration-spark")).not.toHaveLength(0);

  host.replaceChildren();
  const reduced = renderCelebration(host, {
    level: getLevel(6),
    reducedMotion: true,
  });
  expect(reduced).not.toBeNull();
  expect(host.textContent).toContain("Replay complete");
  expect(host.querySelector(".celebration-sparks")).toBeNull();
});

test("keeps checkpoint replay feedback concise without repeating unit completion", () => {
  const host = document.createElement("div");

  renderCelebration(host, {
    level: getLevel(12),
    firstPass: false,
    nextLevelId: 13,
  });

  expect(host.textContent).toContain(
    "Replay complete. Trail Tokens are earned only on first completion.",
  );
  expect(host.textContent).toContain("Message Maker");
  expect(host.textContent).not.toContain("Unit 2 complete");
});

test("keeps desktop celebration feedback contained above fixed level navigation", () => {
  const styles = readFileSync("src/styles/layout.css", "utf8");

  expect(styles).not.toContain(
    ".workspace .feedback-host .celebration-card {\n    overflow: visible;\n  }",
  );
  expect(styles).toContain("max-height: min(15rem, 30vh);");
});

test("keeps Playwright browser specifications out of the default Vitest scope", async () => {
  const { default: config } = await import("../../vite.config.js");
  expect(config.test.exclude).toContain("tests/browser/**");
});
