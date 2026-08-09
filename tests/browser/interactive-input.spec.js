import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";
import { AppDriver } from "./helpers/app-driver.js";

const referenceSolutions = new Map(
  await Promise.all(
    Array.from({ length: 18 }, async (_, index) => {
      const levelId = index + 1;
      const code = await readFile(
        new URL(
          `../fixtures/v2/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      );
      return [levelId, code];
    }),
  ),
);

test("runs learner-entered answers while grading Level 11 with its fixture", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(11, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(11);
  await app.setEditorCode(referenceSolutions.get(11));

  const result = await app.runCode({ inputAnswers: ["Ada"] });

  await expect(page.locator(".input-row")).toContainText(
    "Prompt: What is your name? Answer: Ada",
  );
  await expect(app.consoleStdout).toHaveText("Hello, Ada");
  expect(result.status).toBe("passed");
});

test("collects two Level 18 answers in order without moving navigation", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(18, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(18);
  await app.setEditorCode(referenceSolutions.get(18));

  const result = await app.runCode({ inputAnswers: ["Noa", "18"] });

  const transcriptRows = page.locator(".input-row");
  await expect(transcriptRows).toHaveCount(2);
  await expect(transcriptRows.nth(0)).toContainText(
    "Prompt: What is your name? Answer: Noa",
  );
  await expect(transcriptRows.nth(1)).toContainText(
    "Prompt: How old are you? Answer: 18",
  );
  await expect(app.consoleStdout).toHaveText("Noa: explorer");
  await expect(page.getByRole("button", { name: "Previous" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  expect(result.status).toBe("passed");
  expect(getLevel(18).kind).toBe("checkpoint");
});

test("labels Level 18 inputs from assignment names and keeps prompts, focus, cancellation, and transcript", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(18, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(18);
  await app.setEditorCode(referenceSolutions.get(18));

  await app.runButton.click();
  const dialog = page.getByRole("dialog", {
    name: "Your program is waiting for input",
  });
  const name = dialog.getByRole("textbox", { name: "Name", exact: true });
  const age = dialog.getByRole("textbox", { name: "Age", exact: true });
  await expect(name).toBeFocused();
  await expect(age).toBeVisible();
  await expect(
    dialog.getByText("What is your name?", { exact: true }),
  ).toBeVisible();
  await expect(
    dialog.getByText("How old are you?", { exact: true }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(app.runButton).toBeFocused();

  const result = await app.runCode({ inputAnswers: ["Noa", "18"] });
  await expect(page.locator(".input-row")).toHaveText([
    "Prompt: What is your name? Answer: Noa",
    "Prompt: How old are you? Answer: 18",
  ]);
  expect(result.status).toBe("passed");
});

test("keeps prompted previews, ordered transcripts, and authored fixtures for every input lesson", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const cases = [
    {
      levelId: 11,
      answers: ["Ada"],
      prompts: ["What is your name? "],
      preview: "Hello, Ada",
    },
    {
      levelId: 12,
      answers: ["Ada"],
      prompts: ["What is your name? "],
      preview: "Ada is the navigator at Pine",
    },
    {
      levelId: 13,
      answers: ["8"],
      prompts: ["How many trail tokens? "],
      preview: "9",
    },
    {
      levelId: 14,
      answers: ["lamp"],
      prompts: ["Which trail word? "],
      preview: "False",
    },
    {
      levelId: 15,
      answers: ["20", "yes"],
      prompts: ["How old are you? ", "Do you have a pass? "],
      preview: "True\nFalse",
    },
    {
      levelId: 16,
      answers: ["no"],
      prompts: ["Are you ready? "],
      preview: "Closed",
    },
    {
      levelId: 17,
      answers: ["10"],
      prompts: ["What is your score? "],
      preview: "high",
    },
    {
      levelId: 18,
      answers: ["Noa", "18"],
      prompts: ["What is your name? ", "How old are you? "],
      preview: "Noa: explorer",
    },
  ];

  for (const scenario of cases) {
    const app = new AppDriver(page);
    await app.open({
      seedState: buildProgressThrough(scenario.levelId, referenceSolutions),
      clearStorage: true,
    });
    await app.goToLevel(scenario.levelId);
    await app.setEditorCode(referenceSolutions.get(scenario.levelId));

    const result = await app.runCode({ inputAnswers: scenario.answers });

    const rows = page.locator(".input-row");
    await expect(rows).toHaveCount(scenario.answers.length);
    for (const [index, answer] of scenario.answers.entries()) {
      await expect(rows.nth(index)).toContainText(
        `Prompt: ${scenario.prompts[index]}Answer: ${answer}`,
      );
    }
    await expect(app.consoleStdout).toHaveText(scenario.preview);
    await expect(page.getByRole("button", { name: "Previous" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
    expect(result.status).toBe("passed");
  }
});
