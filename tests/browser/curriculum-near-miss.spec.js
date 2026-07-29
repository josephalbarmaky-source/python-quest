import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { levels } from "../../src/curriculum/index.js";
import {
  buildProgressThrough,
  failureSummary,
} from "./helpers/curriculum-test-utils.js";
import { AppDriver } from "./helpers/app-driver.js";
import { nearMisses as unit01NearMisses } from "../fixtures/near-misses/unit-01.js";
import { nearMisses as unit02NearMisses } from "../fixtures/near-misses/unit-02.js";
import { nearMisses as unit03NearMisses } from "../fixtures/near-misses/unit-03.js";
import { nearMisses as unit04NearMisses } from "../fixtures/near-misses/unit-04.js";
import { nearMisses as unit05NearMisses } from "../fixtures/near-misses/unit-05.js";
import { nearMisses as unit06NearMisses } from "../fixtures/near-misses/unit-06.js";
import { nearMisses as unit07NearMisses } from "../fixtures/near-misses/unit-07.js";
import { nearMisses as unit08NearMisses } from "../fixtures/near-misses/unit-08.js";
import { nearMisses as unit09NearMisses } from "../fixtures/near-misses/unit-09.js";
import { nearMisses as unit10NearMisses } from "../fixtures/near-misses/unit-10.js";

const referenceSolutions = new Map(
  await Promise.all(
    Array.from({ length: 50 }, async (_, index) => {
      const levelId = index + 1;
      const code = await readFile(
        new URL(
          `../fixtures/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      );
      return [levelId, code];
    }),
  ),
);

const allNearMisses = [
  ...unit01NearMisses,
  ...unit02NearMisses,
  ...unit03NearMisses,
  ...unit04NearMisses,
  ...unit05NearMisses,
  ...unit06NearMisses,
  ...unit07NearMisses,
  ...unit08NearMisses,
  ...unit09NearMisses,
  ...unit10NearMisses,
];

const byLevel = new Map();
for (const miss of allNearMisses) {
  const list = byLevel.get(miss.levelId) ?? [];
  list.push(miss);
  byLevel.set(miss.levelId, list);
}

const UNAUTHORED_FAILURE_CODES = new Set([
  "syntax_error",
  "future_concept",
  "unsafe_capability",
  "runtime_exception",
  "output_limit",
  "harness_error",
  "timeout",
  "stopped",
  "unavailable",
  "unknown",
]);

test("every near miss fails with non-policy/runtime failure and does not unlock", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(50, referenceSolutions),
    clearStorage: true,
  });
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 60_000,
  });

  for (const miss of allNearMisses) {
    const level = levels[miss.levelId - 1];
    await app.goToLevel(level.id);
    await app.setEditorCode(miss.code);
    const prior = await app.readProgress();
    const priorUnlocked = prior?.highestUnlockedLevelId;
    const priorXp = prior?.xp;
    const result = await app.runCode();
    const failureCode = result.failureCode;

    const summary = failureSummary(
      level,
      result.status,
      "near-miss",
      miss.caseId ?? miss.expectedFailure,
      failureCode,
      result.feedback || result.error,
    );

    expect(result.status, summary).toBe("failed");
    expect(failureCode, summary).toBeTruthy();
    expect(UNAUTHORED_FAILURE_CODES, summary).not.toContain(failureCode);
    expect(failureCode, summary).toBe(miss.expectedFailure);

    const current = await app.readProgress();
    expect(current.highestUnlockedLevelId, summary).toBe(priorUnlocked);
    expect(current.xp, summary).toBe(priorXp);
    expect(current.completed?.[level.id], summary).toEqual(
      prior?.completed?.[level.id],
    );
  }
});

test("near miss coverage includes all levels and required checkpoint density", async () => {
  expect(allNearMisses).toHaveLength(89);
  expect(
    new Set(allNearMisses.map(({ levelId, caseId }) => `${levelId}/${caseId}`))
      .size,
  ).toBe(allNearMisses.length);

  for (const level of levels) {
    const count = byLevel.get(level.id)?.length ?? 0;
    const minimum =
      level.kind === "checkpoint" || level.kind === "final" ? 3 : 1;
    expect(count, `level ${level.id}/${level.slug}`).toBeGreaterThanOrEqual(
      minimum,
    );
  }
  for (const levelId of [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]) {
    const level = levels[levelId - 1];
    const misses = byLevel.get(levelId) ?? [];
    const hasExpected = misses.length >= 3;
    expect(hasExpected, `${level.id}/${level.slug}`).toBe(true);
  }
});
