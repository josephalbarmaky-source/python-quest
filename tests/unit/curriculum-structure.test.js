import { describe, expect, test } from "vitest";
import {
  CHECKPOINT_LEVEL_IDS,
  TOTAL_LEVELS,
  TOTAL_UNITS,
  UNITS,
  getLevelKind,
  getLevelReward,
  getUnitById,
  getUnitForLevel,
} from "../../tests/fixtures/legacy/curriculum/v2/legacy-structure.js";

const EXPECTED_UNITS = [
  {
    id: 1,
    slug: "first-commands",
    title: "First Commands",
    levelRange: { start: 1, end: 6 },
    checkpointLevelId: 6,
    badgeId: "First Signal",
  },
  {
    id: 2,
    slug: "names-and-messages",
    title: "Names and Messages",
    levelRange: { start: 7, end: 12 },
    checkpointLevelId: 12,
    badgeId: "Message Maker",
  },
  {
    id: 3,
    slug: "decisions",
    title: "Decisions",
    levelRange: { start: 13, end: 18 },
    checkpointLevelId: 18,
    badgeId: "Path Chooser",
  },
  {
    id: 4,
    slug: "repetition",
    title: "Repetition",
    levelRange: { start: 19, end: 24 },
    checkpointLevelId: 24,
    badgeId: "Loop Ranger",
  },
  {
    id: 5,
    slug: "lists",
    title: "Lists",
    levelRange: { start: 25, end: 30 },
    checkpointLevelId: 30,
    badgeId: "List Keeper",
  },
  {
    id: 6,
    slug: "dictionaries",
    title: "Dictionaries",
    levelRange: { start: 31, end: 36 },
    checkpointLevelId: 36,
    badgeId: "Dictionary Decoder",
  },
  {
    id: 7,
    slug: "collection-shapes",
    title: "More Collection Shapes",
    levelRange: { start: 37, end: 42 },
    checkpointLevelId: 42,
    badgeId: "Collection Cartographer",
  },
  {
    id: 8,
    slug: "functions",
    title: "Functions",
    levelRange: { start: 43, end: 48 },
    checkpointLevelId: 48,
    badgeId: "Function Smith",
  },
  {
    id: 9,
    slug: "errors-and-safe-values",
    title: "Errors and Safe Values",
    levelRange: { start: 49, end: 54 },
    checkpointLevelId: 54,
    badgeId: "Safe Scripter",
  },
  {
    id: 10,
    slug: "text-files",
    title: "Text Files",
    levelRange: { start: 55, end: 61 },
    checkpointLevelId: 61,
    badgeId: "File Keeper",
  },
  {
    id: 11,
    slug: "math-and-random",
    title: "Math and Random Tools",
    levelRange: { start: 62, end: 67 },
    checkpointLevelId: 67,
    badgeId: "Module Scout",
  },
  {
    id: 12,
    slug: "selective-imports",
    title: "Selective Imports",
    levelRange: { start: 68, end: 72 },
    checkpointLevelId: 72,
    badgeId: "Import Navigator",
  },
  {
    id: 13,
    slug: "classes-and-objects",
    title: "Classes and Objects",
    levelRange: { start: 73, end: 78 },
    checkpointLevelId: 78,
    badgeId: "Object Starter",
  },
  {
    id: 14,
    slug: "methods-and-state",
    title: "Methods and State",
    levelRange: { start: 79, end: 84 },
    checkpointLevelId: 84,
    badgeId: "Object Builder",
  },
  {
    id: 15,
    slug: "final-expedition",
    title: "Final Expedition",
    levelRange: { start: 85, end: 89 },
    checkpointLevelId: 89,
    badgeId: "Python Trailblazer",
  },
  {
    id: 16,
    slug: "applied-data-automation",
    title: "Applied Data & Automation",
    levelRange: { start: 90, end: 100 },
    checkpointLevelId: 100,
    badgeId: "Trail Automator",
  },
];

