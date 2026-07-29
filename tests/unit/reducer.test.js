import { describe, expect, test } from "vitest";

import { getLevel } from "../../src/curriculum/index.js";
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
  return reduce(state, {
    type: ACTIONS.LEVEL_PASSED,
    levelId: state.currentLevelId,
    result: { verified: true, passingCode: code, passedAt: TIME },
  });
}

function passThrough(state, levelId) {
  let next = state;
  while (next.currentLevelId <= levelId) {
    next = passCurrent(next);
    if (next.currentLevelId <= levelId) {
      next = reduce(next, {
        type: ACTIONS.SELECT_LEVEL,
        levelId: next.highestUnlockedLevelId,
      });
    }
  }
  return next;
}

describe("Task 14 reducer", () => {
  test("initializes a deterministic level-one-only state", () => {
    const state = createInitialState();

    expect(state).toEqual({
      schemaVersion: 1,
      onboardingComplete: false,
      currentLevelId: 1,
      highestUnlockedLevelId: 1,
      completed: {},
      drafts: {},
      attempts: {},
      revealedHints: {},
      projectSnapshots: {},
      xp: 0,
      badges: [],
      settings: { motion: "system", fontScale: "normal" },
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
      levelId: 1,
      code: acceptedCode,
      updatedAt: TIME,
    });
    const rejected = reduce(accepted, {
      type: ACTIONS.DRAFT_CHANGED,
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
    expect(checkpoint.badges).toEqual(["Signal Starter"]);
    expect(replay.xp).toBe(70);
    expect(replay.badges).toEqual(["Signal Starter"]);
    expect(replay.completed[5].passingCode).toBe("# revised checkpoint\n");
  });

  test("does not unlock a nonexistent level after the final pass", () => {
    const state = passThrough(createInitialState(), 49);
    const final = passCurrent(state, "# final\n");

    expect(final.currentLevelId).toBe(50);
    expect(final.highestUnlockedLevelId).toBe(50);
    expect(selectNavigation(final).next).toBeNull();
  });

  test("reveals hints without charging XP", () => {
    const state = createInitialState();
    const next = reduce(state, {
      type: ACTIONS.HINT_REVEALED,
      levelId: 1,
      hintIndex: 1,
    });

    expect(next.revealedHints).toEqual({ 1: 2 });
    expect(next.xp).toBe(0);
  });

  test("accepts only locked settings values", () => {
    const state = createInitialState();
    const updated = reduce(state, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { motion: "reduced", fontScale: "large" },
    });
    const invalid = reduce(updated, {
      type: ACTIONS.SETTINGS_CHANGED,
      settings: { motion: "fast", fontScale: "huge" },
    });

    expect(updated.settings).toEqual({ motion: "reduced", fontScale: "large" });
    expect(invalid).toBe(updated);
  });

  test("stores an atomic first project completion snapshot at revision one", () => {
    const state = passThrough(createInitialState(), 45);
    const passed = passCurrent(
      state,
      "def parse_quantity(text):\n    return 1\n",
    );

    expect(passed.completed[46]).toMatchObject({ projectRevision: 1 });
    expect(passed.projectSnapshots[46]).toEqual({
      code: "def parse_quantity(text):\n    return 1\n",
      revision: 1,
      savedAt: TIME,
    });
  });

  test("increments a project revision without overwriting a downstream draft", () => {
    const firstPass = passCurrent(
      passThrough(createInitialState(), 45),
      "first\n",
    );
    const level47 = reduce(firstPass, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 47,
    });
    const drafted = reduce(level47, {
      type: ACTIONS.DRAFT_CHANGED,
      levelId: 47,
      code: "learner work\n",
      updatedAt: TIME,
    });
    const replaying = reduce(drafted, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 46,
    });
    const repassed = passCurrent(replaying, "second\n");

    expect(repassed.completed[46].projectRevision).toBe(2);
    expect(repassed.projectSnapshots[46].code).toBe("second\n");
    expect(repassed.drafts[47].code).toBe("learner work\n");
    expect(repassed.drafts[47].baseSnapshot).toEqual({
      levelId: 46,
      revision: 1,
    });
  });

  test("detects a newer upstream project snapshot and replaces only after confirmation", () => {
    const firstPass = passCurrent(
      passThrough(createInitialState(), 45),
      "first\n",
    );
    const level47 = reduce(firstPass, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 47,
    });
    const drafted = reduce(level47, {
      type: ACTIONS.DRAFT_CHANGED,
      levelId: 47,
      code: "learner work\n",
      updatedAt: TIME,
    });
    const repassed = passCurrent(
      reduce(drafted, { type: ACTIONS.SELECT_LEVEL, levelId: 46 }),
      "second\n",
    );
    const current = reduce(repassed, {
      type: ACTIONS.SELECT_LEVEL,
      levelId: 47,
    });
    const cancelled = reduce(current, {
      type: ACTIONS.PROJECT_USE_LATEST,
      confirmed: false,
      updatedAt: TIME,
    });
    const replaced = reduce(current, {
      type: ACTIONS.PROJECT_USE_LATEST,
      confirmed: true,
      updatedAt: TIME,
    });

    expect(selectLineageStatus(current)).toMatchObject({
      isOutdated: true,
      canUseLatest: true,
    });
    expect(cancelled).toBe(current);
    expect(replaced.drafts[47]).toEqual({
      code: `second\n${getLevel(47).challenge.starter.append}`,
      updatedAt: TIME,
      baseSnapshot: { levelId: 46, revision: 2 },
    });
  });
});

describe("Task 14 selectors", () => {
  test("derives level, navigation, progress, starter, and root presentation without mutation", () => {
    const drafted = reduce(createInitialState(), {
      type: ACTIONS.DRAFT_CHANGED,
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
      total: 50,
      percent: 2,
      xp: 10,
      badges: [],
    });
    expect(selectResolvedStarter(current, getLevel(1))).toEqual({
      code: "print('hello')\n",
      baseSnapshot: null,
    });
    expect(selectEffectiveMotion(current, true)).toBe("reduced");
    expect(selectRootAttributes(current, true)).toEqual({
      "data-motion": "reduced",
      "data-font-scale": "normal",
    });
    expect(current).toEqual(before);
  });
});
