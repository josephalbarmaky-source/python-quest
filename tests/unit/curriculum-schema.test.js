import { describe, expect, test } from "vitest";
import {
  MINUTES_BY_KIND,
  normalizeLevel,
  validateLevel,
  validateCurriculum,
} from "../../src/curriculum/schema.js";
import unit01 from "../../src/curriculum/units/unit-01-base-camp.js";
import { validations as unit01Validations } from "../../src/curriculum/validations/unit-01.js";

function makeLevel(overrides = {}) {
  const id = overrides.id ?? 1;

  return {
    id,
    slug: `level-${String(id).padStart(2, "0")}`,
    unitId: Math.floor((id - 1) / 5) + 1,
    kind: "lesson",
    title: `Level ${id}`,
    objective: `Build a small learner step for level ${id}`,
    permittedThroughLevel: id,
    lesson: {
      what: `Learn one idea at level ${id}.`,
      why: `So we can use it in the next mission.`,
      example: {
        code: 'print("ok")',
        stdout: "ok",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: `Run code for level ${id}.`,
      constraints: ["Use the unlocked concepts"],
      starter: {
        kind: "inline",
        code: 'print("starter")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: `level-${String(id).padStart(2, "0")}`,
      hints: ["Hint one", "Hint two", "Hint three"],
      feedback: {
        mistakeCode: "check-console",
      },
      success: "Great",
    },
    reward: {
      xp: 10,
      badgeId: null,
    },
    ...overrides,
  };
}

describe("normalizeLevel", () => {
  test("fills defaults and freezes output", () => {
    const level = normalizeLevel(makeLevel({ id: 1 }));

    expect(level.estimatedMinutes).toBe(MINUTES_BY_KIND.lesson);
    expect(level.lesson.example.explanation).toBe(
      "The example uses the new idea with different data from your mission.",
    );
    expect(level.permittedThroughLevel).toBe(1);
    expect(level.challenge.starter.kind).toBe("inline");
    expect(Object.isFrozen(level)).toBe(true);
    expect(Object.isFrozen(level.lesson)).toBe(true);
    expect(Object.isFrozen(level.challenge)).toBe(true);
    expect(Object.isFrozen(level.challenge.hints)).toBe(true);
  });

  test("requires exactly three hints", () => {
    expect(() =>
      normalizeLevel(
        makeLevel({
          id: 2,
          challenge: {
            ...makeLevel({ id: 2 }).challenge,
            hints: ["one", "two"],
          },
        }),
      ),
    ).toThrow("challenge requires exactly three hints");
  });

  test("rejects unknown keys", () => {
    expect(() =>
      normalizeLevel({
        ...makeLevel({ id: 3 }),
        unexpected: true,
      }),
    ).toThrow("unknown level keys");
  });
});

describe("validateCurriculum", () => {
  test("validates unique ids and slugs", () => {
    const levels = [
      makeLevel({ id: 1, slug: "level-a" }),
      makeLevel({ id: 2, slug: "level-a" }),
    ];

    const result = validateCurriculum(levels, {
      "level-01": { id: "level-01", cases: [{ id: "visible", visibility: "visible" }] },
      "level-02": { id: "level-02", cases: [{ id: "visible", visibility: "visible" }] },
    });
    expect(result.ok).toBe(false);
    expect(result.errors).toContain("duplicate level slug level-a");
  });

  test("verifies validation references", () => {
    const level = makeLevel({
      id: 4,
      challenge: {
        ...makeLevel({ id: 4 }).challenge,
        validationId: "missing-validation",
      },
    });

    const result = validateCurriculum([level], {
      "level-01": { id: "level-01", cases: [{ id: "visible", visibility: "visible" }] },
      "level-02": { id: "level-02", cases: [{ id: "visible", visibility: "visible" }] },
      "level-03": { id: "level-03", cases: [{ id: "visible", visibility: "visible" }] },
      "level-04": { id: "level-04", cases: [{ id: "visible", visibility: "visible" }] },
    });

    expect(result.ok).toBe(false);
    expect(result.errors).toContain(
      "level 4 references unknown validation missing-validation",
    );
  });

  test("requires checkpoint id multiples and level role", () => {
    const invalidCheckpoint = makeLevel({
      id: 2,
      kind: "checkpoint",
      reward: { xp: 30, badgeId: null },
      challenge: {
        ...makeLevel({ id: 2 }).challenge,
        validationId: "level-02",
      },
    });

    const validCheckpoint = makeLevel({
      id: 5,
      kind: "checkpoint",
      reward: { xp: 30, badgeId: "Signal Starter" },
      challenge: {
        ...makeLevel({ id: 5 }).challenge,
        validationId: "level-05",
      },
    });

    const result = validateCurriculum(
      [
        invalidCheckpoint,
        validCheckpoint,
      ],
      {
        "level-02": { id: "level-02", cases: [{ id: "visible", visibility: "visible" }] },
        "level-05": { id: "level-05", cases: [{ id: "visible", visibility: "visible" }] },
      },
    );

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("checkpoint level 2 id must be multiple of 5");
  });

  test("applies strict contiguous requirements when requested", () => {
    const levels = [
      makeLevel({ id: 1 }),
      makeLevel({ id: 2 }),
      makeLevel({ id: 3 }),
      makeLevel({ id: 5 }),
    ];

    const result = validateCurriculum(levels, {
      "level-01": { id: "level-01", cases: [{ id: "visible", visibility: "visible" }] },
      "level-02": { id: "level-02", cases: [{ id: "visible", visibility: "visible" }] },
      "level-03": { id: "level-03", cases: [{ id: "visible", visibility: "visible" }] },
      "level-05": { id: "level-05", cases: [{ id: "visible", visibility: "visible" }] },
    }, {
      requireContiguous: true,
    });

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("levels must be exactly 50");
    expect(result.errors).toContain("levels must be contiguous");
    expect(result.errors).toContain("level 5 must be checkpoint or final");
  });

  test("unit-1 has canonical metadata", () => {
    const validations = {
      "level-01": unit01Validations[0],
      "level-02": unit01Validations[1],
      "level-03": unit01Validations[2],
      "level-04": unit01Validations[3],
      "level-05": unit01Validations[4],
    };

    expect(unit01.map((level) => level.id)).toEqual([1, 2, 3, 4, 5]);
    expect(unit01[0]).toMatchObject({
      slug: "first-message",
      kind: "lesson",
      title: "First Message",
      reward: { xp: 10, badgeId: null },
    });
    expect(unit01[4]).toMatchObject({
      kind: "checkpoint",
      title: "Checkpoint: Hero Card",
      reward: { xp: 30, badgeId: "Signal Starter" },
    });
    expect(unit01[4].challenge.hints).toHaveLength(3);

    for (const level of unit01) {
      expect(validateLevel(level).ok).toBe(true);
    }

    const result = validateCurriculum([
      unit01[0],
      unit01[1],
      unit01[2],
      unit01[3],
      unit01[4],
    ], validations, {
      requireContiguous: false,
      requireAllLevels: false,
    });
    expect(result.ok).toBe(false);
    expect(result.errors).toContain("missing level 10");
  });
});
