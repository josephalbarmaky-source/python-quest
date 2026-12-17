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
import { renderPage } from "../../src/ui/page-views.js";
import { UNITS } from "../../src/curriculum/structure.js";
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
  expect(
    root.querySelector("nav[aria-label='Trailcraft sections']"),
  ).not.toBeNull();
  expect(root.querySelector("main#main-content")).not.toBeNull();
  expect(root.querySelector("footer")).toBeNull();
  expect(root.textContent).not.toContain(
    "Python Quest runs locally in your browser.",
  );
  expect(elements.onboardingHost).not.toBeNull();
  expect(elements.editorHost.getAttribute("aria-label")).toBe(
    "Python code editor",
  );
  expect(elements.editorHeader.textContent).toContain("main.py");
  expect(elements.editorHeader).toContain(elements.runButton);
  expect(elements.editorHeader).toContain(elements.resetButton);
  expect(elements.editorMount.nextElementSibling).toContain(
    elements.editorPositionStatus,
  );
  expect(elements.editorPositionStatus.textContent).toBe("Ln 1, Col 1");
  expect(elements.editorPositionStatus.textContent).toBe("Ln 1, Col 1");
  expect(elements.editorPositionStatus.hasAttribute("role")).toBe(false);
  expect(elements.editorPositionStatus.hasAttribute("aria-live")).toBe(false);
  expect(elements.workspace).toContain(elements.feedbackHost);
  expect([...elements.workspace.children]).not.toContain(elements.controlsHost);
  expect(elements.consoleHost.getAttribute("aria-label")).toBe(
    "Program console",
  );
  expect(elements.consoleHost.textContent).toContain("Output");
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
    "grid-template-columns: 230px minmax(0, 1fr);",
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
    initialState: { ...createInitialState(), currentPage: "learn" },
    storage: { getItem: () => null, setItem: (...args) => writes.push(args) },
  });

  controller.start();

  expect(elements.onboardingHost.textContent).toContain(
    "Learn Python by writing it.",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Learn: follow an example",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Practice: write a small program with guided hints",
  );
  expect(elements.onboardingHost.textContent).toContain(
    "Your task: put the idea to work",
  );
  expect(elements.startButton.textContent).toBe("Start learning →");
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

test("keeps teaching and assessment separate and renders authored copy as text", () => {
  const host = document.createElement("div");
  const level = structuredClone(getLevel(1));
  level.lesson.what = '<img src=x onerror="alert(1)">Teaching text';
  renderLesson(host, level, { stage: "learn" });
  expect(host.querySelector("img")).toBeNull();
  expect(host.textContent).toContain(level.lesson.what);
  expect(host.textContent).toContain(level.lesson.example.code);
  expect(host.textContent).not.toContain(level.challenge.brief);
  renderLesson(host, level, { stage: "task", revealedHints: 2 });
  expect(host.textContent).toContain(level.challenge.brief);
  expect(host.textContent).not.toContain(level.lesson.example.code);
  expect(host.textContent).toContain(level.challenge.hints[0]);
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
test("shows worked example input and output separately", () => {
  const host = document.createElement("div");
  renderLesson(host, getLevel(2), { stage: "learn" });
  expect(host.textContent).toContain("Expected output");
  expect(host.textContent).toContain(getLevel(2).lesson.example.stdout);
});
test("renders teaching points in a semantic definition list", () => {
  const host = document.createElement("div");
  renderLesson(host, getLevel(2), { stage: "learn" });
  expect(host.querySelector("dl.teaching-points-list")).not.toBeNull();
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
    (section) =>
      section.querySelector("h3")?.textContent === "A nudge when you need one",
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
      (section) =>
        section.querySelector("h3")?.textContent ===
        "A nudge when you need one",
    );
    expect(hints.querySelectorAll("li")).toHaveLength(revealedHints);
  }

  const button = host.querySelector(
    ".lesson-section [data-action='show-hint']",
  );
  expect(button?.textContent).toBe("All hints revealed");
  expect(button?.disabled).toBe(true);
});

