import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";
import { AppDriver } from "./helpers/app-driver.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const referenceFor = (levelId) =>
  fixtures.find((fixture) => fixture.levelId === levelId).reference;
const referenceLevelOne = referenceFor(1);
const referenceLevelFive = referenceFor(5);
const referenceLevelEightyFive = referenceFor(85);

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
    settings: { motion: "system", fontScale: "normal", theme: "dark" },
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

function relativeLuminance(color) {
  const channels = color
    .match(/[\d.]+/g)
    .slice(0, 3)
    .map(Number)
    .map((channel) => channel / 255)
    .map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(first, second) {
  const firstLuminance = relativeLuminance(first);
  const secondLuminance = relativeLuminance(second);
  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
}

function compositeColor(foreground, background, opacity) {
  const foregroundChannels = foreground
    .match(/[\d.]+/g)
    .slice(0, 3)
    .map(Number);
  const backgroundChannels = background
    .match(/[\d.]+/g)
    .slice(0, 3)
    .map(Number);
  const channels = foregroundChannels.map((channel, index) =>
    Math.round(channel * opacity + backgroundChannels[index] * (1 - opacity)),
  );
  return `rgb(${channels.join(", ")})`;
}

async function renderConsoleStates(page) {
  await page.evaluate(async () => {
    const { renderConsole } = await import("/src/ui/console-view.js");
    const consoleHost = document.querySelector("#console-region");
    renderConsole(
      {
        consoleHost,
        stdout: consoleHost.querySelector(".stdout"),
        stderr: consoleHost.querySelector(".stderr"),
        stderrLabel: consoleHost.querySelector(".stderr-label"),
        inputTranscript: consoleHost.querySelector(".input-transcript"),
      },
      {
        stdout: "Visible output",
        stderr: "Visible error",
        hiddenChecking: true,
      },
    );
  });
  await expect(page.locator(".console-progress")).toBeVisible();
  await expect(page.locator(".stderr")).toBeVisible();
}

async function readRenderedConsoleColors(page) {
  return page.evaluate(() => {
    const output = getComputedStyle(document.querySelector(".stdout"));
    const progress = getComputedStyle(
      document.querySelector(".console-progress"),
    );
    const error = getComputedStyle(document.querySelector(".stderr"));
    return {
      surface: output.backgroundColor,
      progress: [progress.color, progress.backgroundColor],
      error: [error.color, error.backgroundColor],
    };
  });
}

function assertRenderedConsoleContrast(colors) {
  expect
    .soft(colors.progress[1], "console progress rendered surface")
    .toBe(colors.surface);
  expect
    .soft(
      contrastRatio(colors.progress[0], colors.surface),
      "console progress text contrast",
    )
    .toBeGreaterThanOrEqual(4.5);
  expect
    .soft(contrastRatio(...colors.error), "console error text contrast")
    .toBeGreaterThanOrEqual(4.5);
}

async function readRenderedEditorColors(page) {
  const content = page.locator(".cm-content");
  await content.focus();
  await content.press("ControlOrMeta+A");
  const selection = page.locator(".cm-selectionBackground").first();
  await expect(selection).toHaveCount(1);
  await expect
    .poll(() =>
      selection.evaluate(
        (element) => getComputedStyle(element).backgroundColor,
      ),
    )
    .not.toBe("rgba(0, 0, 0, 0)");
  const selected = await page.evaluate(() => {
    const editor = document.querySelector(".cm-editor");
    const contentElement = document.querySelector(".cm-content");
    const syntax = document.querySelector(".cm-content span");
    const selectionElement = document.querySelector(".cm-selectionBackground");
    const editorStyle = getComputedStyle(editor);
    const selectionStyle = getComputedStyle(selectionElement);
    return {
      selection: [
        getComputedStyle(contentElement).color,
        selectionStyle.backgroundColor,
      ],
      selectedSyntax: [
        getComputedStyle(syntax).color,
        selectionStyle.backgroundColor,
      ],
      selectionSurface: [
        selectionStyle.backgroundColor,
        editorStyle.backgroundColor,
      ],
      focus: [editorStyle.outlineColor, editorStyle.backgroundColor],
      focusWidth: Number.parseFloat(editorStyle.outlineWidth),
    };
  });

  await content.press("ArrowLeft");
  const cursor = page.locator(".cm-cursor").first();
  await expect(cursor).toHaveCount(1);
  const cursorStyle = await cursor.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      color: style.borderLeftColor,
      width: Number.parseFloat(style.borderLeftWidth),
      surface: getComputedStyle(document.querySelector(".cm-editor"))
        .backgroundColor,
    };
  });
  return {
    ...selected,
    cursor: [cursorStyle.color, cursorStyle.surface],
    cursorWidth: cursorStyle.width,
  };
}

