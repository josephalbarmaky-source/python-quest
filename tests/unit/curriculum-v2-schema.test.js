import { describe, expect, test } from "vitest";
import {
  normalizeLevelV2,
  normalizeValidationV2,
  validateCurriculumV2,
} from "../../src/curriculum/v2/schema.js";
import {
  getLevelKind,
  getLevelReward,
  getUnitForLevel,
} from "../../src/curriculum/structure.js";

function makeLevel(id = 1, overrides = {}) {
  const kind = getLevelKind(id);
  const starter =
    id >= 86
      ? {
          kind: "carry-forward",
          code: "# Keep the earlier project code.",
          fromLevelId: id - 1,
          append: "\n# Add this stage here.",
        }
      : {
          kind: "inline",
          code: 'print("starter")',
          fromLevelId: null,
          append: "",
        };

  const base = {
    id,
    slug: `level-${id}`,
    unitId: getUnitForLevel(id).id,
    kind,
    title: `Level ${id}`,
    objective: `Complete the mission for level ${id}.`,
    permittedThroughLevel: id,
    introducedConcepts: [],
    lesson: {
      what: "Learn one small idea.",
      symbols:
        kind === "lesson"
          ? [{ code: "piece", meaning: "The new code piece." }]
          : [],
      example: {
        code: 'print("example")',
        stdout: "example",
        explanation: "The instruction prints the word shown in the result.",
      },
      why: "This helps with the next mission.",
    },
    challenge: {
      brief: "Complete this small mission.",
      allowedTools:
        kind === "checkpoint" || kind === "final" ? ["Earlier tools"] : [],
      successCriteria: ["Show the requested result."],
      constraints: ["Developer-only source rule."],
      starter,
      visibleCaseId: "visible",
      validationId: `level-${id}`,
      hints: [
        "Start with the example.",
        "Name each step.",
        "Check the result.",
      ],
      feedback: {
        "Check the result": "Compare each requested line with your result.",
      },
      success: "Mission complete.",
    },
    reward: getLevelReward(id),
    estimatedMinutes: {
      lesson: 6,
      checkpoint: 15,
      project: 12,
      final: 30,
    }[kind],
  };

  return {
    ...base,
    ...overrides,
    lesson: overrides.lesson ?? base.lesson,
    challenge: overrides.challenge ?? base.challenge,
    reward: overrides.reward ?? base.reward,
  };
}

function makeValidation(id = 1, overrides = {}) {
  const base = {
    id: `level-${id}`,
    policy: {
      permittedThroughLevel: id,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [],
      forbid: [],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [],
      },
    ],
  };

  return {
    ...base,
    ...overrides,
    policy: overrides.policy ?? base.policy,
    source: overrides.source ?? base.source,
    cases: overrides.cases ?? base.cases,
  };
}

function expectDeeplyFrozen(value) {
  expect(Object.isFrozen(value)).toBe(true);
  Object.values(value)
    .filter((nested) => nested !== null && typeof nested === "object")
    .forEach(expectDeeplyFrozen);
}

