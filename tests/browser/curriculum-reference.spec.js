import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel, levels } from "../../src/curriculum/index.js";
import { AppDriver } from "./helpers/app-driver.js";

const referenceSolutions = new Map(
  await Promise.all(
    Array.from({ length: 100 }, async (_, index) => {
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

const expectedTotalXp = levels.reduce((sum, level) => sum + level.reward.xp, 0);

function failureSummary(level, status, kind, caseName, failureCode, message) {
  return `${level.id}/${level.slug} ${kind} ${caseName}: status=${status}, failureCode=${failureCode ?? "-"}, message=${message ?? "-"}`;
}

test("reference solutions pass all levels in real Pyodide", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await app.completeOnboarding();
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 60_000,
  });

  for (let levelId = 1; levelId <= levels.length; levelId += 1) {
    const level = getLevel(levelId);
    const reference = referenceSolutions.get(levelId);
    await app.goToLevel(levelId);
    await app.setEditorCode(reference);
    const result = await app.runCode();
    const failureCode = result.failureCode;
    const expectedXp = levels
      .slice(0, levelId)
      .reduce((sum, item) => sum + item.reward.xp, 0);

    expect(
      result.status,
      failureSummary(
        level,
        result.status,
        "reference",
        "reference",
        failureCode,
        result.feedback,
      ),
    ).toBe("passed");

    expect(
      result.feedback,
      `level ${level.id} first completion reward`,
    ).toContain(`${level.reward.xp} Trail Tokens earned`);

    const progress = await app.readProgress();
    const completion = progress?.completed?.[levelId] ?? null;
    expect(completion).not.toBeNull();
    expect(completion.passingCode).toBe(reference);
    expect(completion.attemptsAtPass).toBe(1);
    expect(completion.xpAwarded).toBe(level.reward.xp);
    expect(progress.xp).toBe(expectedXp);
  }

  const finalProgress = await app.readProgress();
  expect(finalProgress.xp).toBe(expectedTotalXp);
  expect(finalProgress.highestUnlockedLevelId).toBe(levels.length);
});
