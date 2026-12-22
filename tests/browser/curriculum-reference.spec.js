import { expect, test } from "@playwright/test";

import { getLevel, levels } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const referenceSolutions = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

test.describe.configure({ mode: "parallel" });

for (const first of [1, 41, 81, 121])
  test(`reference solutions pass missions ${first} to ${first + 39} in real Pyodide`, async ({
    page,
  }) => {
    test.setTimeout(300_000);
    const app = new AppDriver(page);
    await app.open({
      seedState: buildProgressThrough(first, referenceSolutions),
    });
    await app.waitForPython();

    for (let levelId = first; levelId < first + 40; levelId += 1) {
      const level = getLevel(levelId);
      const reference = referenceSolutions.get(levelId);
      await app.goToLevel(levelId);
      await app.setEditorCode(reference);
      const result = await app.runCode();
      const label = `${level.id}/${level.slug}: ${result.feedback} ${result.error}`;
      expect(result.status, label).toBe("passed");
      expect(result.feedback, label).toContain(
        `You earned ${level.reward.xp} tokens.`,
      );

      const progress = await app.readProgress();
      const completion = progress.completed[level.key];
      expect(completion.passingCode).toBe(reference);
      expect(completion.attemptsAtPass).toBe(1);
      expect(completion.xpAwarded).toBe(level.reward.xp);
      expect(progress.xp).toBe(
        levels.slice(0, levelId).reduce((sum, item) => sum + item.reward.xp, 0),
      );
    }
  });
