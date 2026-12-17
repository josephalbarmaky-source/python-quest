import { describe, expect, test } from "vitest";

import { getLevel } from "../../src/curriculum/index.js";
import {
  SCHEMA_VERSION,
  TOTAL_LEVELS,
} from "../../src/persistence/defaults.js";
import {
  ACTIONS,
  createInitialState,
  reduce,
} from "../../src/state/reducer.js";
import {
  selectCanNavigateTo,
  selectCurrentLevel,
  selectEffectiveMotion,
  selectLineageStatus,
  selectNavigation,
  selectProgress,
  selectResolvedStarter,
  selectRootAttributes,
} from "../../src/state/selectors.js";

const TIME = "2026-07-28T10:00:00.000Z";

function passCurrent(state, code = `# pass ${state.currentLevelId}\n`) {
  return reduce(reduce(state, { type: ACTIONS.SELECT_STAGE, stage: "task" }), {
    type: ACTIONS.LEVEL_PASSED,
    levelId: state.currentLevelId,
    result: { verified: true, passingCode: code, passedAt: TIME },
  });
}

function passThrough(state, levelId) {
  let next = state;
  for (let id = state.currentLevelId; id <= levelId; id += 1) {
    next = reduce(next, { type: ACTIONS.SELECT_LEVEL, levelId: id });
    expect(next.currentLevelId).toBe(id);
    next = passCurrent(next);
    expect(next.completed[id]).toBeDefined();
  }
  return reduce(next, {
    type: ACTIONS.SELECT_LEVEL,
    levelId: Math.min(TOTAL_LEVELS, levelId + 1),
  });
}