async function readDisabledControlColors(page) {
  return page.evaluate(() => {
    const opaqueBackground = (element) => {
      for (
        let ancestor = element.parentElement;
        ancestor;
        ancestor = ancestor.parentElement
      ) {
        const color = getComputedStyle(ancestor).backgroundColor;
        const alpha = color.match(/[\d.]+/g)?.[3];
        if (alpha === undefined || Number(alpha) > 0) {
          return color;
        }
      }
      return getComputedStyle(document.body).backgroundColor;
    };
    const read = (selector) => {
      const element = document.querySelector(selector);
      const style = getComputedStyle(element);
      return {
        foreground: style.color,
        background: style.backgroundColor,
        border: style.borderTopColor,
        opacity: Number(style.opacity),
        underlay: opaqueBackground(element),
      };
    };
    return {
      primary: read(".level-navigation .primary-button:disabled"),
      secondary: read(".run-controls .secondary-button:disabled"),
      locked: read(".trail-node.is-locked:disabled"),
    };
  });
}

function assertDisabledControlContrast(controls) {
  for (const [name, colors] of Object.entries(controls)) {
    const background = compositeColor(
      colors.background,
      colors.underlay,
      colors.opacity,
    );
    const foreground = compositeColor(
      colors.foreground,
      colors.underlay,
      colors.opacity,
    );
    const border = compositeColor(
      colors.border,
      colors.underlay,
      colors.opacity,
    );
    expect
      .soft(
        contrastRatio(foreground, background),
        `${name} disabled text contrast`,
      )
      .toBeGreaterThanOrEqual(4.5);
    expect
      .soft(
        contrastRatio(border, background),
        `${name} disabled boundary contrast`,
      )
      .toBeGreaterThanOrEqual(3);
  }
}

async function readThemeColors(page) {
  return page.evaluate(() => {
    const probes = [];
    const style = (selector, probeClass = null) => {
      let element = document.querySelector(selector);
      if (!element && probeClass) {
        element = document.createElement("div");
        element.className = probeClass;
        document.body.append(element);
        probes.push(element);
      }
      return getComputedStyle(element);
    };
    const root = getComputedStyle(document.documentElement);
    const resolveToken = (name) => {
      const probe = document.createElement("span");
      probe.style.color = `var(${name})`;
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    };
    const body = style("body");
    const primary = style(".primary-button");
    const secondary = style(".settings-button");
    const editor = style(".cm-editor");
    const content = style(".cm-content");
    const syntax = style(".cm-content span");
    const gutter = style(".cm-gutters");
    const status = style(".editor-position-status");
    const failure = style(
      ".failure-feedback",
      "feedback-card failure-feedback",
    );
    const portfolio = style(".portfolio-code");
    const dialog = style(".dialog-card");
    const backdrop = style(".dialog-backdrop");
    const colors = {
      page: [body.color, body.backgroundColor],
      primary: [primary.color, primary.backgroundColor],
      secondary: [secondary.color, secondary.backgroundColor],
      editor: [content.color, editor.backgroundColor],
      syntax: [syntax.color, editor.backgroundColor],
      gutter: [gutter.color, gutter.backgroundColor],
      status: [status.color, status.backgroundColor],
      error: [resolveToken("--editor-error"), resolveToken("--surface")],
      portfolio: [portfolio.color, portfolio.backgroundColor],
      dialog: [dialog.color, dialog.backgroundColor],
      primaryBorder: [primary.borderTopColor, primary.backgroundColor],
      secondaryBorder: [secondary.borderTopColor, secondary.backgroundColor],
      editorBorder: [editor.borderTopColor, editor.backgroundColor],
      failureBorder: [failure.borderTopColor, failure.backgroundColor],
      backdrop: backdrop.backgroundColor,
      backdropToken: root.getPropertyValue("--dialog-backdrop").trim(),
      celebrationShadow: root.getPropertyValue("--celebration-shadow").trim(),
    };
    probes.forEach((probe) => probe.remove());
    return colors;
  });
}