const EXPECTED_CHECKPOINT_IDS = [
  6, 12, 18, 24, 30, 36, 42, 48, 54, 61, 67, 72, 78, 84, 89, 100,
];

function expectDeeplyFrozen(value) {
  expect(Object.isFrozen(value)).toBe(true);
  Object.values(value)
    .filter((nested) => nested !== null && typeof nested === "object")
    .forEach(expectDeeplyFrozen);
}

describe("curriculum structure", () => {
  test("defines the exact 16-unit, 100-level Trailcraft course", () => {
    expect(TOTAL_UNITS).toBe(16);
    expect(TOTAL_LEVELS).toBe(100);
    expect(UNITS).toEqual(EXPECTED_UNITS);
    expect(CHECKPOINT_LEVEL_IDS).toEqual(EXPECTED_CHECKPOINT_IDS);
  });

  test("deeply freezes canonical unit and checkpoint metadata", () => {
    expectDeeplyFrozen(UNITS);
    expectDeeplyFrozen(CHECKPOINT_LEVEL_IDS);
  });

  test("looks up units by unit ID and level ID", () => {
    expect(getUnitById(1)).toBe(UNITS[0]);
    expect(getUnitById(10)).toBe(UNITS[9]);
    expect(getUnitById(15)).toBe(UNITS[14]);
    expect(getUnitById(16)).toBe(UNITS[15]);
    expect(getUnitById(0)).toBeUndefined();
    expect(getUnitById(17)).toBeUndefined();

    for (const unit of UNITS) {
      expect(getUnitForLevel(unit.levelRange.start)).toBe(unit);
      expect(getUnitForLevel(unit.levelRange.end)).toBe(unit);
    }
    expect(getUnitForLevel(0)).toBeUndefined();
    expect(getUnitForLevel(100)).toBe(UNITS[15]);
    expect(getUnitForLevel(101)).toBeUndefined();
  });

  test("assigns lesson, checkpoint, project, and final kinds exactly", () => {
    for (let levelId = 1; levelId <= TOTAL_LEVELS; levelId += 1) {
      let expectedKind = "lesson";
      if (levelId === 89 || levelId === 100) {
        expectedKind = "final";
      } else if (levelId === 99 || (levelId >= 85 && levelId <= 88)) {
        expectedKind = "project";
      } else if (EXPECTED_CHECKPOINT_IDS.includes(levelId)) {
        expectedKind = "checkpoint";
      }
      expect(getLevelKind(levelId)).toBe(expectedKind);
    }

    expect(() => getLevelKind(0)).toThrow(RangeError);
    expect(() => getLevelKind(101)).toThrow(RangeError);
    expect(() => getLevelKind(1.5)).toThrow(RangeError);
  });

  test("preserves old rewards and adds lifetime Trail Tokens through Level 100", () => {
    const rewards = Array.from({ length: TOTAL_LEVELS }, (_, index) =>
      getLevelReward(index + 1),
    );

    expect(rewards[0]).toEqual({ xp: 10, badgeId: null });
    for (const unit of UNITS.slice(0, 14)) {
      expect(rewards[unit.checkpointLevelId - 1]).toEqual({
        xp: 30,
        badgeId: unit.badgeId,
      });
    }
    expect(rewards[84]).toEqual({ xp: 10, badgeId: null });
    expect(rewards[87]).toEqual({ xp: 10, badgeId: null });
    expect(rewards[88]).toEqual({
      xp: 50,
      badgeId: "Python Trailblazer",
    });
    expect(rewards[98]).toEqual({ xp: 10, badgeId: null });
    expect(rewards[99]).toEqual({
      xp: 50,
      badgeId: "Trail Automator",
    });
    expect(rewards.reduce((total, reward) => total + reward.xp, 0)).toBe(1360);
    rewards.forEach(expectDeeplyFrozen);

    expect(() => getLevelReward(0)).toThrow(RangeError);
    expect(() => getLevelReward(101)).toThrow(RangeError);
    expect(() => getLevelReward(Number.NaN)).toThrow(RangeError);
  });
});
