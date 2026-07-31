import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { levels } from "../../src/curriculum/index.js";
import {
  buildProgressThrough,
  failureSummary,
  normalizeStdout,
  primaryFailureCode,
  resolveStarterCode,
  runCodeWithPolicy,
} from "./helpers/curriculum-test-utils.js";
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

const BLOCKED_STARTER_FAILURES = new Set([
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

test("all declared examples execute in real Pyodide and produce exact output", async ({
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

  for (const level of levels) {
    await app.goToLevel(level.id);
    const result = await runCodeWithPolicy(page, {
      levelId: level.id,
      code: level.lesson.example.code,
      sourceRequirements: false,
      visibleOnly: true,
      forExample: true,
    });
    const status = result.status ?? result.thrown?.status;
    const failureCode = primaryFailureCode(result);
    const summary = failureSummary(
      level,
      status,
      "example",
      "visible",
      failureCode,
      result.message ?? result.grading?.failureCode,
    );

    expect(result.thrown, summary).toBeUndefined();
    if (level.lesson.example.stderr) {
      expect(status, summary).toBe("error");
      expect(result.grading?.failureCode, summary).toBe("runtime_exception");
      expect(result.visible?.error?.type, summary).toBe("TypeError");
      expect(result.visible?.stderr, summary).toContain(
        level.lesson.example.stderr,
      );
      continue;
    }
    expect(status, summary).toBe("passed");
    expect(result.grading, summary).toMatchObject({
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
    });
    expect(result.visible?.stdout, summary).toBe(
      normalizeStdout(level.lesson.example.stdout ?? ""),
    );
  }
});

test("resolved starters fail with authored challenge feedback and do not unlock from failure", async ({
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

  for (const level of levels) {
    await app.goToLevel(level.id);
    const starterCode = resolveStarterCode(level, referenceSolutions);
    await app.setEditorCode(starterCode);

    const prior = await app.readProgress();
    const priorUnlocked = prior?.highestUnlockedLevelId;
    const priorXp = prior?.xp;
    const result = await app.runCode();
    const failureCode = result.failureCode;
    const runSummary = failureSummary(
      level,
      result.status,
      "starter",
      "starter",
      failureCode,
      result.feedback || result.error,
    );

    expect(result.status, runSummary).toBe("failed");
    expect(failureCode, runSummary).toBeTruthy();
    expect(BLOCKED_STARTER_FAILURES, runSummary).not.toContain(failureCode);

    const current = await app.readProgress();
    expect(current.completed?.[level.id], runSummary).toEqual(
      prior.completed?.[level.id],
    );
    expect(current.highestUnlockedLevelId, runSummary).toBe(priorUnlocked);
    expect(current.xp, runSummary).toBe(priorXp);
  }
});
