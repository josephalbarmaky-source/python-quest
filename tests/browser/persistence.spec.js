import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const referenceLevelOne = await readFile(
  new URL("../fixtures/reference-solutions/level-01.py", import.meta.url),
  "utf8",
);

function completion(levelId, code = `# completed ${levelId}\n`) {
  const level = getLevel(levelId);
  return {
    passedAt: FIXED_TIME,
    attemptsAtPass: 1,
    hintsUsed: 0,
    xpAwarded: level.reward.xp,
    passingCode: code,
    projectRevision: null,
  };
}

function storedState(overrides = {}) {
  return {
    schemaVersion: 1,
    onboardingComplete: false,
    currentLevelId: 1,
    highestUnlockedLevelId: 1,
    completed: {},
    drafts: {},
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 0,
    badges: [],
    settings: { motion: "system", fontScale: "normal", theme: "dark" },
    ...overrides,
  };
}

async function seedStorage(page, state, extras = {}) {
  await page.addInitScript(
    ({ key, value, extraEntries }) => {
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(value));
        for (const [extraKey, extraValue] of Object.entries(extraEntries)) {
          localStorage.setItem(extraKey, extraValue);
        }
      }
    },
    { key: STORAGE_KEY, value: state, extraEntries: extras },
  );
}

async function waitForRuntime(page) {
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
}

async function setEditorCode(page, code) {
  const editor = page.locator(".cm-content");
  await expect(editor).toBeVisible();
  await editor.fill(code);
}

async function openSettings(page) {
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
}

test("first visit delays Python and reload restores the complete public session", async ({
  page,
}) => {
  const runtimeRequests = [];
  page.on("request", (request) => {
    if (request.url().includes("/assets/pyodide/")) {
      runtimeRequests.push(request.url());
    }
  });

  await page.goto("/#level=1");
  await expect(page.locator(".runtime-status")).toHaveText(
    "Python engine starts when your quest begins.",
  );
  await expect(page.getByText("Read one tiny lesson.")).toBeVisible();
  await page.waitForTimeout(100);
  expect(runtimeRequests).toEqual([]);

  await page.getByRole("button", { name: "Start level 1" }).click();
  await waitForRuntime(page);
  expect(runtimeRequests.length).toBeGreaterThan(0);

  await page.locator("[data-action='show-hint']").click();
  await setEditorCode(page, referenceLevelOne);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("heading", { name: /Level 2:/ })).toBeVisible();

  const levelTwoDraft = 'print("saved level two draft")\n';
  await setEditorCode(page, levelTwoDraft);
  await page.locator("[data-action='show-hint']").click();
  await page.waitForTimeout(450);
  await expect(page).toHaveURL(/#level=2$/);

  await page.goBack();
  await expect(page.getByRole("heading", { name: /Level 1:/ })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { name: /Level 2:/ })).toBeVisible();
  await expect(page.locator(".cm-content")).toContainText(
    "saved level two draft",
  );

  await openSettings(page);
  await page.getByLabel("Reduced motion", { exact: true }).check();
  await page.getByRole("button", { name: "Close" }).click();
  await page.reload();
  await waitForRuntime(page);

  await expect(page.getByRole("heading", { name: /Level 2:/ })).toBeVisible();
  await expect(page.locator(".cm-content")).toContainText(
    "saved level two draft",
  );
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(2).challenge.hints[0]),
  ).toBeVisible();
  await expect(page.locator(".xp-status")).toHaveText("10 Trail Tokens");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");

  const persisted = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(persisted.currentLevelId).toBe(2);
  expect(persisted.highestUnlockedLevelId).toBe(2);
  expect(persisted.completed["1"].passingCode).toBe(referenceLevelOne);
  expect(persisted.drafts["2"].code).toBe(levelTwoDraft);
  expect(persisted.attempts["1"]).toBe(1);
  expect(persisted.revealedHints).toEqual({ 1: 1, 2: 1 });
  expect(persisted.xp).toBe(10);
  expect(persisted.settings).toEqual({
    motion: "reduced",
    fontScale: "normal",
    theme: "dark",
  });
});

test("storage failure keeps the in-memory session usable with a persistent warning", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("quota unavailable", "QuotaExceededError");
    };
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Start level 1" }).click();
  await expect(
    page.getByText("Progress cannot be saved in this browser session", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator(".app-layout")).toBeVisible();
  await page.locator("[data-action='show-hint']").click();
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();
  await expect(
    page.getByText("Progress cannot be saved in this browser session", {
      exact: true,
    }),
  ).toBeVisible();
});

