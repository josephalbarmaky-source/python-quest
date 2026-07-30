import { readFile } from "node:fs/promises";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const referenceLevelOne = await readFile(
  new URL("../fixtures/reference-solutions/level-01.py", import.meta.url),
  "utf8",
);
const referenceLevelSix = await readFile(
  new URL("../fixtures/v2/reference-solutions/level-06.py", import.meta.url),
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
    onboardingComplete: true,
    currentLevelId: 1,
    highestUnlockedLevelId: 1,
    completed: {},
    drafts: {},
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 0,
    badges: [],
    settings: { motion: "system", fontScale: "normal" },
    ...overrides,
  };
}

async function seedStorage(page, state) {
  await page.addInitScript(
    ({ key, value }) => {
      localStorage.setItem(key, JSON.stringify(value));
    },
    { key: STORAGE_KEY, value: state },
  );
}

async function waitForRuntime(page) {
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 30_000,
  });
}

async function assertNoSeriousOrCriticalAxeViolations(page, selector = null) {
  await page.waitForTimeout(200);
  let builder = new AxeBuilder({ page });
  if (selector) {
    builder = builder.include(selector);
  }
  const results = await builder.analyze();
  const blocking = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact),
  );
  expect(blocking).toEqual([]);
}

test("onboarding and the Settings dialog have no serious or critical axe violations", async ({
  page,
}) => {
  await page.goto("/");
  await assertNoSeriousOrCriticalAxeViolations(page);

  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page, ".dialog-card");
});

test("normal lessons and the mobile All levels dialog have no serious or critical axe violations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedStorage(page, storedState());
  await page.goto("/#level=1");
  await expect(page.locator(".app-layout")).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page);

  const allLevels = page.getByRole("button", { name: "All levels" });
  await allLevels.click();
  await expect(page.getByRole("dialog", { name: "All levels" })).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page, ".dialog-card");
});

test("a normal lesson exposes one visible level heading followed by ordered lesson sections", async ({
  page,
}) => {
  await seedStorage(page, storedState());
  await page.goto("/#level=1");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".mission-main h2")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: /Level 1:/ })).toBeVisible();
  await expect(page.locator(".lesson-section > h3")).toHaveCount(9);
});

test("Level 1 uses plain-language console labels and progressively reveals persisted hints", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(
    ({ key, value }) => localStorage.setItem(key, JSON.stringify(value)),
    { key: STORAGE_KEY, value: storedState() },
  );
  await page.reload();

  await expect(
    page.getByRole("region", { name: "Your program’s output" }),
  ).toBeVisible();

  const lesson = page.locator(".lesson-anatomy");
  await expect(lesson).toContainText(
    "The instruction that tells Python to show a result.",
  );
  await expect(lesson).toContainText("matching quote marks");
  await expect(lesson).not.toContainText(
    /string literal|stdout|stderr|AST|source validation|argument|executable statements/i,
  );

  const hints = page
    .locator(".lesson-section")
    .filter({ has: page.getByRole("heading", { name: "Hints", exact: true }) });
  const reveal = hints.getByRole("button", { name: "Reveal a hint" });
  await expect(reveal).toBeVisible();
  await expect(hints.locator("li")).toHaveCount(0);

  await reveal.focus();
  await page.keyboard.press("Enter");
  await expect(hints.locator("li")).toHaveCount(1);
  await expect(hints.locator("li").first()).toHaveText(
    getLevel(1).challenge.hints[0],
  );
  await expect(reveal).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(hints.locator("li")).toHaveCount(2);
  await expect(hints.locator("li").nth(1)).toHaveText(
    getLevel(1).challenge.hints[1],
  );
  await expect(reveal).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(hints.locator("li")).toHaveCount(3);
  const exhausted = hints.getByRole("button", {
    name: "All hints revealed",
  });
  await expect(exhausted).toBeDisabled();
  await expect(exhausted).not.toBeFocused();

  await page.reload();
  await expect(hints.locator("li")).toHaveCount(3);
  await expect(
    hints.getByRole("button", { name: "All hints revealed" }),
  ).toBeDisabled();
});

test("failure, success, and checkpoint feedback keep their accessible output contracts", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start level 1" }).click();
  await waitForRuntime(page);

  await page.locator(".cm-content").fill('print("Wrong answer")\n');
  await page.getByRole("button", { name: "Run", exact: true }).click();
  const failure = page.locator(".failure-feedback");
  await expect(failure).toBeVisible();
  await expect(failure).toContainText("Expected:");
  await expect(failure).toContainText("Actual:");
  await assertNoSeriousOrCriticalAxeViolations(page, ".failure-feedback");

  const editor = page.locator(".cm-content");
  await editor.fill(referenceLevelOne);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page, ".success-feedback");

  await seedStorage(
    page,
    storedState({
      currentLevelId: 6,
      highestUnlockedLevelId: 6,
      completed: Object.fromEntries(
        Array.from({ length: 5 }, (_, index) => [
          index + 1,
          completion(index + 1),
        ]),
      ),
      drafts: {
        6: {
          code: referenceLevelSix,
          updatedAt: FIXED_TIME,
          baseSnapshot: null,
        },
      },
    }),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?checkpoint=1#level=6");
  await waitForRuntime(page);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".celebration-card")).toBeVisible();
  await expect(page.locator(".celebration-sparks")).toHaveCount(0);
  await assertNoSeriousOrCriticalAxeViolations(page, ".celebration-card");

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Full motion", { exact: true }).check();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.locator(".celebration-sparks")).toHaveCount(1);

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Reduced motion", { exact: true }).check();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.locator(".celebration-sparks")).toHaveCount(0);
});

