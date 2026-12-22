import { describe, expect, test } from "vitest";
import { levels, getLevel, getValidation } from "../../src/curriculum/index.js";
import { UNITS, TOTAL_LEVELS } from "../../src/curriculum/structure.js";

describe("the complete Trailcraft course", () => {
  test("provides 160 missions in the approved 19 unit progression", () => {
    expect(TOTAL_LEVELS).toBe(160);
    expect(levels).toHaveLength(160);
    expect(UNITS.map((u) => u.levelRange.end - u.levelRange.start + 1)).toEqual(
      [5, 5, 8, 6, 7, 9, 8, 8, 10, 8, 12, 10, 6, 8, 10, 6, 12, 14, 8],
    );
  });
  test("resolves stable keys and keeps all three learning stages separate", () => {
    const keys = new Set();
    for (const level of levels) {
      expect(typeof level.key).toBe("string");
      expect(keys.has(level.key)).toBe(false);
      keys.add(level.key);
      expect(getLevel(level.key)).toBe(level);
      expect(getLevel(level.id)).toBe(level);
      expect(level.prerequisites.every((key) => keys.has(key))).toBe(true);
      expect(level.lesson.what.length).toBeGreaterThan(30);
      expect(level.lesson.example.code).not.toBe(level.challenge.starter.code);
      expect(level.practice.validationId).not.toBe(
        level.challenge.validationId,
      );
      expect(level.practice.hints.length).toBeGreaterThanOrEqual(2);
      expect(level.challenge.hints.length).toBeGreaterThanOrEqual(3);
      for (const exercise of [level.practice, level.challenge]) {
        expect(exercise.goal.length, level.key).toBeGreaterThan(15);
        expect(exercise.goal.length, level.key).toBeLessThan(140);
        expect(exercise.steps.length, level.key).toBeGreaterThan(0);
        expect(exercise.steps.length, level.key).toBeLessThanOrEqual(6);
        expect(exercise.sample.stdout, level.key).toEqual(expect.any(String));
      }
      // Practice always uses different data from the task.
      const { practice, challenge } = level;
      expect([practice.steps, practice.sample], level.key).not.toEqual([
        challenge.steps,
        challenge.sample,
      ]);
      for (const id of [
        level.lesson.validationId,
        level.practice.validationId,
        level.challenge.validationId,
      ]) {
        expect(getValidation(id).cases.length).toBeGreaterThan(0);
      }
    }
  });
  test("keeps the opening labs free of loops, collections, functions and imports", () => {
    for (const level of levels.slice(0, 18)) {
      const features = getValidation(level.challenge.validationId).policy
        .sourceFeatures;
      for (const forbidden of [
        "C_WHILE_LOOP",
        "C_FOR_LOOP",
        "C_LIST_LITERAL",
        "C_DICT_LITERAL",
        "C_FUNCTION",
        "C_IMPORT_MODULE",
      ]) {
        expect(features).not.toContain(forbidden);
      }
      expect(level.labSource).toMatch(/^Lab [234], task /);
    }
  });
  test("supplies a shelf with worked examples and mission links for every unit", () => {
    for (const unit of UNITS) {
      expect(unit.shelf.summary.length).toBeGreaterThan(20);
      expect(unit.shelf.syntax.length).toBeGreaterThan(1);
      expect(unit.shelf.examples.length).toBeGreaterThan(0);
      expect(unit.shelf.commonMistakes.length).toBeGreaterThan(1);
      expect(unit.shelf.lessonKeys.length).toBe(
        unit.levelRange.end - unit.levelRange.start + 1,
      );
      unit.shelf.lessonKeys.forEach((key) =>
        expect(getLevel(key).unitId).toBe(unit.id),
      );
    }
  });
});