function assertThemeContrast(colors) {
  for (const [name, pair] of Object.entries(colors).filter(
    ([name]) =>
      ![
        "selectionSurface",
        "primaryBorder",
        "secondaryBorder",
        "editorBorder",
        "failureBorder",
        "focus",
        "cursor",
        "focusWidth",
        "cursorWidth",
        "backdrop",
        "backdropToken",
        "celebrationShadow",
      ].includes(name),
  )) {
    expect(
      contrastRatio(...pair),
      `${name} text contrast`,
    ).toBeGreaterThanOrEqual(4.5);
  }
  for (const name of [
    "selectionSurface",
    "primaryBorder",
    "secondaryBorder",
    "editorBorder",
    "failureBorder",
    "focus",
    "cursor",
  ]) {
    expect(
      contrastRatio(...colors[name]),
      `${name} UI contrast`,
    ).toBeGreaterThanOrEqual(3);
  }
  expect(colors.backdrop).not.toBe("rgba(0, 0, 0, 0)");
  expect(colors.backdropToken).not.toBe("");
  expect(colors.celebrationShadow).not.toBe("");
  expect(colors.focusWidth).toBeGreaterThanOrEqual(2);
  expect(colors.cursorWidth).toBeGreaterThanOrEqual(1);
}

test("onboarding and the Settings page have no serious or critical axe violations", async ({
  page,
}) => {
  await page.goto("/");
  await assertNoSeriousOrCriticalAxeViolations(page);

  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.locator(".page-host")).toContainText(
    "Make room for the way you learn.",
  );
  await assertNoSeriousOrCriticalAxeViolations(page, ".page-host");
});

test("normal lessons and the mobile trail page have no serious or critical axe violations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await assertNoSeriousOrCriticalAxeViolations(page);

  await page.getByRole("button", { name: /Start learning/ }).click();
  await expect(page.locator(".app-body")).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page);

  const menu = page.getByRole("button", { name: "Open navigation" });
  if (await menu.isVisible().catch(() => false)) await menu.click();
  await page.getByRole("button", { name: "Trail Map", exact: true }).click();
  await expect(page.locator(".page-host")).toContainText("Trail Map");
  await assertNoSeriousOrCriticalAxeViolations(page);
});

