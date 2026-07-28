/* @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { createController } from "../../src/app/controller.js";
import { CSP_NONCE } from "../../src/app/security.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { PYODIDE_ASSETS, PYODIDE_VERSION } from "../../vite.config.js";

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

test("creates the locked semantic application shell without authored inline assets", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector("#app");
  const elements = createAppShell(root);
  const indexDocument = document.implementation.createHTMLDocument("Python Quest");
  indexDocument.documentElement.innerHTML = readFileSync("index.html", "utf8");

  expect(root.querySelector("header")).not.toBeNull();
  expect(root.querySelector("nav[aria-label='Quest trail']")).not.toBeNull();
  expect(root.querySelector("main#main-content")).not.toBeNull();
  expect(elements.onboardingHost).not.toBeNull();
  expect(elements.editorHost.getAttribute("role")).toBe("region");
  expect(elements.consoleHost.getAttribute("role")).toBe("region");
  expect(elements.feedbackHost.getAttribute("aria-live")).toBe("polite");
  expect(elements.settingsButton.textContent).toBe("Settings");
  expect(root.querySelectorAll("h1")).toHaveLength(1);
  expect(root.querySelector("a[href='#main-content']")).not.toBeNull();
  expect(indexDocument.querySelectorAll("style, [style]")).toHaveLength(0);
  expect([...indexDocument.querySelectorAll("script")].every((script) => script.src)).toBe(true);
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
    "Learn Python by writing it. Fifty short missions lead from your first print to a complete Quest Pack Tracker. Your code runs on this device, and progress stays in this browser.",
  );
  expect(elements.onboardingHost.textContent).toContain("Read one tiny lesson.");
  expect(elements.onboardingHost.textContent).toContain("Change the starter code and press Run.");
  expect(elements.onboardingHost.textContent).toContain("Pass the checks to unlock the next mission.");
  expect(elements.startButton.textContent).toBe("Start level 1");
  expect(elements.runtimeStatus.textContent).toBe("Python engine starts when your quest begins.");

  elements.startButton.click();

  expect(controller.getState().onboardingComplete).toBe(true);
  expect(elements.onboardingHost.hidden).toBe(true);
  expect(elements.levelShell.hidden).toBe(false);
  expect(writes).toHaveLength(1);
  controller.destroy();
});