describe("normalizeLevelV2", () => {
  test("preserves an ordered, unbounded symbol table and deeply freezes JSON-safe output", () => {
    const symbols = [
      { code: "with", meaning: "Starts a safely managed block." },
      { code: "open", meaning: "Opens a named virtual file." },
      { code: '"notes.txt"', meaning: "Quotes surround the filename." },
      { code: ",", meaning: "Separates the filename and mode." },
      { code: '"w"', meaning: "Chooses writing mode." },
      { code: "as", meaning: "Gives the opened file a short name." },
      { code: "file", meaning: "Names the open file inside the block." },
      { code: ":", meaning: "Ends the safe-opening heading." },
      { code: "    ", meaning: "Indentation places work inside the block." },
      { code: "extra", meaning: "A tenth explanation proves there is no cap." },
    ];
    const raw = makeLevel(55, {
      lesson: { ...makeLevel(55).lesson, symbols },
    });

    const normalized = normalizeLevelV2(raw);

    expect(normalized.lesson.symbols).toEqual(symbols);
    expect(normalized.lesson.symbols).not.toBe(symbols);
    expect(normalized.challenge.constraints).toEqual([
      "Developer-only source rule.",
    ]);
    expect(JSON.parse(JSON.stringify(normalized))).toEqual(normalized);
    expectDeeplyFrozen(normalized);
  });

  test("rejects unknown keys at every learner-contract object boundary", () => {
    const cases = [
      [makeLevel(1, { surprise: true }), "unknown level keys"],
      [
        makeLevel(1, {
          lesson: { ...makeLevel(1).lesson, surprise: true },
        }),
        "unknown lesson keys",
      ],
      [
        makeLevel(1, {
          lesson: {
            ...makeLevel(1).lesson,
            symbols: [
              {
                code: "print",
                meaning: "Shows a value.",
                surprise: true,
              },
            ],
          },
        }),
        "unknown lesson.symbols[0] keys",
      ],
      [
        makeLevel(1, {
          lesson: {
            ...makeLevel(1).lesson,
            example: { ...makeLevel(1).lesson.example, surprise: true },
          },
        }),
        "unknown lesson.example keys",
      ],
      [
        makeLevel(1, {
          challenge: { ...makeLevel(1).challenge, surprise: true },
        }),
        "unknown challenge keys",
      ],
      [
        makeLevel(1, {
          challenge: {
            ...makeLevel(1).challenge,
            starter: { ...makeLevel(1).challenge.starter, surprise: true },
          },
        }),
        "unknown challenge.starter keys",
      ],
      [
        makeLevel(1, {
          reward: { ...makeLevel(1).reward, surprise: true },
        }),
        "unknown reward keys",
      ],
    ];

    for (const [level, message] of cases) {
      expect(() => normalizeLevelV2(level)).toThrow(message);
    }
  });

  test("requires exact symbol entries and symbols for lessons only", () => {
    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          lesson: { ...makeLevel(1).lesson, symbols: [] },
        }),
      ),
    ).toThrow("lesson.symbols must not be empty");
    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          lesson: {
            ...makeLevel(1).lesson,
            symbols: [{ code: "print", meaning: "" }],
          },
        }),
      ),
    ).toThrow("lesson.symbols[0].meaning must be a non-empty string");

    expect(() => normalizeLevelV2(makeLevel(6))).not.toThrow();
    expect(() => normalizeLevelV2(makeLevel(85))).not.toThrow();
    expect(() => normalizeLevelV2(makeLevel(89))).not.toThrow();
  });

  test("requires learner success criteria, hidden constraints, and exactly three hints", () => {
    for (const field of ["successCriteria", "constraints"]) {
      expect(() =>
        normalizeLevelV2(
          makeLevel(1, {
            challenge: { ...makeLevel(1).challenge, [field]: [] },
          }),
        ),
      ).toThrow(`challenge.${field} must not be empty`);
      expect(() =>
        normalizeLevelV2(
          makeLevel(1, {
            challenge: { ...makeLevel(1).challenge, [field]: [""] },
          }),
        ),
      ).toThrow(`challenge.${field}[0] must be a non-empty string`);
    }

    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          challenge: {
            ...makeLevel(1).challenge,
            hints: ["First.", "Second."],
          },
        }),
      ),
    ).toThrow("challenge requires exactly three hints");
  });

  test("requires nonempty allowed tools for checkpoints and final and type-checks them elsewhere", () => {
    for (const id of [6, 89]) {
      const challenge = { ...makeLevel(id).challenge };
      delete challenge.allowedTools;
      expect(() => normalizeLevelV2(makeLevel(id, { challenge }))).toThrow(
        "challenge.allowedTools is required",
      );
      expect(() =>
        normalizeLevelV2(
          makeLevel(id, {
            challenge: { ...makeLevel(id).challenge, allowedTools: [] },
          }),
        ),
      ).toThrow("challenge.allowedTools must not be empty");
    }

    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          challenge: {
            ...makeLevel(1).challenge,
            allowedTools: "print",
          },
        }),
      ),
    ).toThrow("challenge.allowedTools must be an array");

    const projectChallenge = { ...makeLevel(85).challenge };
    delete projectChallenge.allowedTools;
    expect(
      normalizeLevelV2(makeLevel(85, { challenge: projectChallenge })).challenge
        .allowedTools,
    ).toEqual([]);
  });

  test("enforces exact structure kinds, rewards, and cumulative starter lineage", () => {
    expect(() => normalizeLevelV2(makeLevel(6, { kind: "lesson" }))).toThrow(
      "level 6 kind must be checkpoint",
    );
    expect(() =>
      normalizeLevelV2(makeLevel(6, { reward: { xp: 10, badgeId: null } })),
    ).toThrow("level 6 reward.xp must be 30");
    expect(() =>
      normalizeLevelV2(
        makeLevel(6, { reward: { xp: 30, badgeId: "Wrong badge" } }),
      ),
    ).toThrow("level 6 reward.badgeId must be First Signal");
    expect(() =>
      normalizeLevelV2(
        makeLevel(86, {
          challenge: {
            ...makeLevel(86).challenge,
            starter: {
              ...makeLevel(86).challenge.starter,
              fromLevelId: 84,
            },
          },
        }),
      ),
    ).toThrow("level 86 starter must carry forward level 85");
    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          challenge: {
            ...makeLevel(1).challenge,
            starter: {
              ...makeLevel(1).challenge.starter,
              kind: "carry-forward",
              fromLevelId: 1,
            },
          },
        }),
      ),
    ).toThrow("level 1 starter must be inline");
  });

  test("rejects non-JSON values without invoking getters", () => {
    let getterInvoked = false;
    const unsafe = makeLevel();
    Object.defineProperty(unsafe, "title", {
      enumerable: true,
      get() {
        getterInvoked = true;
        return "Unsafe";
      },
    });

    expect(() => normalizeLevelV2(unsafe)).toThrow("level must be JSON-safe");
    expect(getterInvoked).toBe(false);
    expect(() =>
      normalizeLevelV2(makeLevel(1, { estimatedMinutes: Number.NaN })),
    ).toThrow("level must be JSON-safe");
  });

  test("accepts a later exact concept-policy hook without owning concept IDs", () => {
    const policy = {
      knownConceptIds: new Set(["TEST_CONCEPT"]),
      introducedConceptsForLevel: (id) => (id === 1 ? ["TEST_CONCEPT"] : []),
      permittedThroughLevelFor: () => 1,
    };
    const normalized = normalizeLevelV2(
      makeLevel(1, {
        introducedConcepts: ["TEST_CONCEPT"],
        permittedThroughLevel: 1,
      }),
      { conceptPolicy: policy },
    );

    expect(normalized.introducedConcepts).toEqual(["TEST_CONCEPT"]);
    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          introducedConcepts: ["FUTURE_CONCEPT"],
          permittedThroughLevel: 1,
        }),
        { conceptPolicy: policy },
      ),
    ).toThrow("unknown introduced concept FUTURE_CONCEPT");
  });
});

