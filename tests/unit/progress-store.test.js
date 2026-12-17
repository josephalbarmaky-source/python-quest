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
import {
  SCHEMA_VERSION,
  TOTAL_LEVELS,
} from "../../src/persistence/defaults.js";

const TIME = "2026-07-28T10:00:00.000Z";

function completion(levelId, overrides = {}) {
  const level = levels[levelId - 1];
  return {
    passedAt: TIME,
    attemptsAtPass: 1,
    hintsUsed: 0,
    xpAwarded: level.reward.xp,
    passingCode: `# level ${levelId}\n`,
    projectRevision:
      level.kind === "project" || level.kind === "final" ? 1 : null,
    ...overrides,
  };
}

function rawProgress(overrides = {}) {
  return {
    schemaVersion: SCHEMA_VERSION,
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
    notes: {},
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
  test("archives legacy 50-level progress without reinterpreting its lesson numbers", () => {
    expect(
      migrateProgress({
        schemaVersion: 1,
        currentLevelId: 50,
        highestUnlockedLevelId: 50,
      }),
    ).toMatchObject({
      schemaVersion: SCHEMA_VERSION,
      currentLevelId: 1,
      archive: { sourceCurriculumVersion: "legacy-schema-1" },
    });
    expect(SCHEMA_VERSION).toBeGreaterThan(1);
  });

  test("repairs the exact persisted example and recomputes forged rewards", () => {
    const repaired = repairProgress(rawProgress(), levels);

    expect(repaired).toMatchObject({
      schemaVersion: SCHEMA_VERSION,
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

  test("adds the dark theme to legacy settings, preserves blue-green, and repairs invalid themes", () => {
    const legacy = repairProgress(rawProgress(), levels);
    const blueGreen = repairProgress(
      rawProgress({
        settings: {
          motion: "system",
          fontScale: "normal",
          theme: "decoder",
        },
      }),
      levels,
    );
    const invalid = repairProgress(
      rawProgress({
        settings: {
          motion: "reduced",
          fontScale: "large",
          theme: "sepia",
        },
      }),
      levels,
    );

    expect(legacy.settings).toEqual({
      motion: "system",
      fontScale: "normal",
      theme: "dark",
    });
    expect(blueGreen.settings.theme).toBe("decoder");
    expect(invalid.settings).toEqual({
      motion: "reduced",
      fontScale: "large",
      theme: "dark",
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
      schemaVersion: SCHEMA_VERSION,
    });
  });

  test("drops malformed and out-of-range records while preserving valid completion gaps", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 50,
        highestUnlockedLevelId: 50,
        completed: {
          1: { ...completion(1), passingCode: 42 },
          2: completion(2),
          [TOTAL_LEVELS + 1]: completion(1),
        },
        attempts: { 0: 4, 1: "bad", 2: 2, [TOTAL_LEVELS + 1]: 2 },
        revealedHints: { 1: 8 },
      }),
      levels,
    );

    expect(repaired).toMatchObject({
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: { 2: expect.objectContaining({ passingCode: "# level 2\n" }) },
    });
    expect(repaired.completed[1]).toBeUndefined();
    expect(repaired.completed[TOTAL_LEVELS + 1]).toBeUndefined();
    expect(repaired.attempts).toEqual({ 2: 2 });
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
          ...completedThrough(152),
          153: completion(153, { projectRevision: null }),
        },
      }),
      levels,
    );

    expect(tooLarge.completed).toEqual({});
    expect(project.highestUnlockedLevelId).toBe(153);
    expect(project.completed[153]).toBeUndefined();
  });

  test("rebuilds project snapshots from authoritative completion code and revision", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 154,
        highestUnlockedLevelId: 154,
        completed: {
          ...completedThrough(153),
          153: completion(153, {
            passingCode: "project source\n",
            projectRevision: 3,
          }),
        },
        projectSnapshots: {
          153: { code: "wrong\n", revision: 1, savedAt: "not-a-date" },
        },
      }),
      levels,
    );

    expect(repaired.projectSnapshots[153]).toEqual({
      code: "project source\n",
      revision: 3,
      savedAt: TIME,
    });
  });

  test("keeps a project draft but repairs impossible upstream lineage to revision zero", () => {
    const repaired = repairProgress(
      rawProgress({
        currentLevelId: 154,
        highestUnlockedLevelId: 154,
        completed: completedThrough(153),
        drafts: {
          154: {
            code: "learner project work\n",
            updatedAt: TIME,
            baseSnapshot: { levelId: 156, revision: 9 },
          },
        },
      }),
      levels,
    );

    expect(repaired.drafts[154]).toEqual({
      code: "learner project work\n",
      updatedAt: TIME,
      baseSnapshot: { levelId: 153, revision: 0 },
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

  test("archives bounded version-two notes without dropping later saved notes", () => {
    const repaired = repairProgress(
      rawProgress({
        schemaVersion: 2,
        notes: {
          1: { text: "A useful local note.", updatedAt: TIME },
          2: { text: "x".repeat(5001), updatedAt: TIME },
          100: { text: "Still locked.", updatedAt: TIME },
        },
      }),
      levels,
    );

    expect(repaired.schemaVersion).toBe(SCHEMA_VERSION);
    expect(repaired.notes).toEqual({});
    expect(repaired.archive.lessons[0].note).toEqual({
      text: "A useful local note.",
      updatedAt: TIME,
    });
    expect(repaired.archive.lessons[1].note).toBeNull();
    expect(repaired.archive.lessons[99].note.text).toBe("Still locked.");
  });

  test("computes rewards only from completed level records", () => {
    const rewards = recomputeRewards(
      { 1: completion(1), 5: completion(5) },
      levels,
    );

    expect(rewards).toEqual({ xp: 40, badges: ["First Calculations"] });
  });
});
