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
    seedState: buildProgressThrough(10, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(11);
  await app.setEditorCode(referenceSolutions.get(11));

  const result = await app.runCode({ inputAnswers: ["Ada"] });

  await expect(page.locator(".input-transcript")).toContainText("Answer: Ada");
  await expect(app.consoleStdout).toHaveText("Hello, Ada");
  expect(result.status).toBe("passed");
});

test("collects two Level 18 answers in order without moving navigation", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(17, referenceSolutions),
    clearStorage: true,
  });
  await app.goToLevel(18);
  await app.setEditorCode(referenceSolutions.get(18));

  const result = await app.runCode({ inputAnswers: ["Noa", "18"] });

  await expect(page.locator(".input-transcript")).toContainText("Answer: Noa");
  await expect(page.locator(".input-transcript")).toContainText("Answer: 18");
  await expect(app.consoleStdout).toHaveText("Noa: explorer");
  await expect(page.getByRole("button", { name: "Previous" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  expect(result.status).toBe("passed");
  expect(getLevel(18).kind).toBe("checkpoint");
});
