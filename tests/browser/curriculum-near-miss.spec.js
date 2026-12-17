import { expect, test } from "@playwright/test";

import { getLevel, levels } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import {
  buildProgressThrough,
  failureSummary,
} from "./helpers/curriculum-test-utils.js";

const referenceSolutions = new Map(
  fixtures.map((fixture) => [fixture.levelId, fixture.reference]),
);

// A near miss may fail at the policy or runtime layer, but never because the
// harness itself broke.
const HARNESS_FAILURE_CODES = new Set([
  "harness_error",
  "timeout",
  "stopped",
  "unavailable",
  "unknown",
]);

const AUTHORED_MISTAKE_FAILURES = new Set([
  "visible_mismatch",
  "hidden_mismatch",
  "missing_requirement",
  "future_concept",
  "runtime_exception",
]);

const fixtureMisses = fixtures
  .filter((fixture) => String(fixture.mistake ?? "").trim())
  .map((fixture) => ({
    levelId: fixture.levelId,
    code: fixture.mistake,
    caseId: "authored-mistake",
    expectedFailures: [
      "visible_mismatch",
      "hidden_mismatch",
      "missing_requirement",
    ],
  }));

const missCountByLevel = new Map();
for (const { levelId } of fixtureMisses) {
  missCountByLevel.set(levelId, (missCountByLevel.get(levelId) ?? 0) + 1);
}

const generatedMisses = levels.flatMap((level) => {
  const minimum = level.kind === "checkpoint" || level.kind === "final" ? 3 : 1;
  const count = Math.max(0, minimum - (missCountByLevel.get(level.id) ?? 0));
  return Array.from({ length: count }, (_, index) => ({
    levelId: level.id,
    code: `# Deliberately wrong output near miss ${index + 1}\nprint("not the expected result")`,
    caseId: `generated-output-mismatch-${index + 1}`,
    expectedFailures: [
      "visible_mismatch",
      "hidden_mismatch",
      "missing_requirement",
    ],
  }));
});

const allMisses = [...fixtureMisses, ...generatedMisses];

test("every near miss fails without a harness failure and does not unlock", async ({
  page,
}) => {
  test.setTimeout(900_000);
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(levels.length, referenceSolutions),
    clearStorage: true,
  });
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 60_000,
  });

  for (const miss of allMisses) {
    const level = getLevel(miss.levelId);
    await app.goToLevel(level.id);
    await app.setEditorCode(miss.code);
    const prior = await app.readProgress();
    const result = await app.runCode();

    const summary = failureSummary(
      level,
      result.status,
      "near-miss",
      miss.caseId,
      result.failureCode,
      result.feedback || result.error,
    );

    expect(result.status, summary).toBe("failed");
    expect(result.failureCode, summary).toBeTruthy();
    expect(HARNESS_FAILURE_CODES, summary).not.toContain(result.failureCode);
    if (miss.caseId === "authored-mistake") {
      expect(AUTHORED_MISTAKE_FAILURES, summary).toContain(result.failureCode);
    } else {
      expect(miss.expectedFailures, summary).toContain(result.failureCode);
    }

    const current = await app.readProgress();
    expect(current.xp, summary).toBe(prior.xp);
    expect(current.completed?.[level.key], summary).toEqual(
      prior?.completed?.[level.key],
    );
  }
});

test("input-lesson mistakes reach fixture grading and miss only output", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: buildProgressThrough(levels.length, referenceSolutions),
    clearStorage: true,
  });
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 60_000,
  });

  const early = fixtureMisses.filter(
    ({ levelId }) => levelId >= 11 && levelId <= 18,
  );
  expect(early.length).toBeGreaterThan(0);
  for (const miss of early) {
    await app.goToLevel(miss.levelId);
    await app.setEditorCode(miss.code);
    const result = await app.runCode();
    expect(result.failureCode, `level ${miss.levelId}`).toMatch(
      /^(visible|hidden)_mismatch$/,
    );
  }
});

test("near miss coverage includes all levels and required checkpoint density", () => {
  for (const level of levels) {
    const count = allMisses.filter((miss) => miss.levelId === level.id).length;
    const minimum =
      level.kind === "checkpoint" || level.kind === "final" ? 3 : 1;
    expect(count, `level ${level.id}/${level.slug}`).toBeGreaterThanOrEqual(
      minimum,
    );
  }
});
