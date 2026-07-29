import { describe, expect, test } from "vitest";

import { levels } from "../../src/curriculum/index.js";
import {
  PROGRESS_STORAGE_KEY,
  loadProgress,
  recomputeRewards,
  repairProgress,
  saveProgress,
} from "../../src/persistence/progress-store.js";
import { migrateProgress } from "../../src/persistence/migrations.js";

const TIME = "2026-07-28T10:00:00.000Z";

function completion(levelId, overrides = {}) {
  const level = levels[levelId - 1];
  return {
    passedAt: TIME,
    attemptsAtPass: 1,
    hintsUsed: 0,
    xpAwarded: level.reward.xp,
    passingCode: `# level ${levelId}\n`,
    projectRevision: levelId >= 46 ? 1 : null,
    ...overrides,
  };
}

function rawProgress(overrides = {}) {
  return {
    schemaVersion: 1,
    onboardingComplete: true,
    currentLevelId: 2,
    highestUnlockedLevelId: 2,
    completed: { 1: completion(1) },
    drafts: {
      1: { code: "current editable code", updatedAt: TIME, baseSnapshot: null },
      2: { code: "current level 2 code", updatedAt: TIME, baseSnapshot: null },
    },
    attempts: { 1: 1 },
    revealedHints: { 1: 0 },
    projectSnapshots: {},
    xp: 999,
    badges: ["forged"],
    settings: { motion: "system", fontScale: "normal" },
    ...overrides,
  };
}

function completedThrough(levelId) {
  return Object.fromEntries(
    Array.from({ length: levelId }, (_unused, index) => [
      index + 1,
      completion(index + 1),
    ]),
  );
}

describe("Task 15 progress repair", () => {
  test("repairs the exact persisted example and recomputes forged rewards", () => {
    const repaired = repairProgress(rawProgress(), levels);

    expect(repaired).toMatchObject({
      schemaVersion: 1,
      onboardingComplete: true,
      currentLevelId: 2,
      highestUnlockedLevelId: 2,
      xp: 10,
      badges: [],
    });
    expect(repaired.completed[1].passingCode).toBe("# level 1\n");
    expect(repaired.drafts[1]).toEqual({
      code: "current editable code",
      updatedAt: TIME,
      baseSnapshot: null,
    });
  });

  test("falls back safely for corrupt JSON, incompatible versions, and unknown fields", () => {
    const storage = { getItem: () => "{not json" };
    const corrupt = loadProgress(storage, levels);
    const incompatible = repairProgress({ schemaVersion: 99 }, levels);
    const repaired = repairProgress(
      rawProgress({ unknown: "discarded" }),
      levels,
    );

    expect(corrupt).toMatchObject({
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: {},
    });
    expect(incompatible).toMatchObject({
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: {},
    });
    expect(repaired).not.toHaveProperty("unknown");
    expect(migrateProgress({ onboardingComplete: true })).toMatchObject({
      schemaVersion: 1,
    });
  });

  test("drops malformed and out-of-range records and truncates completion gaps", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 50,
        highestUnlockedLevelId: 50,
        completed: {
          1: { ...completion(1), passingCode: 42 },
          2: completion(2),
          51: completion(1),
        },
        attempts: { 0: 4, 1: "bad", 51: 2 },
        revealedHints: { 1: 8 },
      }),
      levels,
    );

    expect(repaired).toMatchObject({
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: {},
    });
    expect(repaired.attempts).toEqual({});
    expect(repaired.revealedHints).toEqual({});
  });

  test("rejects oversized code and a project completion without a positive revision", () => {
    const tooLarge = repairProgress(
      rawProgress({
        completed: {
          1: completion(1, { passingCode: "x".repeat(20 * 1024 + 1) }),
        },
      }),
      levels,
    );
    const project = repairProgress(
      rawProgress({
        completed: {
          ...completedThrough(45),
          46: completion(46, { projectRevision: null }),
        },
      }),
      levels,
    );

    expect(tooLarge.completed).toEqual({});
    expect(project.highestUnlockedLevelId).toBe(46);
    expect(project.completed[46]).toBeUndefined();
  });

  test("rebuilds project snapshots from authoritative completion code and revision", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 47,
        highestUnlockedLevelId: 47,
        completed: {
          ...completedThrough(46),
          46: completion(46, {
            passingCode: "project source\n",
            projectRevision: 3,
          }),
        },
        projectSnapshots: {
          46: { code: "wrong\n", revision: 1, savedAt: "not-a-date" },
        },
      }),
      levels,
    );

    expect(repaired.projectSnapshots[46]).toEqual({
      code: "project source\n",
      revision: 3,
      savedAt: TIME,
    });
  });

  test("keeps a project draft but repairs impossible upstream lineage to revision zero", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 47,
        highestUnlockedLevelId: 47,
        completed: completedThrough(46),
        drafts: {
          47: {
            code: "learner project work\n",
            updatedAt: TIME,
            baseSnapshot: { levelId: 49, revision: 9 },
          },
        },
      }),
      levels,
    );

    expect(repaired.drafts[47]).toEqual({
      code: "learner project work\n",
      updatedAt: TIME,
      baseSnapshot: { levelId: 46, revision: 0 },
    });
  });

  test("round-trips only the canonical persisted schema and survives storage exceptions", () => {
    const writes = [];
    const storage = {
      getItem: () => null,
      setItem: (key, value) => writes.push([key, value]),
    };
    const state = {
      ...repairProgress(rawProgress(), levels),
      runtime: { status: "running" },
    };
    const saved = saveProgress(storage, state);
    const persisted = JSON.parse(writes[0][1]);
    const quota = saveProgress(
      {
        setItem: () => {
          throw new Error("quota");
        },
      },
      state,
    );

    expect(saved).toEqual({ ok: true });
    expect(writes[0][0]).toBe(PROGRESS_STORAGE_KEY);
    expect(persisted).not.toHaveProperty("runtime");
    expect(loadProgress({ getItem: () => writes[0][1] }, levels)).toMatchObject(
      { xp: 10 },
    );
    expect(quota.ok).toBe(false);
    expect(quota.error).toBeInstanceOf(Error);
  });

  test("computes rewards only from completed level records", () => {
    const rewards = recomputeRewards(
      { 1: completion(1), 5: completion(5) },
      levels,
    );

    expect(rewards).toEqual({ xp: 40, badges: ["Signal Starter"] });
  });
});
