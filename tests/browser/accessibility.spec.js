import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const references = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

// Includes the colour contrast of every piece of text on the screen.
async function expectAccessible(page, label) {
  await page.waitForTimeout(150);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations
      .filter(({ impact }) => ["serious", "critical"].includes(impact))
      .map(({ id, nodes }) => [
        id,
        nodes.slice(0, 5).map((node) => [node.target, node.failureSummary]),
      ]),
    label,
  ).toEqual([]);
}

async function openTask(page, level = 1) {
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(level, references) });
  await app.goToLevel(level);
  return app;
}

test.describe.configure({ mode: "parallel" });

for (const theme of ["dark", "light", "decoder"])
  test(`every screen passes the accessibility check in the ${theme} theme`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const app = new AppDriver(page);
    await app.open({
      seedState: {
        ...buildProgressThrough(86, references),
        settings: { theme, motion: "reduced", fontScale: "normal" },
      },
    });
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const name of [
      "home",
      "trail",
      "shelf",
      "notes",
      "mastery",
      "portfolio",
      "settings",
    ]) {
      await page.goto(`/#/${name}`);
      await expect(page.locator(`.page-${name}`)).toBeVisible();
      await expectAccessible(page, name);
    }
    await app.waitForPython();
    await app.goToLevel(21, "learn");
    await expectAccessible(page, "example");
    await app.goToStage("task");
    await app.showPane("mission");
    await app.showHint();
    await expectAccessible(page, "task with a hint");
    await app.showPane("code");
    await app.setEditorCode('print("wrong")');
    await app.runCode();
    await app.showPane("output");
    await expectAccessible(page, "wrong answer");
    await app.showPane("code");
    await app.setEditorCode("print(missing)");
    await app.runCode();
    await app.showPane("output");
    await expectAccessible(page, "Python error");
    await app.showPane("code");
    await app.setEditorCode(references.get(21));
    expect((await app.runCode()).status).toBe("passed");
    await app.showPane("output");
    await expectAccessible(page, "right answer");
  });

test("a first visit and the phone menu pass the accessibility check", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const app = new AppDriver(page);
  await app.open();
  await expectAccessible(page, "first visit");
  const more = page.getByRole("button", { name: "More", exact: true });
  await more.click();
  await expectAccessible(page, "menu");
  await more.click();
  await app.startCourse();
  await app.waitForPython();
  await expectAccessible(page, "phone example");
  await app.goToStage("task");
  await expectAccessible(page, "phone task");
  await app.setEditorCode("print(1)");
  await expectAccessible(page, "phone typing");
  await app.runButton.click();
  await expect(app.feedbackHost).toHaveAttribute("data-status", "failed");
  await expectAccessible(page, "phone result");
});

test("a mission has one main heading and plain wording", async ({ page }) => {
  const app = await openTask(page);
  await expect(page.locator("h1:visible")).toHaveCount(1);
  await expect(app.missionTitle).toHaveText(getLevel(1).title);
  await expect(page.locator(".app-body")).not.toContainText(
    /string literal|stdout|stderr|\bAST\b|source validation|executable statements/i,
  );
});

test("hints open one at a time from the keyboard and are remembered", async ({
  page,
}) => {
  const app = await openTask(page);
  const phone = await app.isPhone();
  const reveal = phone
    ? page.locator(".tool-button", { hasText: "Hint" })
    : page.locator("[data-action='show-hint']");
  const card = page.locator(".hint-card");
  await expect(card).toHaveCount(0);
  await reveal.focus();
  await page.keyboard.press("Enter");
  await expect(card).toContainText("Hint 1 of 3");
  await expect(reveal).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(card).toContainText("Hint 3 of 3");
  if (!phone) await expect(reveal).toBeHidden();
  await page.reload();
  await app.goToLevel(1);
  await expect(card).toContainText("Hint 3 of 3");
  await card.getByRole("button", { name: "Previous hint" }).click();
  await expect(card).toContainText("Hint 2 of 3");
});

test("the whole mission can be done from the keyboard", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith("mobile"), "Needs a keyboard");
  const app = await openTask(page, 2);
  await app.waitForPython();
  await app.goToLevel(1);
  const skip = page.getByRole("link", { name: "Skip to the main area" });
  await skip.focus();
  const box = await skip.boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(0);
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  await app.editor.focus();
  await app.editor.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  await page.keyboard.press("Tab");
  await expect(app.editor.locator(".cm-line").first()).toHaveText(/^\s{4}$/);
  await page.keyboard.press("Control+m");
  await expect(page.locator(".tab-mode-status")).not.toBeEmpty();
  await page.keyboard.press("Tab");
  await expect(app.editor).not.toBeFocused();

  await app.setEditorCode('print("Wrong answer")');
  await page.keyboard.press("ControlOrMeta+Enter");
  await expect(app.feedbackHost).toHaveAttribute("data-status", "failed");

  await app.resetButton.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Reset your code?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(app.resetButton).toBeFocused();

  await app.nextButton.focus();
  await page.keyboard.press("Enter");
  await expect(app.missionTitle).toHaveText(getLevel(2).title);
});

test("the phone menu keeps focus inside until it closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const app = await openTask(page);
  await app.showPane("mission");
  await page.locator(".home-link").click();
  const menu = page.getByRole("button", { name: "More", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  for (let i = 0; i < 12; i += 1) await page.keyboard.press("Tab");
  expect(
    await page.evaluate(
      () => document.activeElement.closest("#main-content") === null,
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("CodeMirror uses Python indentation and types through paired delimiters", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name.startsWith("mobile"),
    "This regression exercises physical-keyboard behavior.",
  );
  await openTask(page);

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
  await openTask(page);

  const editor = page.locator(".cm-content");
  const editorLines = editor.locator(".cm-line");
  const positionStatus = page.locator(
    ".status-bar .editor-only:not(.tab-mode-status)",
  );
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
      document.querySelector(".status-bar .editor-only:not(.tab-mode-status)"),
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
  await openTask(page);

  const editor = page.locator(".cm-content");
  const editorLines = editor.locator(".cm-line");
  const positionStatus = page.locator(
    ".status-bar .editor-only:not(.tab-mode-status)",
  );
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
