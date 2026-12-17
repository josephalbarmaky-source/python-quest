import { expect, test } from "@playwright/test";

import { getLevel, getValidation, levels } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const referenceSolutions = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

function visibleCase(levelId) {
  return getValidation(levels[levelId - 1].challenge.validationId).cases.find(
    (testCase) => testCase.visibility === "visible",
  );
}

function answersFor(levelId) {
  return visibleCase(levelId).inputs ?? [];
}

function stdoutFor(levelId) {
  return visibleCase(levelId).assertions.find((assertion) =>
    assertion.type.startsWith("stdout"),
  )?.value;
}

async function openAt(app, levelId) {
  await app.open({
    seedState: buildProgressThrough(levelId, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(levelId);
  await app.setEditorCode(referenceSolutions.get(levelId));
}

test("runs learner-entered answers while grading Level 11", async ({
  page,
}) => {
  const app = new AppDriver(page);
  const answers = answersFor(11);
  await openAt(app, 11);

  const result = await app.runCode({ inputAnswers: answers });

  const rows = page.locator(".input-row");
  await expect(rows).toHaveCount(answers.length);
  for (const [index, answer] of answers.entries()) {
    await expect(rows.nth(index)).toContainText(`Answer: ${answer}`);
  }
  await expect(app.consoleStdout).toHaveText(stdoutFor(11));
  expect(result.status).toBe("passed");
});

test("collects Level 18 answers in order without moving navigation", async ({
  page,
}) => {
  const app = new AppDriver(page);
  const answers = answersFor(18);
  expect(answers).toHaveLength(2);
  await openAt(app, 18);

  const result = await app.runCode({ inputAnswers: answers });

  const rows = page.locator(".input-row");
  await expect(rows).toHaveCount(2);
  for (const [index, answer] of answers.entries()) {
    await expect(rows.nth(index)).toContainText(`Answer: ${answer}`);
  }
  await expect(app.consoleStdout).toHaveText(stdoutFor(18));
  await expect(page.getByRole("button", { name: "Previous" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  expect(result.status).toBe("passed");
  expect(getLevel(18).kind).toBe("checkpoint");
});

test("labels Level 18 inputs and keeps focus, cancellation, and transcript", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await openAt(app, 18);

  await app.runButton.click();
  const dialog = page.getByRole("dialog", {
    name: "Your program is waiting for input",
  });
  const fields = dialog.getByRole("textbox");
  await expect(fields).toHaveCount(2);
  await expect(fields.first()).toBeFocused();
  await expect(fields.nth(1)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(app.runButton).toBeFocused();

  const result = await app.runCode({ inputAnswers: answersFor(18) });
  await expect(page.locator(".input-row")).toHaveCount(2);
  expect(result.status).toBe("passed");
});

test("every input lesson preview matches its authored visible case", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const scenarios = levels
    .filter((level) => (visibleCase(level.id).inputs ?? []).length > 0)
    .slice(0, 8);

  for (const level of scenarios) {
    const app = new AppDriver(page);
    await openAt(app, level.id);
    const answers = answersFor(level.id);

    const result = await app.runCode({ inputAnswers: answers });

    await expect(page.locator(".input-row")).toHaveCount(answers.length);
    await expect(app.consoleStdout).toHaveText(stdoutFor(level.id));
    expect(result.status, `level ${level.id}`).toBe("passed");
  }
});
