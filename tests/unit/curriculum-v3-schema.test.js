import { expect, test } from "vitest";
import {
  levels,
  manifest,
  validations,
} from "../../src/curriculum/v3/index.js";
import { shelves } from "../../src/curriculum/v3/shelves.js";
import { validateCurriculumV3 } from "../../src/curriculum/v3/schema.js";
import { UNITS } from "../../src/curriculum/structure.js";

const authored = () => ({
  levels,
  validations,
  units: UNITS,
  shelves,
  manifest,
});

test("the authored curriculum satisfies every v3 invariant", () => {
  expect(validateCurriculumV3(authored())).toEqual([]);
});

test("rejects a duplicate mission key", () => {
  const copy = levels.map((level) => ({ ...level }));
  copy[1] = { ...copy[1], key: copy[0].key };
  const errors = validateCurriculumV3({ ...authored(), levels: copy });
  expect(errors.some((error) => error.includes("duplicate key"))).toBe(true);
});

test("rejects a gap in mission ids", () => {
  const copy = levels.map((level) => ({ ...level }));
  copy[5] = { ...copy[5], id: 99 };
  const errors = validateCurriculumV3({ ...authored(), levels: copy });
  expect(errors.some((error) => error.includes("out of order"))).toBe(true);
});

test("rejects a source feature without a learner-facing syntax entry", () => {
  const taskId = levels[0].challenge.validationId;
  const changed = validations.map((validation) =>
    validation.id === taskId
      ? {
          ...validation,
          policy: {
            ...validation.policy,
            sourceFeatures: [...validation.policy.sourceFeatures, "C_NOT_REAL"],
          },
        }
      : validation,
  );
  const errors = validateCurriculumV3({ ...authored(), validations: changed });
  expect(errors.some((error) => error.includes("C_NOT_REAL"))).toBe(true);
});

test("rejects a math feature without the math import", () => {
  const taskId = levels[0].challenge.validationId;
  const changed = validations.map((validation) =>
    validation.id === taskId
      ? {
          ...validation,
          policy: {
            ...validation.policy,
            sourceFeatures: [
              ...validation.policy.sourceFeatures,
              "C_MATH_SQRT",
            ],
            allowedImports: [],
          },
        }
      : validation,
  );
  const errors = validateCurriculumV3({ ...authored(), validations: changed });
  expect(errors.some((error) => error.includes("without importing math"))).toBe(
    true,
  );
});

test("rejects a mission that can be passed by copied output", () => {
  const taskId = levels[0].challenge.validationId;
  const changed = validations.map((validation) =>
    validation.id === taskId
      ? {
          ...validation,
          source: { require: [], forbid: [] },
          cases: validation.cases.map((testCase) => ({
            ...testCase,
            visibility: "visible",
          })),
        }
      : validation,
  );
  const errors = validateCurriculumV3({ ...authored(), validations: changed });
  expect(errors.some((error) => error.includes("copied output"))).toBe(true);
});

test("every mission introduces a concept only once, in order", () => {
  const seen = new Set();
  for (const level of levels) {
    for (const feature of level.introducedConcepts) {
      expect(seen.has(feature)).toBe(false);
      seen.add(feature);
    }
  }
});

test("rejects nested same-quote f-strings", () => {
  const copy = levels.map((level) => ({ ...level }));
  copy[0] = {
    ...copy[0],
    lesson: {
      ...copy[0].lesson,
      example: {
        ...copy[0].lesson.example,
        code: 'print(f"{record["name"]}")',
      },
    },
  };
  const errors = validateCurriculumV3({ ...authored(), levels: copy });
  expect(errors.some((error) => error.includes("nested same-quote"))).toBe(
    true,
  );
});