describe("Task 14 reducer", () => {
  test("initializes a deterministic level-one-only state", () => {
    const state = createInitialState();

    expect(state).toEqual({
      schemaVersion: SCHEMA_VERSION,
      curriculumVersion: 3,
      currentPage: "home",
      currentStage: "learn",
      practiceDrafts: {},
      practiceAttempts: {},
      learningRuns: {},
      practiceHints: {},
      legacyRewards: { xp: 0, badges: [], sourceCurriculumVersion: null },
      archive: null,
      migration: null,
      onboardingComplete: false,
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: {},
      drafts: {},
      attempts: {},
      revealedHints: {},
      projectSnapshots: {},
      notes: {},
      activity: {
        version: 1,
        recent: [],
        days: [],
        earlier: {
          activeDays: 0,
          bestStreak: 0,
          lastDay: null,
          trailingStreak: 0,
          lastAt: null,
          offsetMinutes: null,
        },
      },
      xp: 0,
      badges: [],
      settings: { motion: "system", fontScale: "normal", theme: "dark" },
      runtime: { status: "idle", progress: null, result: null },
    });
    expect(createInitialState()).toEqual(state);
    expect(createInitialState()).not.toBe(state);
  });

  test("ignores locked selections and leaves state immutable", () => {
    const state = createInitialState();
    const before = structuredClone(state);

    const next = reduce(state, { type: ACTIONS.SELECT_LEVEL, levelId: 2 });

    expect(next).toBe(state);
    expect(state).toEqual(before);
  });

  test("bounds drafts by UTF-8 bytes at the same 20 KiB runtime limit", () => {
    const state = createInitialState();
    const acceptedCode = "é".repeat(10 * 1024);
    const accepted = reduce(state, {
      type: ACTIONS.DRAFT_CHANGED,
      stage: "task",
      levelId: 1,
      code: acceptedCode,
      updatedAt: TIME,
    });
    const rejected = reduce(accepted, {
      type: ACTIONS.DRAFT_CHANGED,
      stage: "task",
      levelId: 1,
      code: `${acceptedCode}é`,
      updatedAt: TIME,
    });

    expect(accepted.drafts[1].code).toBe(acceptedCode);
    expect(rejected).toBe(accepted);
  });

  test("only a verified current-level pass unlocks exactly one following level", () => {
    const state = createInitialState();
    const rejected = reduce(state, {
      type: ACTIONS.LEVEL_PASSED,
      levelId: 1,
      result: { verified: false, passingCode: "print('no')\n", passedAt: TIME },
    });
    const passed = passCurrent(state, "print('yes')\n");

    expect(rejected).toBe(state);
    expect(passed.highestUnlockedLevelId).toBe(2);
    expect(passed.completed[1].passingCode).toBe("print('yes')\n");
    expect(passed.completed[1].xpAwarded).toBe(10);
    expect(state.highestUnlockedLevelId).toBe(1);
  });

  test("a failed replay preserves completion, rewards, and unlocked content", () => {
    const completed = passCurrent(createInitialState());
    const replay = reduce(
      reduce(completed, { type: ACTIONS.SELECT_LEVEL, levelId: 1 }),
      { type: ACTIONS.RUN_STARTED, levelId: 1 },
    );
    const failed = reduce(replay, {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      result: { passed: false, message: "Not yet" },
    });

    expect(failed.highestUnlockedLevelId).toBe(2);
    expect(failed.completed[1]).toEqual(completed.completed[1]);
    expect(failed.xp).toBe(10);
    expect(failed.attempts[1]).toBe(1);
  });

  test("awards first-pass XP and badges once, including checkpoints", () => {
    const beforeCheckpoint = passThrough(createInitialState(), 4);
    const checkpoint = passCurrent(beforeCheckpoint);
    const replay = passCurrent(checkpoint, "# revised checkpoint\n");

    expect(checkpoint.xp).toBe(70);
    expect(checkpoint.badges).toEqual(["First Calculations"]);
    expect(replay.xp).toBe(70);
    expect(replay.badges).toEqual(["First Calculations"]);
    expect(replay.completed[5].passingCode).toBe("# revised checkpoint\n");
  });

  test("does not unlock a nonexistent level after the final pass", () => {
    const state = passThrough(createInitialState(), TOTAL_LEVELS - 1);
    const final = passCurrent(state, "# final\n");

    expect(final.currentLevelId).toBe(TOTAL_LEVELS);
    expect(final.highestUnlockedLevelId).toBe(TOTAL_LEVELS);
    expect(selectNavigation(final).next).toBeNull();
  });

  test("reveals hints without charging XP", () => {
    const state = createInitialState();
    const next = reduce(state, {
      type: ACTIONS.HINT_REVEALED,
      stage: "task",
      levelId: 1,
      hintIndex: 1,
    });

    expect(next.revealedHints).toEqual({ 1: 2 });
    expect(next.xp).toBe(0);
  });

  test("accepts valid partial settings updates and rejects unknown themes", () => {
    const state = createInitialState();
    const updated = reduce(state, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { theme: "light" },
    });
    const partiallyUpdated = reduce(updated, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { motion: "reduced", fontScale: "large" },
    });
    const blueGreen = reduce(partiallyUpdated, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { theme: "decoder" },
    });
    const invalid = reduce(partiallyUpdated, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { theme: "unknown" },
    });

    expect(updated.settings).toEqual({
      motion: "system",
      fontScale: "normal",
      theme: "light",
    });
    expect(partiallyUpdated.settings).toEqual({
      motion: "reduced",
      fontScale: "large",
      theme: "light",
    });
    expect(blueGreen.settings.theme).toBe("decoder");
    expect(invalid).toBe(partiallyUpdated);
  });

  test("stores an atomic first project completion snapshot at revision one", () => {
    const state = passThrough(createInitialState(), 152);
    const passed = passCurrent(
      state,
      "def parse_quantity(text):\n    return 1\n",
    );

    expect(passed.completed[153]).toMatchObject({ projectRevision: 1 });
    expect(passed.projectSnapshots[153]).toEqual({
      code: "def parse_quantity(text):\n    return 1\n",
      revision: 1,
      savedAt: TIME,
    });
  });

  test("increments a project revision without overwriting a downstream draft", () => {
    const firstPass = passCurrent(
      passThrough(createInitialState(), 152),
      "first\n",
    );
    const level47 = reduce(firstPass, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 154,
    });
    const drafted = reduce(level47, {
      type: ACTIONS.DRAFT_CHANGED,
      stage: "task",
      levelId: 154,
      code: "learner work\n",
      updatedAt: TIME,
    });
    const replaying = reduce(drafted, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 153,
    });
    const repassed = passCurrent(replaying, "second\n");

    expect(repassed.completed[153].projectRevision).toBe(2);
    expect(repassed.projectSnapshots[153].code).toBe("second\n");
    expect(repassed.drafts[154].code).toBe("learner work\n");
    expect(repassed.drafts[154].baseSnapshot).toEqual({
      levelId: 153,
      revision: 1,
    });
  });

  test("detects a newer upstream project snapshot and replaces only after confirmation", () => {
    const firstPass = passCurrent(
      passThrough(createInitialState(), 152),
      "first\n",
    );
    const level47 = reduce(firstPass, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 154,
    });
    const drafted = reduce(level47, {
      type: ACTIONS.DRAFT_CHANGED,
      stage: "task",
      levelId: 154,
      code: "learner work\n",
      updatedAt: TIME,
    });
    const repassed = passCurrent(
      reduce(drafted, { type: ACTIONS.SELECT_LEVEL, levelId: 153 }),
      "second\n",
    );
    const current = reduce(
      reduce(repassed, {
        type: ACTIONS.SELECT_LEVEL,
        levelId: 154,
      }),
      { type: ACTIONS.SELECT_STAGE, stage: "task" },
    );
    const cancelled = reduce(current, {
      type: ACTIONS.PROJECT_USE_LATEST,
      stage: "task",
      confirmed: false,
      updatedAt: TIME,
    });
    const replaced = reduce(current, {
      type: ACTIONS.PROJECT_USE_LATEST,
      stage: "task",
      confirmed: true,
      updatedAt: TIME,
    });

    expect(selectLineageStatus(current)).toMatchObject({
      isOutdated: true,
      canUseLatest: true,
    });
    expect(cancelled).toBe(current);
    expect(replaced.drafts[154]).toEqual({
      code: `second\n${getLevel(154).challenge.starter.append}`,
      updatedAt: TIME,
      baseSnapshot: { levelId: 153, revision: 2 },
    });
  });
});