test("all themes keep cursor position and semantic colors accessible", async ({
  page,
}) => {
  const completed = Object.fromEntries(
    Array.from({ length: 85 }, (_, index) => [
      index + 1,
      completion(
        index + 1,
        index === 84 ? referenceLevelEightyFive : undefined,
      ),
    ]),
  );
  completed[85].projectRevision = 1;
  await seedStorage(
    page,
    storedState({
      currentLevelId: 86,
      highestUnlockedLevelId: 86,
      completed,
      projectSnapshots: {
        85: {
          code: referenceLevelEightyFive,
          revision: 1,
          savedAt: FIXED_TIME,
        },
      },
    }),
  );
  await page.goto("/#level=86");

  const editor = page.locator(".cm-editor");
  const status = page.locator(".editor-position-status");
  await expect(status).toBeVisible();
  expect(
    await status.evaluate(
      (element) =>
        element.previousElementSibling?.querySelector(".cm-editor") !== null,
    ),
  ).toBe(true);
  const editorBox = await editor.boundingBox();
  const statusBox = await status.boundingBox();
  expect(statusBox.y).toBeGreaterThanOrEqual(
    editorBox.y + editorBox.height - 1,
  );

  const themeLabels = { dark: "Dark", light: "Light", decoder: "Blue-green" };
  for (const theme of ["dark", "light", "decoder"]) {
    await page.getByRole("button", { name: "Settings" }).click();
    await page.getByLabel(themeLabels[theme], { exact: true }).check();
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await assertNoSeriousOrCriticalAxeViolations(page);
    await renderConsoleStates(page);
    assertRenderedConsoleContrast(await readRenderedConsoleColors(page));
    const disabledControls = await readDisabledControlColors(page);
    assertDisabledControlContrast(disabledControls);
    const editorColors = await readRenderedEditorColors(page);

    await page.getByRole("button", { name: "Portfolio" }).click();
    await expect(page.locator(".portfolio-code")).toBeVisible();
    await assertNoSeriousOrCriticalAxeViolations(page, ".dialog-card");
    assertThemeContrast({ ...(await readThemeColors(page)), ...editorColors });
    await page.getByRole("button", { name: "Back to Learn" }).click();
  }
});

test("a normal lesson exposes one visible level heading followed by ordered lesson sections", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Start learning/ }).click();
  await expect(page.locator(".app-body")).toBeVisible();
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".lesson-header h2")).toHaveCount(1);
  await expect(page.locator(".lesson-header h2")).toHaveText(getLevel(1).title);
  const headings = await page.locator(".lesson-section > h3").allTextContents();
  expect(headings.length).toBeGreaterThan(0);
  expect(new Set(headings).size).toBe(headings.length);
});

test("Level 1 uses plain-language console labels and progressively reveals persisted hints", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Start learning/ }).click();
  await expect(page.locator(".app-body")).toBeVisible();

  const lesson = page.locator(".lesson-anatomy");
  await expect(lesson).toContainText("A variable is a name for a value");
  await expect(lesson).toContainText("Show a value in the output");
  await expect(lesson).not.toContainText(
    /string literal|stdout|stderr|AST|source validation|argument|executable statements/i,
  );

  await page.locator("button[data-stage='task']").click();
  const hints = page.locator(".lesson-section").filter({
    has: page.getByRole("heading", {
      name: "A nudge when you need one",
      exact: true,
    }),
  });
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
  await page.locator("button[data-stage='task']").click();
  await expect(hints.locator("li")).toHaveCount(3);
  await expect(
    hints.getByRole("button", { name: "All hints revealed" }),
  ).toBeDisabled();

  await page.locator("button[data-stage='task']").click();
  await expect(
    page.getByRole("region", { name: "Your program’s output" }),
  ).toBeVisible();
});

