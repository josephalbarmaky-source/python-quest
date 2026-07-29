import { describe, expect, test } from "vitest";

import { levels, validations } from "../../src/curriculum/v2/index.js";
import { validateCurriculumV2 } from "../../src/curriculum/v2/schema.js";

describe("version two curriculum registry", () => {
  test("collects only its explicit unit arrays", () => {
    expect(levels).toHaveLength(validations.length);
    expect(levels.every((level) => level.challenge.validationId)).toBe(true);
  });

  test("Unit 1 First Commands contract", () => {
    expect(levels.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(levels.map(({ title }) => title)).toEqual([
      "Show Your First Text",
      "Read a Small Script",
      "Print a Number",
      "Add and Subtract",
      "Multiply and Group",
      "Checkpoint: Camp Supply Sign",
    ]);
    expect(validations.map(({ id }) => id)).toEqual([
      "level-01",
      "level-02",
      "level-03",
      "level-04",
      "level-05",
      "level-06",
    ]);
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