describe("level-transition runtime presentation", () => {
  test("clears only transient run presentation when selecting a different unlocked level", () => {
    const destinationDraft = {
      code: "print('destination draft')\n",
      updatedAt: TIME,
      baseSnapshot: null,
    };
    const state = {
      ...createInitialState(),
      onboardingComplete: true,
      currentLevelId: 1,
      highestUnlockedLevelId: 2,
      completed: {
        1: {
          passedAt: TIME,
          attemptsAtPass: 2,
          hintsUsed: 1,
          xpAwarded: 10,
          passingCode: "print('complete')\n",
          projectRevision: null,
        },
      },
      drafts: { 2: destinationDraft },
      attempts: { 1: 2, 2: 4 },
      revealedHints: { 1: 1, 2: 2 },
      projectSnapshots: {
        153: {
          code: "def parse_quantity(text):\n    return 1\n",
          revision: 1,
          savedAt: TIME,
        },
      },
      xp: 10,
      badges: ["First Signal"],
      runtime: {
        status: "ready",
        progress: {
          requestId: "run-level-1",
          stage: "hidden-checking",
          completedCases: 1,
          totalCases: 3,
        },
        result: {
          status: "failed",
          message: "Old feedback",
          expected: "expected",
          actual: "actual",
          visible: {
            stdout: "old stdout\n",
            stderr: "old stderr\n",
            inputs: [{ prompt: "Name? ", answer: "Ada" }],
            error: {
              type: "ValueError",
              message: "old error",
              traceback: "old traceback",
            },
          },
        },
      },
    };
    const persistentBefore = Object.fromEntries(
      [
        "schemaVersion",
        "onboardingComplete",
        "highestUnlockedLevelId",
        "completed",
        "drafts",
        "attempts",
        "revealedHints",
        "projectSnapshots",
        "xp",
        "badges",
        "settings",
      ].map((key) => [key, state[key]]),
    );

    const next = reduce(state, { type: ACTIONS.SELECT_LEVEL, levelId: 2 });

    expect(next.currentLevelId).toBe(2);
    expect(next.runtime).toEqual({
      status: "ready",
      progress: null,
      result: null,
    });
    expect(next.drafts[2]).toBe(destinationDraft);
    for (const [key, value] of Object.entries(persistentBefore)) {
      expect(next[key]).toBe(value);
    }
  });

  test("materializes a carry-forward draft without clearing a same-level result", () => {
    const runtime = {
      status: "ready",
      progress: null,
      result: {
        status: "failed",
        message: "Keep this replay result",
        visible: { stdout: "visible\n" },
      },
    };
    const state = {
      ...passThrough(createInitialState(), 153),
      currentLevelId: 154,
      highestUnlockedLevelId: 154,
      drafts: {},
      projectSnapshots: {
        153: {
          code: "def parse_quantity(text):\n    return 1\n",
          revision: 3,
          savedAt: TIME,
        },
      },
      runtime,
    };

    const next = reduce(state, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 154,
      updatedAt: TIME,
    });

    expect(next.drafts[154]).toEqual({
      code: `${state.projectSnapshots[153].code}${getLevel(154).challenge.starter.append}`,
      updatedAt: TIME,
      baseSnapshot: { levelId: 153, revision: 3 },
    });
    expect(next.runtime).toBe(runtime);
    expect(next.runtime.result).toBe(runtime.result);
  });

  test("rejects missing, invalid, and stale correlated run events", () => {
    const state = {
      ...createInitialState(),
      currentStage: "task",
      currentLevelId: 2,
      highestUnlockedLevelId: 2,
      runtime: { status: "running", progress: null, result: null },
    };
    const progress = {
      requestId: "run-level-2",
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 3,
    };
    const result = { status: "failed", message: "Not yet" };

    for (const levelId of [undefined, 0, 1]) {
      const progressAction = {
        type: ACTIONS.RUN_PROGRESS,
        progress,
        ...(levelId === undefined ? {} : { levelId }),
      };
      const finishedAction = {
        type: ACTIONS.RUN_FINISHED,
        result,
        ...(levelId === undefined ? {} : { levelId }),
      };
      expect(reduce(state, progressAction)).toBe(state);
      expect(reduce(state, finishedAction)).toBe(state);
    }

    const accepted = reduce(state, {
      type: ACTIONS.RUN_PROGRESS,
      levelId: 2,
      progress,
    });
    expect(accepted).not.toBe(state);
    expect(accepted.runtime.progress).toBe(progress);
  });
});