test("failure, success, and checkpoint feedback keep their accessible output contracts", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Start learning/ }).click();
  await waitForRuntime(page);
  await page.locator("button[data-stage='task']").click();

  await page
    .locator(".cm-content")
    .fill(
      'revenue = 1\ncosts = 2\nprofit = revenue - costs\nprint("Wrong answer")\n',
    );
  await page.getByRole("button", { name: /^Run( example| code)?$/ }).click();
  const failure = page.locator(".failure-feedback");
  await expect(failure).toBeVisible();
  await expect(failure).toContainText("Expected:");
  await expect(failure).toContainText("Actual:");
  await assertNoSeriousOrCriticalAxeViolations(page, ".failure-feedback");

  const editor = page.locator(".cm-content");
  await editor.fill(referenceLevelOne);
  await page.getByRole("button", { name: /^Run( example| code)?$/ }).click();
  await expect(page.locator(".success-feedback")).toBeVisible();
  await assertNoSeriousOrCriticalAxeViolations(page, ".success-feedback");

  const checkpointSeed = {
    ...buildProgressThrough(
      5,
      new Map(fixtures.map((fixture) => [fixture.levelId, fixture.reference])),
    ),
    drafts: {
      5: {
        code: referenceLevelFive,
        updatedAt: FIXED_TIME,
        baseSnapshot: null,
      },
    },
  };
  await page.evaluate(
    ({ key, value }) => localStorage.setItem(key, JSON.stringify(value)),
    { key: STORAGE_KEY, value: checkpointSeed },
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await waitForRuntime(page);
  const checkpointApp = new AppDriver(page);
  await checkpointApp.goToLevel(5);
  await checkpointApp.setEditorCode(referenceLevelFive);
  await checkpointApp.runCode();
  await expect(page.locator(".celebration-card")).toBeVisible();
  await expect(page.locator(".celebration-sparks")).toHaveCount(0);
  await assertNoSeriousOrCriticalAxeViolations(page, ".celebration-card");

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Full motion", { exact: true }).check();
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await expect(page.locator(".celebration-sparks")).toHaveCount(1);

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Reduced motion", { exact: true }).check();
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await expect(page.locator(".celebration-sparks")).toHaveCount(0);
});

test("keyboard flow reaches the mission, map, editor, feedback, dialogs, and next level", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seedStorage(
    page,
    buildProgressThrough(
      2,
      new Map(fixtures.map((fixture) => [fixture.levelId, fixture.reference])),
    ),
  );
  await page.goto("/");
  await waitForRuntime(page);
  const app = new AppDriver(page);
  await app.goToLevel(1);

  await page.getByRole("link", { name: "Skip to current mission" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const trailNav = page.getByRole("button", { name: "Trail Map", exact: true });
  await trailNav.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".page-host")).toContainText("Trail Map");
  if (await menu.isVisible().catch(() => false)) await menu.click();
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.locator("button[data-stage='task']").click();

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
    page.getByRole("button", { name: /^Run( example| code)?$/ }),
  ).toBeFocused();

  await editor.focus();
  await editor.press("ControlOrMeta+A");
  await editor.pressSequentially(
    'revenue = 1\ncosts = 2\nprofit = revenue - costs\nprint("Wrong answer")',
  );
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
  await expect(page.locator(".lesson-header h2")).toHaveText(getLevel(2).title);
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
  await editor.pressSequentially("{");
  await editor.pressSequentially("braced");
  await editor.pressSequentially("}");
  await editor.pressSequentially('"');
  await editor.pressSequentially("double");
  await editor.pressSequentially('"');
  await editor.pressSequentially("'");
  await editor.pressSequentially("single");
  await editor.pressSequentially("'");
  await expect(editor.locator(".cm-line")).toHaveText(
    "(value){braced}\"double\"'single'",
  );
});

