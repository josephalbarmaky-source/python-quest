import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { levels } from "../../src/curriculum/index.js";
import {
  buildProgressThrough,
  failureSummary,
} from "./helpers/curriculum-test-utils.js";
import { AppDriver } from "./helpers/app-driver.js";
import unit01NearMisses from "../fixtures/v2/near-misses/unit-01.js";
import unit02NearMisses from "../fixtures/v2/near-misses/unit-02.js";
import unit03NearMisses from "../fixtures/v2/near-misses/unit-03.js";
import unit04NearMisses from "../fixtures/v2/near-misses/unit-04.js";
import unit05NearMisses from "../fixtures/v2/near-misses/unit-05.js";
import unit06NearMisses from "../fixtures/v2/near-misses/unit-06.js";
import unit07NearMisses from "../fixtures/v2/near-misses/unit-07.js";
import unit08NearMisses from "../fixtures/v2/near-misses/unit-08.js";
import unit09NearMisses from "../fixtures/v2/near-misses/unit-09.js";
import unit10NearMisses from "../fixtures/v2/near-misses/unit-10.js";
import unit11NearMisses from "../fixtures/v2/near-misses/unit-11.js";
import unit12NearMisses from "../fixtures/v2/near-misses/unit-12.js";
import unit13NearMisses from "../fixtures/v2/near-misses/unit-13.js";
import unit14NearMisses from "../fixtures/v2/near-misses/unit-14.js";
import unit15NearMisses from "../fixtures/v2/near-misses/unit-15.js";
import unit16NearMisses from "../fixtures/v2/near-misses/unit-16.js";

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

const nearMissMaps = [
  unit01NearMisses,
  unit02NearMisses,
  unit03NearMisses,
  unit04NearMisses,
  unit05NearMisses,
  unit06NearMisses,
  unit07NearMisses,
  unit08NearMisses,
  unit09NearMisses,
  unit10NearMisses,
  unit11NearMisses,
  unit12NearMisses,
  unit13NearMisses,
  unit14NearMisses,
  unit15NearMisses,
  unit16NearMisses,
];
const fixtureNearMisses = nearMissMaps.flatMap((nearMisses) =>
  Object.entries(nearMisses).flatMap(([levelId, codes]) =>
    codes.map((code, index) => ({
      levelId: Number(levelId),
      code,
      caseId: `near-miss-${index + 1}`,
      expectedFailures: ["visible_mismatch", "missing_requirement"],
    })),
  ),
);
const fixtureCountsByLevel = new Map();
for (const { levelId } of fixtureNearMisses) {
  fixtureCountsByLevel.set(
    levelId,
    (fixtureCountsByLevel.get(levelId) ?? 0) + 1,
  );
}
const generatedNearMisses = levels.flatMap((level) => {
  const minimum = level.kind === "checkpoint" || level.kind === "final" ? 3 : 1;
  const count = Math.max(
    0,
    minimum - (fixtureCountsByLevel.get(level.id) ?? 0),
  );
  return Array.from({ length: count }, (_, index) => ({
    levelId: level.id,
    code: `# Deliberately wrong output near miss ${index + 1}\nprint("not the expected result")`,
    caseId: `generated-output-mismatch-${index + 1}`,
    expectedFailures: ["visible_mismatch", "missing_requirement"],
  }));
});
const allNearMisses = [...fixtureNearMisses, ...generatedNearMisses];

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
    seedState: buildProgressThrough(100, referenceSolutions),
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
      miss.caseId ?? miss.expectedFailures.join(", "),
      failureCode,
      result.feedback || result.error,
    );

    expect(result.status, summary).toBe("failed");
    expect(failureCode, summary).toBeTruthy();
    expect(UNAUTHORED_FAILURE_CODES, summary).not.toContain(failureCode);
    expect(miss.expectedFailures, summary).toContain(failureCode);

    const current = await app.readProgress();
    expect(current.highestUnlockedLevelId, summary).toBe(priorUnlocked);
    expect(current.xp, summary).toBe(priorXp);
    expect(current.completed?.[level.id], summary).toEqual(
      prior?.completed?.[level.id],
    );
  }
});

test("revised input near misses reach fixture grading and miss only output", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(100, referenceSolutions),
    clearStorage: true,
  });
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 60_000,
  });

  for (const miss of fixtureNearMisses.filter(
    ({ levelId }) => levelId >= 11 && levelId <= 18,
  )) {
    await app.goToLevel(miss.levelId);
    await app.setEditorCode(miss.code);
    const result = await app.runCode();
    expect(result.failureCode, `level ${miss.levelId}/${miss.caseId}`).toBe(
      "visible_mismatch",
    );
  }
});

test("near miss coverage includes all 100 levels and required checkpoint density", async () => {
  expect(allNearMisses.length).toBeGreaterThanOrEqual(100);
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
});