describe("Task 14 selectors", () => {
  test("derives level, navigation, progress, starter, and root presentation without mutation", () => {
    const drafted = reduce(createInitialState(), {
      type: ACTIONS.DRAFT_CHANGED,
      stage: "task",
      levelId: 1,
      code: "print('hello')\n",
      updatedAt: TIME,
    });
    const passed = passCurrent(drafted, "print('hello')\n");
    const current = reduce(passed, { type: ACTIONS.SELECT_LEVEL, levelId: 1 });
    const before = structuredClone(current);

    expect(selectCurrentLevel(current).id).toBe(1);
    expect(selectCanNavigateTo(current, 2)).toBe(true);
    expect(selectCanNavigateTo(current, 3)).toBe(false);
    expect(selectNavigation(current)).toEqual({
      previous: null,
      next: 2,
      canAdvance: true,
    });
    expect(selectProgress(current)).toEqual({
      completed: 1,
      total: TOTAL_LEVELS,
      percent: 1,
      xp: 10,
      trailTokens: 10,
      badges: [],
    });
    expect(selectResolvedStarter(current, getLevel(1))).toEqual({
      code: "print('hello')\n",
      baseSnapshot: null,
    });
    expect(selectEffectiveMotion(current, true)).toBe("reduced");
    expect(selectRootAttributes(current, true)).toEqual({
      "data-motion": "system",
      "data-font-scale": "normal",
      "data-theme": "dark",
    });
    expect(current).toEqual(before);
  });
});