test("long editor selections stay editable across the position strip boundary", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name.startsWith("mobile"),
    "This regression exercises physical-keyboard behavior.",
  );
  await seedStorage(page, storedState());
  await page.goto("/#level=1");

  const editor = page.locator(".cm-content");
  const editorLines = editor.locator(".cm-line");
  const positionStatus = page.locator(".editor-position-status");
  const documentText = "alpha\nbravo\ncharlie\ndelta\necho";
  const lineContents = () =>
    editorLines
      .allTextContents()
      .then((lines) => lines.map((line) => line.replaceAll("\u00a0", " ")));
  const replaceDocument = async () => {
    await editor.focus();
    await editor.press("ControlOrMeta+A");
    await page.keyboard.press("Backspace");
    await editor.pressSequentially(documentText);
    await expect
      .poll(lineContents)
      .toEqual(["alpha", "bravo", "charlie", "delta", "echo"]);
    await expect(positionStatus).toHaveText("Ln 5, Col 5");
  };
  const textCoordinate = (line, offset) =>
    line.evaluate((element, characterOffset) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      let remaining = characterOffset;
      let textNode = walker.nextNode();
      while (textNode && remaining > textNode.data.length) {
        remaining -= textNode.data.length;
        textNode = walker.nextNode();
      }
      if (!textNode) {
        throw new Error(`No text node at character offset ${characterOffset}`);
      }
      const range = document.createRange();
      range.setStart(textNode, remaining);
      range.collapse(true);
      const rectangle = range.getBoundingClientRect();
      return {
        x: rectangle.left,
        y: rectangle.top + rectangle.height / 2,
      };
    }, offset);

  await replaceDocument();
  const selectionStart = await textCoordinate(editorLines.first(), 2);
  const statusBox = await positionStatus.boundingBox();
  await page.mouse.move(selectionStart.x, selectionStart.y);
  await page.mouse.down();
  await page.mouse.move(
    statusBox.x + statusBox.width / 2,
    statusBox.y + statusBox.height / 2,
    { steps: 12 },
  );
  await page.mouse.move(
    statusBox.x + statusBox.width / 2,
    statusBox.y + statusBox.height + 8,
    { steps: 4 },
  );
  await page.mouse.up();

  const boundarySelection = await page.evaluate(() => {
    const statusStyle = getComputedStyle(
      document.querySelector(".editor-position-status"),
    );
    return {
      nativeSelection: getSelection()?.toString() ?? "",
      statusUserSelect: statusStyle.userSelect ?? statusStyle.webkitUserSelect,
    };
  });
  const selectionLayerCount = await page
    .locator(".cm-selectionBackground")
    .count();
  expect(selectionLayerCount).toBeGreaterThanOrEqual(3);
  expect(boundarySelection.nativeSelection).not.toContain("Ln 5, Col 5");
  expect(
    boundarySelection.statusUserSelect,
    `boundary selection: ${JSON.stringify({
      ...boundarySelection,
      selectionLayerCount,
    })}`,
  ).toBe("none");

  await page.keyboard.press("Backspace");
  await expect.poll(lineContents).toEqual(["al"]);
  await expect(positionStatus).toHaveText("Ln 1, Col 3");

  await replaceDocument();
  await editor.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  await expect.poll(lineContents).toEqual([""]);
  await expect(positionStatus).toHaveText("Ln 1, Col 1");
});

test("CodeMirror copies, cuts, and pastes exact multi-line documents through the system clipboard", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "System clipboard permissions are only supported by the Chromium desktop project.",
  );
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await seedStorage(page, storedState());
  await page.goto("/#level=1");

  const editor = page.locator(".cm-content");
  const editorLines = editor.locator(".cm-line");
  const positionStatus = page.locator(".editor-position-status");
  const documentText = "alpha\nbravo\ncharlie\ndelta\necho";
  const lineContents = () =>
    editorLines
      .allTextContents()
      .then((lines) => lines.map((line) => line.replaceAll("\u00a0", " ")));
  await editor.focus();
  await editor.press("ControlOrMeta+A");
  await page.keyboard.press("Backspace");
  await editor.pressSequentially(documentText);
  await expect
    .poll(lineContents)
    .toEqual(["alpha", "bravo", "charlie", "delta", "echo"]);
  await expect(positionStatus).toHaveText("Ln 5, Col 5");

  await editor.press("ControlOrMeta+A");
  await page.keyboard.press("ControlOrMeta+C");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(documentText);
  await expect
    .poll(lineContents)
    .toEqual(["alpha", "bravo", "charlie", "delta", "echo"]);
  await expect(positionStatus).toHaveText("Ln 5, Col 5");

  await page.keyboard.press("ControlOrMeta+X");
  await expect.poll(lineContents).toEqual([""]);
  await expect(positionStatus).toHaveText("Ln 1, Col 1");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(documentText);

  await page.keyboard.press("ControlOrMeta+V");
  await expect
    .poll(lineContents)
    .toEqual(["alpha", "bravo", "charlie", "delta", "echo"]);
  await expect(positionStatus).toHaveText("Ln 5, Col 5");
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