test("keyboard flow reaches the mission, map, editor, feedback, dialogs, and next level", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedStorage(
    page,
    storedState({
      highestUnlockedLevelId: 2,
      completed: { 1: completion(1, referenceLevelOne) },
    }),
  );
  await page.goto("/#level=1");
  await waitForRuntime(page);

  await page.getByRole("link", { name: "Skip to current mission" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const allLevels = page.getByRole("button", { name: "All levels" });
  await allLevels.focus();
  await page.keyboard.press("Enter");
  const mapDialog = page.getByRole("dialog", { name: "All levels" });
  await expect(
    mapDialog.getByRole("button", { name: /Level 2 Available/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(allLevels).toBeFocused();

  const editor = page.locator(".cm-content");
  await editor.focus();
  await page.keyboard.press("Tab");
  await expect(editor).toContainText(/^ {4}/);
  await page.keyboard.press("Control+m");
  await expect(page.locator(".editor-tab-mode-status")).toHaveText(
    /Tab focus mode is on/,
  );
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Run", exact: true }),
  ).toBeFocused();

  await editor.focus();
  await editor.press("ControlOrMeta+A");
  await editor.pressSequentially('print("Wrong answer")');
  await page.keyboard.press(
    process.platform === "darwin" ? "Meta+Enter" : "Control+Enter",
  );
  const failure = page.locator(".failure-feedback");
  await expect(failure).toBeVisible();
  await expect(failure).toContainText("Expected:");
  await expect(failure).toContainText("Actual:");

  const hint = failure.getByRole("button", { name: "Show hint" });
  await hint.focus();
  await page.keyboard.press("Enter");
  await expect(
    page
      .locator(".lesson-anatomy")
      .getByText(getLevel(1).challenge.hints[0], { exact: true }),
  ).toBeVisible();

  await editor.focus();
  await editor.press("ControlOrMeta+A");
  await editor.pressSequentially('print("modified")');
  const reset = page.getByRole("button", { name: "Reset starter" });
  await reset.focus();
  await page.keyboard.press("Enter");
  const resetDialog = page.getByRole("dialog", { name: "Reset starter?" });
  await expect(
    resetDialog.getByRole("button", { name: "Cancel" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(reset).toBeFocused();

  const next = page.getByRole("button", { name: "Next" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: /Level 2:/ })).toBeVisible();
});

test("CodeMirror uses Python indentation and types through paired delimiters", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name.startsWith("mobile"),
    "This regression exercises physical-keyboard behavior.",
  );
  await seedStorage(page, storedState());
  await page.goto("/#level=1");

  const editor = page.locator(".cm-content");
  await editor.focus();
  await editor.press("ControlOrMeta+A");
  await page.keyboard.press("Backspace");
  await editor.pressSequentially("if ready:");
  await page.keyboard.press("Enter");
  await editor.pressSequentially("if nested:");
  await page.keyboard.press("Enter");

  await expect
    .poll(() =>
      editor
        .locator(".cm-line")
        .allTextContents()
        .then((lines) => lines.map((line) => line.replaceAll("\u00a0", " "))),
    )
    .toEqual(["if ready:", "    if nested:", "        "]);

  await page.keyboard.press("Shift+Tab");
  await expect
    .poll(() =>
      editor
        .locator(".cm-line")
        .last()
        .textContent()
        .then((line) => line.replaceAll("\u00a0", " ")),
    )
    .toBe("    ");

  await editor.press("ControlOrMeta+A");
  await page.keyboard.press("Backspace");
  await editor.pressSequentially("(");
  await editor.pressSequentially("value");
  await editor.pressSequentially(")");
  await editor.pressSequentially('"');
  await editor.pressSequentially("double");
  await editor.pressSequentially('"');
  await editor.pressSequentially("'");
  await editor.pressSequentially("single");
  await editor.pressSequentially("'");
  await expect(editor.locator(".cm-line")).toHaveText(
    "(value)\"double\"'single'",
  );
});

test("CodeMirror content and technical output remain available to assistive technology and selection", async ({
  page,
}) => {
  await seedStorage(page, storedState());
  await page.goto("/");
  await expect(page.locator(".cm-content")).toHaveAttribute(
    "contenteditable",
    "true",
  );
  await expect(page.locator(".cm-content")).not.toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(
    page.locator("pre[aria-label='Your program’s output']"),
  ).toBeVisible();
  await expect(
    page.locator("pre[aria-label='Errors and helpful hints']"),
  ).toBeHidden();
  const selection = await page
    .locator("pre[aria-label='Your program’s output']")
    .evaluate((output) => getComputedStyle(output).userSelect);
  expect(selection).not.toBe("none");
});
