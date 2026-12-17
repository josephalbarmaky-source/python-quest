import { describe, expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { UNITS } from "../../src/curriculum/structure.js";

describe("instruction completeness", () => {
  test("every teaching example differs from its assessed sample data or code", () => {
    for (const level of levels) {
      const taskCase = getValidation(level.challenge.validationId).cases[0];
      const learnCase = getValidation(level.lesson.validationId).cases[0];
      expect(
        JSON.stringify({
          inputs: learnCase.inputs,
          code: level.lesson.example.code,
        }),
        level.key,
      ).not.toBe(
        JSON.stringify({
          inputs: taskCase.inputs,
          code: fixtures[level.id - 1].reference,
        }),
      );
    }
  });
  test("shelf examples use distinct worked data with explicit inputs", () => {
    for (const unit of UNITS) {
      const first = levels[unit.levelRange.start - 1].lesson.example;
      const shelf = unit.shelf.examples[0];
      expect(Array.isArray(shelf.inputs), unit.slug).toBe(true);
      expect(shelf.code, unit.slug).not.toBe(first.code);
    }
  });
});
