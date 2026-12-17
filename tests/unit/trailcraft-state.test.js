import { describe, expect, test } from "vitest";

import {
  ACTIONS,
  createInitialState,
  reduce,
} from "../../src/state/reducer.js";
import {
  selectMastery,
  selectPortfolio,
  selectProgress,
} from "../../src/state/selectors.js";

import { getLevel } from "../../src/curriculum/index.js";
import { TOTAL_LEVELS } from "../../src/persistence/defaults.js";

const TIME = "2026-07-30T10:00:00.000Z";

describe("Trailcraft local learner state", () => {
  test("stores a bounded note for the current level", () => {
    const initial = createInitialState();
    const saved = reduce(initial, {
      type: ACTIONS.NOTE_CHANGED,
      levelId: 1,
      text: "Remember that print() shows a value.",
      updatedAt: TIME,
    });
    const unchanged = reduce(saved, {
      type: ACTIONS.NOTE_CHANGED,
      levelId: 1,
      text: "x".repeat(5001),
      updatedAt: TIME,
    });

    expect(saved.notes[1]).toEqual({
      text: "Remember that print() shows a value.",
      updatedAt: TIME,
    });
    expect(unchanged).toBe(saved);
  });

  test("shows Trail Tokens while preserving the lifetime xp contract", () => {
    const state = { ...createInitialState(), xp: 70 };
    expect(selectProgress(state)).toMatchObject({
      total: TOTAL_LEVELS,
      trailTokens: 70,
      xp: 70,
    });
  });

  test("derives mastery and Portfolio from local progress records", () => {
    const project = {
      passedAt: TIME,
      attemptsAtPass: 3,
      hintsUsed: 1,
      xpAwarded: 10,
      passingCode: 'print("project")',
      projectRevision: 2,
    };
    const state = {
      ...createInitialState(),
      completed: { 153: project },
      attempts: { 1: 2, 153: 3 },
      revealedHints: { 1: 1, 153: 1 },
      projectSnapshots: {
        153: {
          code: project.passingCode,
          revision: 2,
          savedAt: TIME,
        },
      },
    };

    expect(selectMastery(state)).toMatchObject({
      completed: 1,
      attempted: 2,
      hintsUsed: 2,
    });
    expect(selectPortfolio(state)).toEqual([
      expect.objectContaining({
        levelId: 153,
        title: getLevel(153).title,
        code: 'print("project")',
      }),
    ]);
  });
});