describe("normalizeValidationV2", () => {
  test("strictly validates, clones, and deeply freezes a JSON-safe validation", () => {
    const raw = makeValidation();
    const normalized = normalizeValidationV2(raw);

    expect(normalized).toEqual(raw);
    expect(normalized).not.toBe(raw);
    expectDeeplyFrozen(normalized);
  });

  test("rejects unknown nested keys and requires exactly one visible case", () => {
    expect(() =>
      normalizeValidationV2(makeValidation(1, { surprise: true })),
    ).toThrow("unknown validation keys");
    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          policy: { ...makeValidation().policy, surprise: true },
        }),
      ),
    ).toThrow("unknown validation.policy keys");
    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          source: { ...makeValidation().source, surprise: true },
        }),
      ),
    ).toThrow("unknown validation.source keys");
    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          cases: [{ ...makeValidation().cases[0], surprise: true }],
        }),
      ),
    ).toThrow("unknown validation case keys");
    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          cases: [{ ...makeValidation().cases[0], visibility: "hidden" }],
        }),
      ),
    ).toThrow("validation requires exactly one visible case");
  });
});

describe("validateCurriculumV2", () => {
  test("cross-checks level validation IDs, visible cases, and policy boundaries", () => {
    expect(
      validateCurriculumV2([makeLevel()], [makeValidation()], {
        requireAllLevels: false,
      }),
    ).toEqual({ ok: true, errors: [] });

    const result = validateCurriculumV2(
      [makeLevel()],
      [
        makeValidation(1, {
          policy: { ...makeValidation().policy, permittedThroughLevel: 2 },
        }),
      ],
      { requireAllLevels: false },
    );
    expect(result.ok).toBe(false);
    expect(result.errors).toContain(
      "validation level-1 permittedThroughLevel must equal level boundary 1",
    );
  });

  test("requires the complete 89-level catalog by default", () => {
    const result = validateCurriculumV2([makeLevel()], [makeValidation()]);

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("missing level 2");
    expect(result.errors).toContain("missing level 89");
  });

  test("reports duplicate IDs and slugs without requiring the not-yet-authored catalog", () => {
    const result = validateCurriculumV2(
      [makeLevel(), makeLevel(1, { slug: "level-1" })],
      [makeValidation()],
      { requireAllLevels: false },
    );

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("duplicate level id 1");
    expect(result.errors).toContain("duplicate level slug level-1");
  });
});
