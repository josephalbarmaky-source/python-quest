import { describe, expect, test } from "vitest";

import { levels, validations } from "../../src/curriculum/v2/index.js";
import { validateCurriculumV2 } from "../../src/curriculum/v2/schema.js";

describe("version two curriculum registry", () => {
  test("collects only its explicit unit arrays", () => {
    expect(levels).toHaveLength(validations.length);
    expect(levels.every((level) => level.challenge.validationId)).toBe(true);
  });

  test("Unit 1 First Commands contract", () => {
    expect(levels.slice(0, 6).map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(levels.slice(0, 6).map(({ title }) => title)).toEqual([
      "Show Your First Text",
      "Read a Small Script",
      "Print a Number",
      "Add and Subtract",
      "Multiply and Group",
      "Checkpoint: Camp Supply Sign",
    ]);
    expect(validations.slice(0, 6).map(({ id }) => id)).toEqual([
      "level-01",
      "level-02",
      "level-03",
      "level-04",
      "level-05",
      "level-06",
    ]);
  });

  test("Unit 2 Names and Messages contract", () => {
    expect(levels.slice(6, 12).map(({ id }) => id)).toEqual([
      7, 8, 9, 10, 11, 12,
    ]);
    expect(levels.slice(6, 12).map(({ title }) => title)).toEqual([
      "Give a Value a Name",
      "Reuse and Change a Variable",
      "Place One Value in Text",
      "Build a Message from Two Values",
      "Ask for Text",
      "Checkpoint: Welcome Card",
    ]);
  });

  test("has one ordered record and validation for all 89 planned levels", () => {
    expect(levels).toHaveLength(89);
    expect(validations).toHaveLength(89);
    expect(levels.map(({ id }) => id)).toEqual(
      Array.from({ length: 89 }, (_, index) => index + 1),
    );
  });

  test("accepts the authored Unit 1 records with the strict v2 contract", () => {
    expect(
      validateCurriculumV2(levels, validations, {
        requireAllLevels: false,
        requireContiguous: true,
      }),
    ).toEqual({ ok: true, errors: [] });
  });
});