test("derives chapter markers and the full mission catalog from the manifest", () => {
  const host = document.createElement("div");
  const state = {
    ...createInitialState(),
    currentLevelId: 2,
    completed: { 1: { passingCode: "done" } },
  };
  const onLesson = vi.fn();
  renderPage(host, "trail", state, { onLesson });
  const chapters = host.querySelector("nav[aria-label='Journey chapters']");
  expect(chapters.querySelectorAll("button")).toHaveLength(4);
  expect(
    [...host.querySelectorAll("[data-trail-mission]")].map((node) =>
      Number(node.dataset.trailMission),
    ),
  ).toEqual(levels.filter((level) => level.unitId <= 5).map(({ id }) => id));
  [...host.querySelectorAll("button")]
    .find((node) => node.textContent.includes(`All ${levels.length} missions`))
    .click();
  const missions = [...host.querySelectorAll("[data-catalog-mission]")];
  expect(missions.map((node) => Number(node.dataset.catalogMission))).toEqual(
    levels.map(({ id }) => id),
  );
  for (const unit of UNITS) {
    const unitLevels = levels.filter((level) => level.unitId === unit.id);
    const done = unitLevels.filter((level) => state.completed[level.id]).length;
    const progress = [...host.querySelectorAll("progress")].find(
      (node) =>
        node.getAttribute("aria-label") ===
        `${unit.title}: ${done} of ${unitLevels.length} complete`,
    );
    expect(progress?.max).toBe(unitLevels.length);
    expect(progress?.value).toBe(done);
  }
  expect(missions[0].getAttribute("aria-label")).toContain("Completed");
  expect(missions[1].getAttribute("aria-current")).toBe("step");
  expect(missions[2].getAttribute("aria-label")).toContain("Locked");
  missions[2].click();
  const preview = host.querySelector("[data-mission-preview]");
  expect(preview.textContent).toContain(levels[2].title);
  expect(preview.querySelector("button").disabled).toBe(true);
  preview.querySelector("button").click();
  expect(onLesson).not.toHaveBeenCalled();
  missions[1].click();
  preview.querySelector("button").click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(2);
});
test("chapter maps expose keyboard mission buttons and visible unit names", () => {
  const host = document.createElement("div");
  renderPage(host, "trail", createInitialState(), { onLesson: vi.fn() });
  const chapters = host.querySelectorAll(
    "nav[aria-label='Journey chapters'] button",
  );
  const visited = [];
  for (const chapter of chapters) {
    chapter.click();
    expect(chapter.getAttribute("aria-pressed")).toBe("true");
    const map = host.querySelector("[aria-label='Illustrated learning trail']");
    const nodes = [...map.querySelectorAll("[data-trail-mission]")];
    expect(nodes.length).toBeGreaterThan(0);
    for (const node of nodes) {
      const level = getLevel(Number(node.dataset.trailMission));
      expect(node.tagName).toBe("BUTTON");
      expect(node.getAttribute("aria-label")).toContain(level.title);
      expect(node.textContent).toContain(level.title);
      visited.push(level.id);
    }
    for (const unit of UNITS.filter((unit) =>
      nodes.some(
        (node) =>
          getLevel(Number(node.dataset.trailMission)).unitId === unit.id,
      ),
    )) {
      expect(map.textContent).toContain(unit.title);
    }
  }
  expect(visited).toEqual(levels.map(({ id }) => id));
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
    level: getLevel(5),
    firstPass: true,
    reducedMotion: false,
  });

  expect(host.textContent).toContain("30 Trail Tokens");
  expect(host.textContent).toContain("First Calculations");
  expect(host.querySelectorAll(".celebration-spark")).not.toHaveLength(0);

  host.replaceChildren();
  const reduced = renderCelebration(host, {
    level: getLevel(5),
    reducedMotion: true,
  });
  expect(reduced).not.toBeNull();
  expect(host.textContent).toContain("Replay complete");
  expect(host.querySelector(".celebration-sparks")).toBeNull();
});

test("keeps checkpoint replay feedback concise without repeating unit completion", () => {
  const host = document.createElement("div");

  renderCelebration(host, {
    level: getLevel(10),
    firstPass: false,
    nextLevelId: 13,
  });

  expect(host.textContent).toContain(
    "Replay complete. Trail Tokens are earned only on first completion.",
  );
  expect(host.textContent).toContain("Expression Explorer");
  expect(host.textContent).not.toContain("Unit 2 complete");
});

test("keeps desktop workspace visible while instructions can scroll", () => {
  const styles = readFileSync("src/styles/layout.css", "utf8");

  expect(styles).not.toContain(
    ".workspace .feedback-host .celebration-card {\n    overflow: visible;\n  }",
  );
  expect(styles).toContain("position: sticky;");
  expect(styles).toContain(".workspace");
});

test("keeps Playwright browser specifications out of the default Vitest scope", async () => {
  const { default: config } = await import("../../vite.config.js");
  expect(config.test.exclude).toContain("tests/browser/**");
});
