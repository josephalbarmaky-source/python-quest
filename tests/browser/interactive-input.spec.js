import { expect, test } from "@playwright/test";

import { getLevel, levels } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const referenceSolutions = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

async function openAt(page, levelId) {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(levelId, referenceSolutions),
  });
  await app.waitForPython();
  await app.goToLevel(levelId);
  return app;
}

test("the sample input is filled in, and can be changed and put back", async ({
  page,
}) => {
  const app = await openAt(page, 11);
  const { sample } = getLevel(11).challenge;
  await expect(app.programInput).toHaveValue(sample.inputs.join("\n"));

  await app.setEditorCode('text = input("Say something: ")\nprint(text * 2)');
  const typed = await app.runCode({ inputAnswers: ["ab"] });
  expect(typed.stdout).toBe("abab");
  // The prompt is shown, but it is not part of the graded output.
  await expect(page.locator(".result-prompts")).toHaveText("Say something: ab");
  await expect(page.locator(".expected-column")).toContainText(
    "For the sample input",
  );

  await page.getByRole("button", { name: "Use the sample" }).click();
  await expect(app.programInput).toHaveValue(sample.inputs.join("\n"));
});

test("a right answer passes with the learner's own input too", async ({
  page,
}) => {
  const app = await openAt(page, 18);
  await app.setEditorCode(referenceSolutions.get(18));
  const answers = getLevel(18).challenge.sample.inputs;
  expect(answers).toHaveLength(2);
  const result = await app.runCode({ inputAnswers: [...answers].reverse() });
  expect(result.status).toBe("passed");
});

test("asking for too much input is explained in plain words", async ({
  page,
}) => {
  const app = await openAt(page, 11);
  await app.setEditorCode("while True:\n    input()");
  const result = await app.runCode();
  expect(result.status).toBe("failed");
  expect(result.feedback).toContain("Count your input() calls.");
  expect(result.error).toContain("EOFError");
});

test("missions without input() do not show an input box", async ({ page }) => {
  const app = await openAt(page, 5);
  const without = levels.find(
    ({ id, challenge }) => id <= 5 && !challenge.sample.inputs.length,
  );
  await app.goToLevel(without.id);
  await expect(app.programInput).toBeHidden();
});
