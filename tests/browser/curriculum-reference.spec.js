import { expect, test } from "@playwright/test";

import { getLevel, levels } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";

const referenceSolutions = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

const expectedTotalXp = levels.reduce((sum, level) => sum + level.reward.xp, 0);

function failureSummary(level, status, kind, caseName, failureCode, message) {
  return `${level.id}/${level.slug} ${kind} ${caseName}: status=${status}, failureCode=${failureCode ?? "-"}, message=${message ?? "-"}`;
}

test("reference solutions pass all levels in real Pyodide", async ({
  page,
}) => {
  test.setTimeout(900_000);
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
    const completion = progress?.completed?.[level.key] ?? null;
    expect(completion).not.toBeNull();
    expect(completion.passingCode).toBe(reference);
    expect(completion.attemptsAtPass).toBe(1);
    expect(completion.xpAwarded).toBe(level.reward.xp);
    expect(progress.xp).toBe(expectedXp);
  }

  const finalProgress = await app.readProgress();
  expect(finalProgress.xp).toBe(expectedTotalXp);
  expect(finalProgress.currentLessonKey).toBe(getLevel(levels.length).key);
});