test("public settings repair, apply, persist, and honor explicit motion control", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedStorage(
    page,
    storedState({
      settings: { motion: "warp", fontScale: "giant", theme: "sepia" },
    }),
  );
  await page.goto("/");
  await openSettings(page);

  for (const label of [
    "Follow system",
    "Full motion",
    "Reduced motion",
    "Normal",
    "Large (115%)",
  ]) {
    await expect(page.getByLabel(label, { exact: true })).toBeVisible();
  }
  await expect(
    page.getByRole("button", { name: "Save", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByLabel("Follow system", { exact: true })).toBeChecked();
  await expect(page.getByLabel("Normal", { exact: true })).toBeChecked();
  await expect(page.getByRole("group", { name: "Theme" })).toBeVisible();
  await expect(page.getByLabel("Dark", { exact: true })).toBeChecked();

  const normalSizes = await page.evaluate(() => ({
    ui: Number.parseFloat(
      getComputedStyle(document.querySelector(".onboarding-card p")).fontSize,
    ),
    code: Number.parseFloat(
      getComputedStyle(document.querySelector(".cm-editor")).fontSize,
    ),
    animation: Number.parseFloat(
      getComputedStyle(document.querySelector(".field-card")).animationDuration,
    ),
  }));
  expect(normalSizes.animation).toBeLessThan(0.01);

  await page.getByLabel("Full motion", { exact: true }).check();
  await page.getByLabel("Large (115%)", { exact: true }).check();
  await page.getByLabel("Light", { exact: true }).check();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  await expect(page.locator("html")).toHaveAttribute(
    "data-font-scale",
    "large",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("#app")).toHaveAttribute("data-theme", "light");

  const largeSizes = await page.evaluate(() => ({
    ui: Number.parseFloat(
      getComputedStyle(document.querySelector(".onboarding-card p")).fontSize,
    ),
    code: Number.parseFloat(
      getComputedStyle(document.querySelector(".cm-editor")).fontSize,
    ),
    animation: Number.parseFloat(
      getComputedStyle(document.querySelector(".field-card")).animationDuration,
    ),
  }));
  expect(largeSizes.ui / normalSizes.ui).toBeCloseTo(1.15, 2);
  expect(largeSizes.code).toBeCloseTo(normalSizes.code, 5);
  expect(largeSizes.animation).toBeGreaterThan(0.1);

  await page.getByLabel("Blue-green", { exact: true }).check();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "decoder");
  await expect(page.locator("#app")).toHaveAttribute("data-theme", "decoder");

  const saved = await page.evaluate((key) => {
    const keys = Object.keys(localStorage);
    return {
      keys,
      settings: JSON.parse(localStorage.getItem(key)).settings,
    };
  }, STORAGE_KEY);
  expect(saved.keys).toEqual([STORAGE_KEY]);
  expect(saved.settings).toEqual({
    motion: "full",
    fontScale: "large",
    theme: "decoder",
  });

  await page.getByRole("button", { name: "Close" }).click();
  await page.reload();
  await openSettings(page);
  await expect(page.getByLabel("Full motion", { exact: true })).toBeChecked();
  await expect(page.getByLabel("Large (115%)", { exact: true })).toBeChecked();
  await expect(page.getByLabel("Blue-green", { exact: true })).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "decoder");
  await expect(page.locator("#app")).toHaveAttribute("data-theme", "decoder");

  await page.getByLabel("Follow system", { exact: true }).check();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "system");
  const systemAnimation = await page.evaluate(() =>
    Number.parseFloat(
      getComputedStyle(document.querySelector(".field-card")).animationDuration,
    ),
  );
  expect(systemAnimation).toBeLessThan(0.01);
});

test("starter and full resets preserve the exact declared boundaries", async ({
  page,
}) => {
  const modified = 'print("editable replay")\n';
  await seedStorage(
    page,
    storedState({
      onboardingComplete: true,
      currentLevelId: 1,
      highestUnlockedLevelId: 2,
      completed: { 1: completion(1, referenceLevelOne) },
      drafts: {
        1: {
          code: modified,
          updatedAt: FIXED_TIME,
          baseSnapshot: null,
        },
      },
      attempts: { 1: 3 },
      revealedHints: { 1: 2 },
      xp: 10,
    }),
    { "unrelated:key": "keep me" },
  );
  await page.goto("/#level=1");
  await expect(page.locator(".cm-content")).toContainText("editable replay");

  await page.getByRole("button", { name: "Reset starter" }).click();
  const resetDialog = page.getByRole("dialog", {
    name: "Reset starter?",
  });
  await expect(resetDialog).toBeVisible();
  await expect(
    resetDialog.getByRole("button", { name: "Cancel" }),
  ).toBeFocused();
  await resetDialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator(".cm-content")).toContainText("editable replay");

  await page.getByRole("button", { name: "Reset starter" }).click();
  await resetDialog.getByRole("button", { name: "Reset starter" }).click();
  await expect(page.locator(".cm-content")).toContainText(
    getLevel(1).challenge.starter.code,
  );
  await expect(
    page.getByRole("button", { name: "Reset starter" }),
  ).toBeDisabled();

  const afterDraftReset = await page.evaluate((key) => {
    return JSON.parse(localStorage.getItem(key));
  }, STORAGE_KEY);
  expect(afterDraftReset.completed["1"].passingCode).toBe(referenceLevelOne);
  expect(afterDraftReset.attempts["1"]).toBe(3);
  expect(afterDraftReset.revealedHints["1"]).toBe(2);
  expect(afterDraftReset.xp).toBe(10);
  expect(afterDraftReset.highestUnlockedLevelId).toBe(2);

  await openSettings(page);
  await page.getByRole("button", { name: "Reset all progress" }).click();
  const fullReset = page.getByRole("dialog", {
    name: "Reset all progress?",
  });
  await expect(fullReset.getByRole("button", { name: "Cancel" })).toBeFocused();
  await fullReset.getByRole("button", { name: "Reset all progress" }).click();

  await expect(
    page.getByRole("button", { name: "Start level 1" }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "system");
  await expect(page.locator("html")).toHaveAttribute(
    "data-font-scale",
    "normal",
  );
  const storageAfterFullReset = await page.evaluate(
    (key) => ({
      app: localStorage.getItem(key),
      unrelated: localStorage.getItem("unrelated:key"),
    }),
    STORAGE_KEY,
  );
  expect(storageAfterFullReset).toEqual({
    app: null,
    unrelated: "keep me",
  });
});
