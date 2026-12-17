import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import * as curriculumSchema from "../../tests/fixtures/legacy/curriculum/schema.js";
import {
  concepts,
  profileFor,
} from "../../tests/fixtures/legacy/curriculum/concepts.js";
import unit01 from "../../tests/fixtures/legacy/curriculum/units/unit-01-base-camp.js";
import { validations as unit01Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-01.js";
import { nearMisses as unit01NearMisses } from "../fixtures/near-misses/unit-01.js";

const { MINUTES_BY_KIND, normalizeLevel, validateLevel, validateCurriculum } =
  curriculumSchema;

const BADGES = [
  "Signal Starter",
  "Path Chooser",
  "Loop Ranger",
  "List Keeper",
  "Collection Cartographer",
  "Function Smith",
  "Safe Scripter",
  "Module Scout",
  "Object Builder",
  "Python Trailblazer",
];

const CONCEPT_UNLOCK_LEVELS = [
  1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 16, 17, 18, 21, 22, 23, 24, 26, 27, 28,
  29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44,
];

function expectedPermittedThroughLevel(id) {
  return CONCEPT_UNLOCK_LEVELS.filter((unlockLevel) => unlockLevel <= id).at(
    -1,
  );
}

function expectedKindFor(id) {
  if (id === 50) {
    return "final";
  }
  if (id >= 46) {
    return "project";
  }
  if (id % 5 === 0) {
    return "checkpoint";
  }
  return "lesson";
}

function expectedRewardFor(id) {
  if (id === 50) {
    return { xp: 50, badgeId: BADGES[9] };
  }
  if (id % 5 === 0) {
    return { xp: 30, badgeId: BADGES[id / 5 - 1] };
  }
  return { xp: 10, badgeId: null };
}

function makeLevel(overrides = {}) {
  const id = overrides.id ?? 1;

  return {
    id,
    slug: `level-${String(id).padStart(2, "0")}`,
    unitId: Math.floor((id - 1) / 5) + 1,
    kind: expectedKindFor(id),
    title: `Level ${id}`,
    objective: `Build a small learner step for level ${id}.`,
    permittedThroughLevel: expectedPermittedThroughLevel(id),
    introducedConcepts: concepts
      .filter(({ unlockLevel }) => unlockLevel === id)
      .map(({ id: conceptId }) => conceptId),
    lesson: {
      what: `Learn one idea at level ${id}.`,
      why: "Use it in the next mission.",
      example: {
        code: 'print("ok")',
        stdout: "ok",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: `Run code for level ${id}.`,
      constraints: ["Visible stdout must match the mission."],
      starter: {
        kind: "inline",
        code: 'print("starter")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: `level-${String(id).padStart(2, "0")}`,
      hints: ["Hint one.", "Hint two.", "Hint three."],
      feedback: {
        "Output mismatch": "Check the visible console output.",
      },
      success: "Mission complete.",
    },
    reward: expectedRewardFor(id),
    ...overrides,
  };
}

function makeValidation(id = "level-01", overrides = {}) {
  const levelId = Number(id.slice(-2));
  const base = {
    id,
    policy: {
      permittedThroughLevel: expectedPermittedThroughLevel(levelId),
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

describe("normalizeLevel", () => {
  test("fills exact defaults and deeply freezes output", () => {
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
    expect(Object.isFrozen(level.challenge.feedback)).toBe(true);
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

  test("enforces the spec word limits rather than character limits", () => {
    const fiftyFiveWords = Array.from({ length: 55 }, () => "word").join(" ");
    const fiftySixWords = `${fiftyFiveWords} word`;
    const thirtyWords = Array.from({ length: 30 }, () => "word").join(" ");
    const thirtyOneWords = `${thirtyWords} word`;

    expect(() =>
      normalizeLevel(
        makeLevel({
          lesson: {
            ...makeLevel().lesson,
            what: fiftyFiveWords,
            why: thirtyWords,
          },
        }),
      ),
    ).not.toThrow();
    expect(() =>
      normalizeLevel(
        makeLevel({
          lesson: { ...makeLevel().lesson, what: fiftySixWords },
        }),
      ),
    ).toThrow("what must be at most 55 words");
    expect(() =>
      normalizeLevel(
        makeLevel({
          lesson: { ...makeLevel().lesson, why: thirtyOneWords },
        }),
      ),
    ).toThrow("why must be at most 30 words");
  });

  test("enforces exact level cadence, mapping, rewards, concepts, and minutes", () => {
    expect(() =>
      normalizeLevel(makeLevel({ id: 2, permittedThroughLevel: 3 })),
    ).toThrow("level 2 permittedThroughLevel must be 2");
    expect(() => normalizeLevel(makeLevel({ id: 6, unitId: 1 }))).toThrow(
      "unitId must match level id",
    );
    expect(() => normalizeLevel(makeLevel({ id: 5, kind: "lesson" }))).toThrow(
      "level 5 kind must be checkpoint",
    );
    expect(() =>
      normalizeLevel(makeLevel({ id: 50, kind: "checkpoint" })),
    ).toThrow("level 50 kind must be final");
    expect(() => normalizeLevel(makeLevel({ id: 46, kind: "lesson" }))).toThrow(
      "level 46 kind must be project",
    );
    expect(() =>
      normalizeLevel(makeLevel({ id: 2, reward: { xp: 30, badgeId: null } })),
    ).toThrow("level 2 reward.xp must be 10");
    expect(() =>
      normalizeLevel(makeLevel({ id: 5, reward: { xp: 30, badgeId: null } })),
    ).toThrow("level 5 reward.badgeId must be Signal Starter");
    expect(() =>
      normalizeLevel(makeLevel({ introducedConcepts: ["C_UNKNOWN"] })),
    ).toThrow("unknown introduced concept C_UNKNOWN");
    expect(() =>
      normalizeLevel(makeLevel({ introducedConcepts: ["C_PRINT", "C_PRINT"] })),
    ).toThrow("duplicate introduced concept C_PRINT");
    expect(() =>
      normalizeLevel(
        makeLevel({ id: 2, introducedConcepts: ["C_INTEGER_LITERAL"] }),
      ),
    ).toThrow(
      "introducedConcepts must exactly match concepts unlocking at level 2",
    );
    expect(() =>
      normalizeLevel(makeLevel({ id: 5, introducedConcepts: ["C_F_STRING"] })),
    ).toThrow(
      "introducedConcepts must exactly match concepts unlocking at level 5",
    );
    expect(() => normalizeLevel(makeLevel({ estimatedMinutes: 7 }))).toThrow(
      "estimatedMinutes must use kind default value",
    );
  });

  test("derives exact permitted boundaries from concept unlock rows", () => {
    expect(normalizeLevel(makeLevel({ id: 4 })).permittedThroughLevel).toBe(4);
    expect(normalizeLevel(makeLevel({ id: 5 })).permittedThroughLevel).toBe(4);
    expect(normalizeLevel(makeLevel({ id: 10 })).permittedThroughLevel).toBe(9);
    expect(normalizeLevel(makeLevel({ id: 14 })).permittedThroughLevel).toBe(
      13,
    );
    expect(normalizeLevel(makeLevel({ id: 25 })).permittedThroughLevel).toBe(
      24,
    );
    expect(normalizeLevel(makeLevel({ id: 40 })).permittedThroughLevel).toBe(
      39,
    );
    expect(normalizeLevel(makeLevel({ id: 45 })).permittedThroughLevel).toBe(
      44,
    );
    expect(normalizeLevel(makeLevel({ id: 50 })).permittedThroughLevel).toBe(
      44,
    );
  });
});

describe("validation normalization", () => {
  test("normalizes a closed declarative record and deeply freezes it", () => {
    const normalized = curriculumSchema.normalizeValidation(
      makeValidation("level-01", {
        source: {
          require: [
            { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
          ],
          forbid: [],
        },
        cases: [
          {
            id: "visible",
            visibility: "visible",
            inputs: [],
            seedFiles: {},
            setup: [
              { op: "bindValue", value: { score: 6 }, bind: "payload" },
              { op: "snapshot", target: { ref: "payload" }, bind: "before" },
            ],
            assertions: [
              {
                type: "bindingValue",
                actual: { ref: "payload.score" },
                value: 6,
              },
              {
                type: "notMutated",
                actual: { ref: "payload" },
                before: { ref: "before" },
              },
            ],
          },
        ],
      }),
    );

    expect(normalized.id).toBe("level-01");
    expect(Object.isFrozen(normalized)).toBe(true);
    expect(Object.isFrozen(normalized.source.require[0])).toBe(true);
    expect(Object.isFrozen(normalized.cases[0].setup[0].value)).toBe(true);
    expect(Object.isFrozen(normalized.cases[0].assertions)).toBe(true);
  });

  test.each([
    ["validation field", { unexpected: true }, "unknown validation keys"],
    [
      "policy field",
      {
        policy: {
          permittedThroughLevel: 1,
          allowedImports: [],
          fileAccess: false,
          callback: "no",
        },
      },
      "unknown validation.policy keys",
    ],
    [
      "source field",
      { source: { require: [], forbid: [], mode: "open" } },
      "unknown validation.source keys",
    ],
    [
      "matcher kind",
      {
        source: {
          require: [{ kind: "statement", node: "Assign" }],
          forbid: [],
        },
      },
      "unknown matcher kind statement",
    ],
    [
      "matcher field",
      {
        source: {
          require: [{ kind: "node", node: "Expr", arbitrary: true }],
          forbid: [],
        },
      },
      "unknown node matcher keys",
    ],
    [
      "relationship type",
      {
        source: {
          require: [{ kind: "relationship", type: "runArbitraryCode" }],
          forbid: [],
        },
      },
      "unknown relationship type runArbitraryCode",
    ],
    [
      "case field",
      { cases: [{ ...makeValidation().cases[0], arbitrary: true }] },
      "unknown validation case keys",
    ],
    [
      "setup operation",
      {
        cases: [
          {
            ...makeValidation().cases[0],
            setup: [{ op: "runCode", code: "pass" }],
          },
        ],
      },
      "unknown setup operation runCode",
    ],
    [
      "setup field",
      {
        cases: [
          {
            ...makeValidation().cases[0],
            setup: [
              { op: "bindValue", value: 1, bind: "value", arbitrary: true },
            ],
          },
        ],
      },
      "unknown bindValue setup keys",
    ],
    [
      "assertion type",
      {
        cases: [
          {
            ...makeValidation().cases[0],
            assertions: [{ type: "callback", function: "grade" }],
          },
        ],
      },
      "unknown assertion type callback",
    ],
    [
      "assertion field",
      {
        cases: [
          {
            ...makeValidation().cases[0],
            assertions: [{ type: "stdoutExact", value: "ok", arbitrary: true }],
          },
        ],
      },
      "unknown stdoutExact assertion keys",
    ],
  ])("rejects unknown %s", (_label, overrides, message) => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", overrides),
      ),
    ).toThrow(message);
  });

  test("rejects callbacks, non-JSON values, and non-reference snapshots", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [{ op: "bindValue", value: () => 6, bind: "value" }],
            },
          ],
        }),
      ),
    ).toThrow("validation must be JSON-safe");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [
                {
                  op: "bindValue",
                  value: { missing: undefined },
                  bind: "value",
                },
              ],
            },
          ],
        }),
      ),
    ).toThrow("validation must be JSON-safe");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [
                {
                  op: "snapshot",
                  target: { value: "not-a-reference" },
                  bind: "before",
                },
              ],
            },
          ],
        }),
      ),
    ).toThrow("snapshot.target must be a reference");
  });

  test.each([
    [
      "bindValue",
      [{ op: "bindValue", value: 1 }],
      "bindValue.bind must be a binding name",
    ],
    [
      "construct",
      [{ op: "construct", className: "Hero", args: [] }],
      "construct.bind must be a binding name",
    ],
    [
      "snapshot",
      [
        { op: "bindValue", value: { score: 6 }, bind: "payload" },
        { op: "snapshot", target: { ref: "payload" } },
      ],
      "snapshot.bind must be a binding name",
    ],
    [
      "instrumentFunctions",
      [{ op: "instrumentFunctions", names: ["load_entries"] }],
      "instrumentFunctions.bind must be a binding name",
    ],
  ])("requires the mandatory %s setup binding", (_op, setup, message) => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup,
            },
          ],
        }),
      ),
    ).toThrow(message);
  });

  test("rejects invalid case counts, visibility, duplicate case ids, and duplicate bindings", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", { cases: [] }),
      ),
    ).toThrow("validation requires 1-6 cases");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: Array.from({ length: 7 }, (_, index) => ({
            ...makeValidation().cases[0],
            id: `case-${index}`,
            visibility: index === 0 ? "visible" : "hidden",
          })),
        }),
      ),
    ).toThrow("validation requires 1-6 cases");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [{ ...makeValidation().cases[0], visibility: "hidden" }],
        }),
      ),
    ).toThrow("validation requires exactly one visible case");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            makeValidation().cases[0],
            { ...makeValidation().cases[0], visibility: "hidden" },
          ],
        }),
      ),
    ).toThrow("duplicate validation case id visible");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [
                { op: "bindValue", value: 1, bind: "same" },
                { op: "bindValue", value: 2, bind: "same" },
              ],
            },
          ],
        }),
      ),
    ).toThrow("duplicate setup binding same");
  });

  test("validates references structurally and against prior bindings", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [
                {
                  op: "snapshot",
                  target: { ref: "missing.value" },
                  bind: "before",
                },
              ],
            },
          ],
        }),
      ),
    ).toThrow("references unknown binding missing");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-01", {
          cases: [
            {
              ...makeValidation().cases[0],
              setup: [
                { op: "bindValue", value: 1, bind: "value" },
                {
                  op: "snapshot",
                  target: { ref: "value", extra: true },
                  bind: "before",
                },
              ],
            },
          ],
        }),
      ),
    ).toThrow("snapshot.target must be a reference");
  });
});

describe("classScenario validation", () => {
  function makeClassScenario(overrides = {}) {
    return {
      type: "classScenario",
      className: "Hero",
      args: [{ ref: "seed" }],
      steps: [
        {
          op: "call",
          method: "advance",
          args: [{ ref: "seed" }],
          bind: "advanceResult",
        },
        { op: "inspectReturn", actual: { ref: "advanceResult" } },
        {
          op: "inspectAttribute",
          attribute: "level",
          bind: "levelValue",
        },
      ],
      returns: [{ actual: { ref: "advanceResult" }, value: 6 }],
      attributes: [{ actual: { ref: "levelValue" }, value: 6 }],
      ...overrides,
    };
  }

  function makeClassScenarioValidation(assertion) {
    return makeValidation("level-41", {
      cases: [
        {
          id: "visible",
          visibility: "visible",
          inputs: [],
          seedFiles: {},
          setup: [{ op: "bindValue", value: 1, bind: "seed" }],
          assertions: [assertion],
        },
      ],
    });
  }

  test("normalizes the exact closed classScenario shape", () => {
    const validation = curriculumSchema.normalizeValidation(
      makeClassScenarioValidation(makeClassScenario()),
    );

    expect(validation.cases[0].assertions[0]).toEqual(makeClassScenario());
    expect(Object.isFrozen(validation.cases[0].assertions[0].returns[0])).toBe(
      true,
    );
  });

  test.each([
    [
      "missing returns",
      (() => {
        const scenario = makeClassScenario();
        delete scenario.returns;
        return scenario;
      })(),
      "classScenario.returns must be an array",
    ],
    [
      "unknown step field",
      makeClassScenario({
        steps: [
          {
            op: "call",
            method: "advance",
            args: [],
            bind: "result",
            code: "pass",
          },
        ],
      }),
      "unknown classScenario call keys",
    ],
    [
      "missing call binding",
      makeClassScenario({
        steps: [{ op: "call", method: "advance", args: [] }],
        returns: [],
        attributes: [],
      }),
      "classScenario call.bind must be a binding name",
    ],
    [
      "forward nested reference",
      makeClassScenario({
        steps: [
          {
            op: "call",
            method: "advance",
            args: [{ payload: { ref: "later" } }],
            bind: "result",
          },
          {
            op: "inspectAttribute",
            attribute: "level",
            bind: "later",
          },
        ],
        returns: [],
        attributes: [],
      }),
      "classScenario call.args[0].payload references unknown binding later",
    ],
    [
      "duplicate outer binding",
      makeClassScenario({
        steps: [
          {
            op: "call",
            method: "advance",
            args: [],
            bind: "seed",
          },
        ],
        returns: [],
        attributes: [],
      }),
      "duplicate classScenario binding seed",
    ],
    [
      "unknown return field",
      makeClassScenario({
        returns: [
          {
            actual: { ref: "advanceResult" },
            value: 6,
            callback: "grade",
          },
        ],
      }),
      "unknown classScenario return keys",
    ],
    [
      "missing attribute expectation",
      makeClassScenario({
        attributes: [{ actual: { ref: "levelValue" } }],
      }),
      "classScenario attribute requires exactly one of value or expected",
    ],
    [
      "unknown expectation reference",
      makeClassScenario({
        returns: [
          {
            actual: { ref: "advanceResult" },
            expected: { ref: "missing" },
          },
        ],
      }),
      "classScenario return.expected references unknown binding missing",
    ],
  ])("rejects %s", (_label, scenario, message) => {
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeClassScenarioValidation(scenario),
      ),
    ).toThrow(message);
  });
});

describe("validateCurriculum", () => {
  test("validates unique ids and slugs", () => {
    const levels = [
      makeLevel({ id: 1, slug: "level-a" }),
      makeLevel({ id: 2, slug: "level-a" }),
    ];

    const result = validateCurriculum(
      levels,
      [makeValidation("level-01"), makeValidation("level-02")],
      { requireAllLevels: false },
    );
    expect(result.ok).toBe(false);
    expect(result.errors).toContain("duplicate level slug level-a");
  });

  test("verifies validation references and policy levels", () => {
    const missing = makeLevel({
      id: 4,
      challenge: {
        ...makeLevel({ id: 4 }).challenge,
        validationId: "missing-validation",
      },
    });
    const wrongPolicy = makeLevel({ id: 3 });

    const result = validateCurriculum(
      [missing, wrongPolicy],
      [
        makeValidation("level-04"),
        makeValidation("level-03", {
          policy: {
            permittedThroughLevel: 2,
            allowedImports: [],
            fileAccess: false,
          },
        }),
      ],
      { requireAllLevels: false },
    );

    expect(result.ok).toBe(false);
    expect(result.errors).toContain(
      "level 4 references unknown validation missing-validation",
    );
    expect(result.errors).toContain(
      "validation level-03 permittedThroughLevel must equal level boundary 3",
    );
  });

  test("detects duplicate validation ids", () => {
    const result = validateCurriculum(
      [makeLevel({ id: 1 })],
      [makeValidation("level-01"), makeValidation("level-01")],
      { requireAllLevels: false },
    );

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("duplicate validation id level-01");
  });

  test("applies strict contiguous requirements when requested", () => {
    const levels = [
      makeLevel({ id: 1 }),
      makeLevel({ id: 2 }),
      makeLevel({ id: 3 }),
      makeLevel({ id: 5 }),
    ];

    const result = validateCurriculum(
      levels,
      [
        makeValidation("level-01"),
        makeValidation("level-02"),
        makeValidation("level-03"),
        makeValidation("level-05"),
      ],
      { requireContiguous: true, requireAllLevels: true },
    );

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("levels must be exactly 50");
    expect(result.errors).toContain("levels must be contiguous");
  });
});

const UNIT_01_LEVELS = [
  {
    id: 1,
    slug: "first-message",
    unitId: 1,
    kind: "lesson",
    title: "First Message",
    objective:
      "Use `print()` to tell Python to show `Hello, Python!` as your program’s output.",
    permittedThroughLevel: 1,
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    lesson: {
      what: "`print()` tells Python to show something. Matching quote marks identify the text you want Python to show.",
      why: "The text your program displays is its output, so you can see what your code asked Python to show.",
      example: {
        code: 'print("Trail ready")',
        stdout: "Trail ready",
        explanation:
          "`print()` tells Python to show the text between the matching quote marks, so `Trail ready` appears as the program’s output.",
      },
    },
    challenge: {
      brief: "Use `print()` to show exactly `Hello, Python!` on one line.",
      constraints: [
        "Use one `print()` line.",
        "Put `Hello, Python!` between matching quote marks.",
        "Your program’s output must be exactly `Hello, Python!` with no extra text.",
      ],
      starter: {
        kind: "inline",
        code: "# Print the mission phrase on the next line.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-01",
      hints: [
        "Start with `print()`; it tells Python to show something.",
        "Put `Hello, Python!` between matching quote marks inside the parentheses.",
        'Your line can be `print("Hello, Python!")`.',
      ],
      feedback: {
        "Missing quotes": "Text needs matching quotes.",
        "Wrong case or punctuation":
          "The console text must match the mission exactly.",
      },
      success: "Signal received. Your first Python message is live.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 2,
    slug: "number-machines",
    unitId: 1,
    kind: "lesson",
    title: "Number Machines",
    objective:
      "Build and print a numeric expression using addition, multiplication, and Python's order of operations.",
    permittedThroughLevel: 2,
    introducedConcepts: ["C_INTEGER_LITERAL", "C_ARITHMETIC"],
    lesson: {
      what: "An expression combines values and operators to make a new value. Python multiplies before it adds unless parentheses change the order.",
      why: "Programs become useful when they calculate instead of only repeating text.",
      example: {
        code: "print(4 + 3 * 2)",
        stdout: "10",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Use multiplication and addition in the argument to `print()` to produce `17`.",
      constraints: [
        "Require `print` whose argument contains both `Mult` and `Add` AST operators.",
        "Visible stdout is exactly `17`; a literal-only print fails source validation.",
      ],
      starter: {
        kind: "inline",
        code: "# Replace 0 with one expression that uses * and +.\nprint(0)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-02",
      hints: [
        "Build the number instead of typing 17 directly.",
        "Find a multiplication result close to 17, then add the remainder.",
        "`3 * 5 + 2` has the right shape.",
      ],
      feedback: {
        "Direct `print(17)`":
          "Use both multiplication and addition so Python does the calculation.",
        "Output other than 17": "Check multiplication-before-addition.",
      },
      success: "The number machine is humming.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 3,
    slug: "pack-a-variable",
    unitId: 1,
    kind: "lesson",
    title: "Pack a Variable",
    objective: "Assign a value to a variable and use that variable later.",
    permittedThroughLevel: 3,
    introducedConcepts: ["C_NAME", "C_ASSIGNMENT"],
    lesson: {
      what: "A variable is a name attached to a value. Assignment uses `=` to store the value, and the name can be used again.",
      why: "Names make data easier to reuse and change.",
      example: {
        code: 'direction = "east"\nprint(direction)',
        stdout: "east",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Store `north` in the variable `direction`, then print the variable.",
      constraints: [
        "Require assignment to `direction`; require `print(direction)` through a `Name` node.",
        "Visible stdout is exactly `north`.",
      ],
      starter: {
        kind: "inline",
        code: 'direction = "change me"\n# Print the variable, not a second copy of the text.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-03",
      hints: [
        "Change the value on the assignment line.",
        "Use the name `direction` inside `print()`.",
        "Your second executable line can be `print(direction)`.",
      ],
      feedback: {
        'Printing `"north"` directly':
          "Print the stored variable so the name is actually used.",
        "Using `==`": "One `=` stores a value; two compare values later.",
      },
      success: "Your first variable is packed and ready.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 4,
    slug: "build-a-message",
    unitId: 1,
    kind: "lesson",
    title: "Build a Message",
    objective: "Insert variables into an f-string.",
    permittedThroughLevel: 4,
    introducedConcepts: ["C_F_STRING"],
    lesson: {
      what: "An f-string starts with `f` before the opening quote. Names inside braces are replaced by their current values.",
      why: "F-strings make readable messages from changing data.",
      example: {
        code: 'name = "Ari"\nprint(f"Guide: {name}")',
        stdout: "Guide: Ari",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print exactly `Mira is the navigator` using one f-string and both variables.",
      constraints: [
        "Require a `JoinedStr` containing `name` and `role`; require one print.",
        "Visible stdout is exact.",
      ],
      starter: {
        kind: "inline",
        code: 'name = "Mira"\nrole = "navigator"\n# Print one f-string using both variables.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-04",
      hints: [
        "Put `f` before the opening quote.",
        "Use `{name}` and `{role}` where their values belong.",
        'The message shape is `f"{name} is the {role}"`.',
      ],
      feedback: {
        "Literal braces": "An f-string needs `f` before its quote.",
        "Repeating literal values": "Use both variable names inside braces.",
      },
      success: "Your message now changes with its data.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 5,
    slug: "hero-card",
    unitId: 1,
    kind: "checkpoint",
    title: "Checkpoint: Hero Card",
    objective:
      "Combine printing, arithmetic, variables, and f-strings in a two-line hero card.",
    permittedThroughLevel: 4,
    introducedConcepts: [],
    lesson: {
      what: "A small program can calculate values, store them under clear names, and format them into useful output.",
      why: "This is the complete pattern behind many simple reports.",
      example: {
        code: 'pilot = "Ada"\nscore = 4 + 5\nprint(f"{pilot}: {score}")',
        stdout: "Ada: 9",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Set `hero` to `Nova`, calculate level 6 with a multiplication expression, set `place` to `Base Camp`, then print `Hero: Nova` and `Level 6 at Base Camp` on separate lines.",
      constraints: [
        "Require assignments to all three names, `level` value from a `Mult` expression, two f-string print calls, and exact two-line stdout.",
        "No hidden data case is needed because source structure supplies integrity.",
      ],
      starter: {
        kind: "inline",
        code: 'hero = "change me"\nlevel = 0\nplace = "change me"\n\n# Print the two requested lines with f-strings.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-05",
      hints: [
        "Finish the three variables before printing.",
        "Make 6 with multiplication, such as two factors.",
        "The second line needs all of `level`, `at`, and `place` in one f-string.",
      ],
      feedback: {
        "One combined line": "Use two separate `print()` calls.",
        "Literal level 6":
          "The checkpoint asks Python to calculate the level with multiplication.",
      },
      success: "Hero card complete. Base Camp is behind you.",
    },
    reward: { xp: 30, badgeId: "Signal Starter" },
    estimatedMinutes: 15,
  },
];

const visibleCase = (stdout) => ({
  id: "visible",
  visibility: "visible",
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
  ],
});

const UNIT_01_VALIDATIONS = [
  {
    id: "level-01",
    policy: { permittedThroughLevel: 1, allowedImports: [], fileAccess: false },
    source: {
      require: [
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "Constant", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsHaveArgumentNode",
          call: "print",
          argumentIndex: 0,
          node: "Constant",
          count: 1,
          valueType: "string",
        },
        {
          kind: "relationship",
          type: "executableStatementCount",
          count: 1,
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("Hello, Python!")],
  },
  {
    id: "level-02",
    policy: { permittedThroughLevel: 2, allowedImports: [], fileAccess: false },
    source: {
      require: [
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        {
          kind: "operator",
          node: "BinOp",
          operator: "Mult",
          withinCall: "print",
        },
        {
          kind: "operator",
          node: "BinOp",
          operator: "Add",
          withinCall: "print",
        },
        {
          kind: "relationship",
          type: "callArgumentComputation",
          call: "print",
          argumentIndex: 0,
          operators: ["Mult", "Add"],
          disallowedLiteralValues: [17],
          requireOperatorContribution: true,
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("17")],
  },
  {
    id: "level-03",
    policy: { permittedThroughLevel: 3, allowedImports: [], fileAccess: false },
    source: {
      require: [
        { kind: "assignment", target: "direction" },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callArgumentIsName",
          call: "print",
          argumentIndex: 0,
          name: "direction",
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("north")],
  },
  {
    id: "level-04",
    policy: { permittedThroughLevel: 4, allowedImports: [], fileAccess: false },
    source: {
      require: [
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsHaveArgumentNode",
          call: "print",
          argumentIndex: 0,
          node: "JoinedStr",
          count: 1,
        },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["{name} is the {role}"],
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("Mira is the navigator")],
  },
  {
    id: "level-05",
    policy: { permittedThroughLevel: 4, allowedImports: [], fileAccess: false },
    source: {
      require: [
        { kind: "assignment", target: "hero" },
        { kind: "assignment", target: "level", valueNode: "BinOp" },
        { kind: "assignment", target: "place" },
        {
          kind: "relationship",
          type: "assignmentValueComputation",
          target: "level",
          operator: "Mult",
          disallowedLiteralValues: [6],
          requireOperatorContribution: true,
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 2, max: 2 },
        {
          kind: "relationship",
          type: "callsHaveArgumentNode",
          call: "print",
          argumentIndex: 0,
          node: "JoinedStr",
          count: 2,
        },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["Hero: {hero}", "Level {level} at {place}"],
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("Hero: Nova\nLevel 6 at Base Camp")],
  },
];

describe("Unit 1 corrective gate", () => {
  test("Unit 1 has the exact five learner records", () => {
    expect(unit01).toEqual(UNIT_01_LEVELS);
    for (const level of unit01) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("Unit 1 uses only exact canonical validation records", () => {
    expect(unit01Validations).toEqual(UNIT_01_VALIDATIONS);
    for (const validation of unit01Validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
  });

  test("Unit 1 includes the exact near-miss inventory with three checkpoint misses", () => {
    expect(unit01NearMisses).toEqual([
      {
        levelId: 1,
        code: 'print("Hello, Python?")',
        caseId: "requires-string-literal",
        expectedFailure: "visible_mismatch",
        visible: "Hello, Python?",
      },
      {
        levelId: 2,
        code: "print(17)",
        caseId: "missing-operators",

        expectedFailure: "missing_requirement",
        visible: "17",
      },
      {
        levelId: 2,
        code: "print(17 + 0 * 1)",
        caseId: "dead-operator-shortcut",

        expectedFailure: "missing_requirement",
        visible: "17",
      },
      {
        levelId: 3,
        code: 'print("north")\ndirection = "north"',
        caseId: "prints-literal",

        expectedFailure: "missing_requirement",
        visible: "north",
      },
      {
        levelId: 3,
        code: 'direction = "north"\nprint(direction * 0 + "north")',
        caseId: "dead-variable-use",

        expectedFailure: "missing_requirement",
        visible: "north",
      },
      {
        levelId: 4,
        code: 'name = "Mira"\nrole = "navigator"\nprint(name + " is the " + role)',
        caseId: "uses-string-concatenation",

        expectedFailure: "missing_requirement",
        visible: "Mira is the navigator",
      },
      {
        levelId: 4,
        code: 'name = "Mira"\nrole = "navigator"\nprint(f"Mira is the navigator{name * 0}{role * 0}")',
        caseId: "hard-coded-f-string-template",

        expectedFailure: "missing_requirement",
        visible: "Mira is the navigator",
      },
      {
        levelId: 5,
        caseId: "wrong-output-order",
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Level {level} at {place}")\nprint(f"Hero: {hero}")',
        expectedFailure: "visible_mismatch",
        visible: "Level 6 at Base Camp\nHero: Nova",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 6\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
        caseId: "literal-level",

        expectedFailure: "missing_requirement",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero} Level {level} at {place}")',
        caseId: "one-combined-line",

        expectedFailure: "missing_requirement",
        visible: "Hero: Nova Level 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 6 * 1\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
        caseId: "dead-level-computation",

        expectedFailure: "missing_requirement",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: Nova{hero * 0}")\nprint(f"Level 6 at Base Camp{\'\' * level}{place * 0}")',
        caseId: "hard-coded-hero-card-template",

        expectedFailure: "missing_requirement",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
    ]);
    expect(
      unit01NearMisses.filter(({ levelId }) => levelId === 5),
    ).toHaveLength(5);
  });
});

const UNIT_02_LEVELS = [
  {
    id: 6,
    slug: "ask-the-player",
    unitId: 2,
    kind: "lesson",
    title: "Ask the Player",
    objective: "Read one text value with `input()` and use it in output.",
    permittedThroughLevel: 6,
    introducedConcepts: ["C_INPUT"],
    lesson: {
      what: "`input()` pauses for one answer and returns that answer as text. In Trailcraft, the mission supplies test answers automatically.",
      why: "Input lets the same program respond to different people.",
      example: {
        code: 'city = input()\nprint(f"Next stop: {city}")',
        stdout: "Next stop: Lyon",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Read one name and print `Welcome, NAME!`.",
      constraints: [
        "Require one assigned `input()` call and an f-string using that variable.",
        "Visible input `Mira` -> `Welcome, Mira!`; hidden `Ada` and `Bo` must produce matching greetings.",
        "Exactly one input must be consumed.",
      ],
      starter: {
        kind: "inline",
        code: "name = input()\n# Greet the supplied name with an f-string.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-06",
      hints: [
        "`input()` already gives you text.",
        "Store the answer, then place that variable in an f-string.",
        'Use the shape `print(f"Welcome, {name}!")`.',
      ],
      feedback: {
        "printing-the-word-name":
          "Put the variable in braces inside an f-string.",
        "calling-input-twice": "This mission provides exactly one answer.",
      },
      success: "Your program answered a real traveler.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 7,
    slug: "text-into-numbers",
    unitId: 2,
    kind: "lesson",
    title: "Text into Numbers",
    objective: "Convert input text with `int()` and multiply two numbers.",
    permittedThroughLevel: 7,
    introducedConcepts: ["C_INT_CONVERSION"],
    lesson: {
      what: "`input()` returns text, even when the answer looks numeric. `int(text)` converts whole-number text into a number.",
      why: "Conversion lets user answers participate in calculations.",
      example: {
        code: "age = int(input())\nprint(age + 1)",
        stdout: "10",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Read width and height, convert both with `int()`, and print the rectangular area.",
      constraints: [
        "Require two input calls, two conversions using `int`, and multiplication.",
        "Visible `4`, `3` -> `12`; hidden `7`, `5` -> `35` and `1`, `9` -> `9`.",
      ],
      starter: {
        kind: "inline",
        code: "width_text = input()\nheight_text = input()\n\n# Convert both answers, then print their product.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-07",
      hints: [
        "Convert each stored text answer before multiplying.",
        "Area is width times height.",
        "A conversion line can look like `width = int(width_text)`.",
      ],
      feedback: {
        "concatenated-text-such-as-43":
          "Convert both answers before using `*`.",
        "one-input-call": "The mission supplies width first and height second.",
      },
      success: "Text became numbers, and the area checks out.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 8,
    slug: "true-or-false",
    unitId: 2,
    kind: "lesson",
    title: "True or False",
    objective: "Produce booleans with greater-than and equality comparisons.",
    permittedThroughLevel: 8,
    introducedConcepts: ["C_COMPARISON"],
    lesson: {
      what: "A comparison asks a yes-or-no question. Python answers with the boolean values `True` or `False`.",
      why: "Decisions start with questions the program can evaluate.",
      example: {
        code: "coins = 8\nprint(coins >= 5)",
        stdout: "True",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print two booleans: `number > 10`, then `number == 10`.",
      constraints: [
        "Require `Gt` and `Eq` comparisons.",
        "Visible `12` -> `True\nFalse`; hidden `10` -> `False\nTrue` and `4` -> `False\nFalse`.",
      ],
      starter: {
        kind: "inline",
        code: "number = int(input())\n\n# Print whether number is greater than 10.\n# Then print whether number is exactly 10.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-08",
      hints: [
        "Each comparison can go directly inside `print()`.",
        "Greater-than uses `>`.",
        "Equality asks with `==`, not `=`.",
      ],
      feedback: {
        "assignment-in-comparison": "Use `==` to ask whether values are equal.",
        "quoted-booleans":
          "Print the comparisons themselves, not text that says True or False.",
      },
      success: "Your program can now answer yes-or-no questions.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 9,
    slug: "choose-a-path",
    unitId: 2,
    kind: "lesson",
    title: "Choose a Path",
    objective: "Use `if`, `elif`, and `else` to choose one of three outputs.",
    permittedThroughLevel: 9,
    introducedConcepts: ["C_CONDITIONAL"],
    lesson: {
      what: "`if` tests the first condition, `elif` tests another only when needed, and `else` handles everything left. Only the first matching branch runs.",
      why: "Branches let one program handle different situations.",
      example: {
        code: 'light = 2\nif light == 0:\n    print("dark")\nelse:\n    print("lit")',
        stdout: "lit",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print `hot`, `mild`, or `cold` using one `if`/`elif`/`else` chain.",
      constraints: [
        "Require the canonical `ifElifElseChain` relationship (nested `If` in `orelse` plus a final else block).",
        "Visible `30` -> `hot`; hidden `20` -> `mild`, `15` -> `mild`, and `5` -> `cold`.",
      ],
      starter: {
        kind: "inline",
        code: "temperature = int(input())\n\n# Above 25: hot\n# From 15 through 25: mild\n# Below 15: cold",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-09",
      hints: [
        "Test the hottest range first.",
        "After `temperature > 25` fails, test `temperature >= 15`.",
        "The final `else` needs no condition.",
      ],
      feedback: {
        "missing-colons": "Each branch heading ends with a colon.",
        "separate-if-blocks": "Use one chain so only one label prints.",
      },
      success: "The trail now changes when the conditions change.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 10,
    slug: "gatekeeper",
    unitId: 2,
    kind: "checkpoint",
    title: "Checkpoint: Gatekeeper",
    objective:
      "Combine input, integer conversion, comparisons, branching, variables, and f-string output.",
    permittedThroughLevel: 9,
    introducedConcepts: [],
    lesson: {
      what: "Interactive programs read values, convert them when needed, choose a branch, and format the result.",
      why: "This pattern powers forms, menus, and simple games.",
      example: {
        code: 'name = "Ada"\nage = 16\nif age < 16:\n    label = "junior"\nelse:\n    label = "senior"\nprint(f"{name}: {label}")',
        stdout: "Ada: senior",
        explanation:
          "This example shows the same read-decide-format flow with different labels and fixed data.",
      },
    },
    challenge: {
      brief:
        "Assign the correct rank with `if`/`elif`/`else`, then print `NAME: RANK`.",
      constraints: [
        "Require two inputs, `int`, an assigned `rank`, a three-way conditional, and an f-string.",
        "Visible `Mia`, `9` -> `Mia: apprentice`; hidden `Arun`, `15` -> `Arun: scout`, `Sol`, `18` -> `Sol: explorer`, and boundary age `13` -> `scout`.",
      ],
      starter: {
        kind: "inline",
        code: 'name = input()\nage = int(input())\nrank = ""\n\n# Under 13: apprentice\n# From 13 through 17: scout\n# 18 or older: explorer\n\nprint(f"{name}: {rank}")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-10",
      hints: [
        "Handle the youngest range first.",
        "The middle branch begins only after under-13 has failed.",
        "Assign one of the three words to `rank`; keep the final print.",
      ],
      feedback: {
        "age-13-labeled-apprentice":
          "Check the exact boundary: apprentice means under 13.",
        "printing-in-every-branch-plus-final-print":
          "Assign `rank` in the branches and print once.",
      },
      success: "The gatekeeper recognizes every traveler.",
    },
    reward: { xp: 30, badgeId: "Path Chooser" },
    estimatedMinutes: 15,
  },
];

const inputCase = (id, visibility, inputs, stdout) => ({
  id,
  visibility,
  inputs,
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: inputs.length },
  ],
});

const UNIT_02_VALIDATIONS = [
  {
    id: "level-06",
    policy: {
      permittedThroughLevel: 6,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "name", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsHaveArgumentNode",
          call: "print",
          argumentIndex: 0,
          node: "JoinedStr",
          count: 1,
        },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["Welcome, {name}!"],
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["Mira"], "Welcome, Mira!"),
      inputCase("hidden-ada", "hidden", ["Ada"], "Welcome, Ada!"),
      inputCase("hidden-bo", "hidden", ["Bo"], "Welcome, Bo!"),
    ],
  },
  {
    id: "level-07",
    policy: {
      permittedThroughLevel: 7,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 2, max: 2, argCount: 0 },
        { kind: "call", name: "int", min: 2, max: 2, argCount: 1 },
        {
          kind: "operator",
          node: "BinOp",
          operator: "Mult",
          withinCall: "print",
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["4", "3"], "12"),
      inputCase("hidden-7x5", "hidden", ["7", "5"], "35"),
      inputCase("hidden-1x9", "hidden", ["1", "9"], "9"),
    ],
  },
  {
    id: "level-08",
    policy: {
      permittedThroughLevel: 8,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "operator", node: "Compare", operator: "Gt" },
        { kind: "operator", node: "Compare", operator: "Eq" },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["12"], "True\nFalse"),
      inputCase("hidden-equal", "hidden", ["10"], "False\nTrue"),
      inputCase("hidden-low", "hidden", ["4"], "False\nFalse"),
    ],
  },
  {
    id: "level-09",
    policy: {
      permittedThroughLevel: 9,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "relationship", type: "ifElifElseChain" }],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["30"], "hot"),
      inputCase("hidden-mild", "hidden", ["20"], "mild"),
      inputCase("hidden-boundary-15", "hidden", ["15"], "mild"),
      inputCase("hidden-cold", "hidden", ["5"], "cold"),
    ],
  },
  {
    id: "level-10",
    policy: {
      permittedThroughLevel: 9,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 2, max: 2, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        { kind: "assignment", target: "rank" },
        { kind: "relationship", type: "ifElifElseChain" },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsHaveArgumentNode",
          call: "print",
          argumentIndex: 0,
          node: "JoinedStr",
          count: 1,
        },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["{name}: {rank}"],
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["Mia", "9"], "Mia: apprentice"),
      inputCase("hidden-scout", "hidden", ["Arun", "15"], "Arun: scout"),
      inputCase("hidden-explorer", "hidden", ["Sol", "18"], "Sol: explorer"),
      inputCase("hidden-boundary-13", "hidden", ["Mia", "13"], "Mia: scout"),
    ],
  },
];

const UNIT_02_NEAR_MISSES = [
  {
    levelId: 6,
    code: 'name = input()\nprint(f"Welcome, Mira!")',
    caseId: "hard-coded-name",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Mira!",
    },
  },
  {
    levelId: 7,
    code: "width_text = input()\nheight_text = input()\nprint(width_text + height_text)",
    caseId: "missing-int-conversion",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4", "3"],
      expectedStdout: "12",
      actualStdout: "43",
    },
  },
  {
    levelId: 8,
    code: 'number = int(input())\nprint("True")\nprint("False")',
    caseId: "quoted-booleans",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["10"],
      expectedStdout: "False\nTrue",
      actualStdout: "True\nFalse",
    },
  },
  {
    levelId: 9,
    code: 'temperature = int(input())\nlabel = ""\nif temperature > 25:\n    label = "hot"\nif temperature <= 25:\n    if temperature >= 15:\n        label = "mild"\n    else:\n        label = "cold"\nprint(label)',
    caseId: "separate-if-blocks",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["30"],
      expectedStdout: "hot",
      actualStdout: "hot",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "scout"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "wrong-under-13-branch",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["Mia", "9"],
      expectedStdout: "Mia: apprentice",
      actualStdout: "Mia: scout",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age <= 13:\n    rank = "apprentice"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "age-13-apprentice",

    expectedFailure: "hidden_mismatch",
    probe: {
      inputs: ["Mia", "13"],
      expectedStdout: "Mia: scout",
      actualStdout: "Mia: apprentice",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "apprentice"\nelif age <= 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    caseId: "age-18-scout",

    expectedFailure: "hidden_mismatch",
    probe: {
      inputs: ["Sol", "18"],
      expectedStdout: "Sol: explorer",
      actualStdout: "Sol: scout",
    },
  },
];

const UNIT_02_REFERENCE_SOLUTIONS = {
  "level-06.py": 'name = input()\nprint(f"Welcome, {name}!")\n',
  "level-07.py":
    "width_text = input()\nheight_text = input()\nwidth = int(width_text)\nheight = int(height_text)\nprint(width * height)\n",
  "level-08.py":
    "number = int(input())\nprint(number > 10)\nprint(number == 10)\n",
  "level-09.py":
    'temperature = int(input())\n\nif temperature > 25:\n    print("hot")\nelif temperature >= 15:\n    print("mild")\nelse:\n    print("cold")\n',
  "level-10.py":
    'name = input()\nage = int(input())\nrank = ""\n\nif age < 13:\n    rank = "apprentice"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\n\nprint(f"{name}: {rank}")\n',
};

async function loadUnit02Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-02-forked-path.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-02.js"),
      import("../fixtures/near-misses/unit-02.js"),
    ]);
  return { levels, validations, nearMisses };
}

describe("Unit 2 - Forked Path", () => {
  test("has the exact five learner records and checkpoint reward", async () => {
    const { levels } = await loadUnit02Modules();

    expect(levels).toEqual(UNIT_02_LEVELS);
    expect(levels.map(({ challenge }) => challenge.hints)).toEqual(
      UNIT_02_LEVELS.map(({ challenge }) => challenge.hints),
    );
    expect(levels.at(-1).reward).toEqual({ xp: 30, badgeId: "Path Chooser" });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("uses exact cases, queues, boundaries, and chain relationships", async () => {
    const { validations } = await loadUnit02Modules();

    expect(validations).toEqual(UNIT_02_VALIDATIONS);
    for (const validation of validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
    expect(
      validations
        .flatMap(({ source }) =>
          source.require.filter(({ kind }) => kind === "relationship"),
        )
        .filter(({ type }) => type === "ifElifElseChain"),
    ).toEqual([
      { kind: "relationship", type: "ifElifElseChain" },
      { kind: "relationship", type: "ifElifElseChain" },
    ]);
    expect(
      validations
        .flatMap(({ source }) =>
          source.require.filter(({ kind }) => kind === "node"),
        )
        .some(({ node }) => node === "elif"),
    ).toBe(false);
  });

  test("stores the exact seven near misses and checkpoint branch probes", async () => {
    const { nearMisses } = await loadUnit02Modules();

    expect(nearMisses).toEqual(UNIT_02_NEAR_MISSES);
    expect(
      nearMisses
        .filter(({ levelId }) => levelId === 10)
        .map(({ probe }) => probe.inputs[1]),
    ).toEqual(["9", "13", "18"]);
  });

  test("stores the exact reference solution inventory and text with final LF", () => {
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-(0[6-9]|10)\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_02_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_02_REFERENCE_SOLUTIONS,
    )) {
      expect(readFileSync(`${directory}/${filename}`, "utf8")).toBe(expected);
    }
  });
});

const UNIT_03_LEVELS = [
  {
    id: 11,
    slug: "while-the-torch-burns",
    unitId: 3,
    kind: "lesson",
    title: "While the Torch Burns",
    objective:
      "Repeat while a condition stays true and update the loop variable.",
    permittedThroughLevel: 11,
    introducedConcepts: ["C_WHILE_LOOP", "C_NAME_AUG_ASSIGN"],
    lesson: {
      what: "A `while` loop repeats while its condition is `True`. Something inside must eventually change that condition.",
      why: "While loops fit repetition whose length depends on changing state.",
      example: {
        code: "fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1",
        stdout: "2\n1",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "For a positive starting number, print every number down to 1 and then `Go!`.",
      constraints: [
        "Require `While`, a comparison on `count`, and a decrement in the loop.",
        "Visible `3` -> `3\n2\n1\nGo!`; hidden `1` and `5` sequences.",
        "Hard timeout catches a missing update.",
      ],
      starter: {
        kind: "inline",
        code: "count = int(input())\n\n# Count down to 1 with while, then print Go!",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-11",
      hints: [
        "Repeat while `count` is greater than zero.",
        "Print before subtracting one.",
        "Inside the loop, use `count -= 1`.",
      ],
      feedback: {
        "infinite-loop": "The count must change inside the loop.",
        "missing-1": "Print the current value before decreasing it.",
      },
      success: "The countdown landed cleanly.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 12,
    slug: "for-every-step",
    unitId: 3,
    kind: "lesson",
    title: "For Every Step",
    objective: "Use `for` with `range(stop)` to visit a known sequence.",
    permittedThroughLevel: 12,
    introducedConcepts: ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"],
    lesson: {
      what: "A `for` loop gives a name to each value in a sequence. `range(stop)` produces whole numbers from 0 up to, but not including, stop.",
      why: "For loops make fixed repetition concise and safe.",
      example: {
        code: "for step in range(3):\n    print(step)",
        stdout: "0\n1\n2",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print 0 through `stop - 1`, one value per line.",
      constraints: [
        "Require `For` iterating over `range(stop)`.",
        "Visible `3` -> `0\n1\n2`; hidden `1` -> `0` and `4` -> `0\n1\n2\n3`.",
      ],
      starter: {
        kind: "inline",
        code: "stop = int(input())\n\n# Print each number supplied by range(stop).",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-12",
      hints: [
        "`range(stop)` already creates the needed numbers.",
        "The loop variable changes automatically.",
        "Use `for number in range(stop):`.",
      ],
      feedback: {
        "printing-stop-too": "A range stops before its stop value.",
        "manually-updating-loop-variable":
          "A for loop moves to the next range value for you.",
      },
      success: "Every step in the range was visited.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 13,
    slug: "shape-a-range",
    unitId: 3,
    kind: "lesson",
    title: "Shape a Range",
    objective: "Control a range with start, stop, and step.",
    permittedThroughLevel: 13,
    introducedConcepts: ["C_RANGE_MULTI_ARGUMENT"],
    lesson: {
      what: "`range(start, stop, step)` begins at start and changes by step until just before stop.",
      why: "A shaped range can skip directly to the values a task needs.",
      example: {
        code: "for n in range(1, 7, 2):\n    print(n)",
        stdout: "1\n3\n5",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print `2`, `5`, `8`, and `11`, one per line, using one three-argument range.",
      constraints: [
        "Require one `For`, one three-positional-argument `range`, and exact stdout.",
        "Reject separate print statements.",
      ],
      starter: {
        kind: "inline",
        code: "# Choose start, stop, and step.\nfor number in range(0, 1, 1):\n    print(number)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-13",
      hints: [
        "The first value tells you start.",
        "The values increase by 3.",
        "The stop must be greater than 11 because range excludes it.",
      ],
      feedback: {
        "missing-11": "Raise the stop value; range stops before it.",
        "extra-14": "Choose a stop that excludes the next step.",
      },
      success: "You shaped the trail instead of walking every number.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 14,
    slug: "keep-a-running-total",
    unitId: 3,
    kind: "lesson",
    title: "Keep a Running Total",
    objective: "Accumulate a sum inside a loop.",
    permittedThroughLevel: 13,
    introducedConcepts: [],
    lesson: {
      what: "An accumulator starts with a neutral value, such as zero, and updates once per loop. After the loop it holds the combined result.",
      why: "Totals, counts, and scores all use this pattern.",
      example: {
        code: "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)",
        stdout: "6",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print the sum of every whole number from 1 through the supplied stop value.",
      constraints: [
        "Require zero initialization, a `For`, `range`, `total += ...`, and print after the loop.",
        "Visible `4` -> `10`; hidden `1` -> `1` and `6` -> `21`.",
      ],
      starter: {
        kind: "inline",
        code: "stop = int(input())\ntotal = 0\n\n# Add every number from 1 through stop.\n# Print total after the loop.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-14",
      hints: [
        "Start total at zero before the loop.",
        "Use a range that includes stop.",
        "Inside the loop, add the current number with `total += number`.",
      ],
      feedback: {
        "printing-each-partial-total":
          "The mission asks for only the final total, after the loop.",
        "range-excludes-stop": "Use `stop + 1` as the range stop.",
      },
      success: "The running total reached the right camp.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 15,
    slug: "countdown-cache",
    unitId: 3,
    kind: "checkpoint",
    title: "Checkpoint: Countdown Cache",
    objective:
      "Use both while and for loops, a shaped range, and an accumulator in one script.",
    permittedThroughLevel: 13,
    introducedConcepts: [],
    lesson: {
      what: "Different loops solve different kinds of repetition. A while loop can change state toward a stop condition, while a for loop can visit a planned numeric sequence.",
      why: "Choosing and combining loop patterns is a core programming skill.",
      example: {
        code: 'fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1\nchecked = 0\nfor item in range(3):\n    checked += 1\nprint(f"Checked: {checked}")',
        stdout: "2\n1\nChecked: 3",
        explanation:
          "It shows two loop roles without solving the checkpoint's sum.",
      },
    },
    challenge: {
      brief: "Print the countdown, then one line formatted `Total: SUM`.",
      constraints: [
        "Require `While`, decrement, `For`, `range`, and an additive accumulator.",
        "Visible `4` -> `4\n3\n2\n1\nTotal: 10`; hidden `2` -> `2\n1\nTotal: 3` and `5` -> `5\n4\n3\n2\n1\nTotal: 15`.",
      ],
      starter: {
        kind: "inline",
        code: "start = int(input())\ncount = start\ntotal = 0\n\n# First count down from start to 1 with while.\n# Then sum 1 through start with for.\n# Finally print Total: VALUE",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-15",
      hints: [
        "Keep `start` unchanged and use `count` for the countdown.",
        "After the while loop, use a range from 1 through start.",
        "The last line is an f-string using `total`.",
      ],
      feedback: {
        "sum-is-zero": "The for loop must add each range value to total.",
        "sum-uses-changed-count": "Preserve the original input in `start`.",
      },
      success: "Two loop styles, one complete expedition.",
    },
    reward: { xp: 30, badgeId: "Loop Ranger" },
    estimatedMinutes: 15,
  },
];

const UNIT_03_VALIDATIONS = [
  {
    id: "level-11",
    policy: {
      permittedThroughLevel: 11,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "count", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "While", min: 1, max: 1 },
        { kind: "operator", node: "Compare", operator: "Gt" },
        { kind: "operator", node: "AugAssign", operator: "Sub" },
        {
          kind: "relationship",
          type: "whileUpdatesName",
          name: "count",
          comparison: "Gt",
          operator: "Sub",
          amount: 1,
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["3"], "3\n2\n1\nGo!"),
      inputCase("hidden-one", "hidden", ["1"], "1\nGo!"),
      inputCase("hidden-five", "hidden", ["5"], "5\n4\n3\n2\n1\nGo!"),
    ],
  },
  {
    id: "level-12",
    policy: {
      permittedThroughLevel: 12,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesRange",
          target: "number",
          argCount: 1,
          argumentNames: ["stop"],
        },
        { kind: "call", name: "range", min: 1, max: 1, argCount: 1 },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["3"], "0\n1\n2"),
      inputCase("hidden-one", "hidden", ["1"], "0"),
      inputCase("hidden-four", "hidden", ["4"], "0\n1\n2\n3"),
    ],
  },
  {
    id: "level-13",
    policy: {
      permittedThroughLevel: 13,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesRange",
          target: "number",
          argCount: 3,
        },
        { kind: "call", name: "range", min: 1, max: 1, argCount: 3 },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [inputCase("visible", "visible", [], "2\n5\n8\n11")],
  },
  {
    id: "level-14",
    policy: {
      permittedThroughLevel: 13,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "forIteratesRange",
          target: "number",
          argCount: 2,
        },
        { kind: "call", name: "range", min: 1, max: 1, argCount: 2 },
        {
          kind: "relationship",
          type: "loopAccumulator",
          loop: "For",
          target: "total",
          initialValue: 0,
          operator: "Add",
          value: "number",
          printAfter: true,
        },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["4"], "10"),
      inputCase("hidden-one", "hidden", ["1"], "1"),
      inputCase("hidden-six", "hidden", ["6"], "21"),
    ],
  },
  {
    id: "level-15",
    policy: {
      permittedThroughLevel: 13,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "whileUpdatesName",
          name: "count",
          comparison: "Gt",
          operator: "Sub",
          amount: 1,
        },
        {
          kind: "relationship",
          type: "forIteratesRange",
          target: "number",
          argCount: 2,
        },
        { kind: "call", name: "range", min: 1, max: 1, argCount: 2 },
        {
          kind: "relationship",
          type: "loopAccumulator",
          loop: "For",
          target: "total",
          initialValue: 0,
          operator: "Add",
          value: "number",
          printAfter: true,
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["Total: {total}"],
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["4"], "4\n3\n2\n1\nTotal: 10"),
      inputCase("hidden-two", "hidden", ["2"], "2\n1\nTotal: 3"),
      inputCase("hidden-five", "hidden", ["5"], "5\n4\n3\n2\n1\nTotal: 15"),
    ],
  },
];

const UNIT_03_NEAR_MISSES = [
  {
    levelId: 11,
    code: 'count = int(input())\n\nwhile count > 0:\n    print(count)\n\nprint("Go!")',
    caseId: "missing-while-update",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 11,
    code: 'count = int(input())\n\nwhile count > 0:\n    print(count)\n    count -= 2\n\nprint("Go!")',
    caseId: "wrong-decrement-step",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 12,
    code: "stop = int(input())\n\nfor number in range(stop + 1):\n    print(number)",
    caseId: "stop-inclusive-range",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["3"],
      expectedStdout: "0\n1\n2",
      actualStdout: "0\n1\n2\n3",
    },
  },
  {
    levelId: 13,
    code: "print(2)\nprint(5)\nprint(8)\nprint(11)",
    caseId: "manual-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "2\n5\n8\n11",
      actualStdout: "2\n5\n8\n11",
    },
  },
  {
    levelId: 14,
    code: "stop = int(input())\ntotal = 0\n\nfor number in range(1, stop + 1):\n    total += number\n    print(total)",
    caseId: "print-inside-accumulator-loop",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4"],
      expectedStdout: "10",
      actualStdout: "1\n3\n6\n10",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start + 1):\n    total += number * 0\n\nprint(f"Total: {total}")',
    caseId: "sum-is-zero",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 0",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, count + 1):\n    total += number\n\nprint(f"Total: {total}")',
    caseId: "sum-uses-changed-count",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 0",
    },
  },
  {
    levelId: 15,
    code: 'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start):\n    total += number\n\nprint(f"Total: {total}")',
    caseId: "checkpoint-range-excludes-start",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["4"],
      expectedStdout: "4\n3\n2\n1\nTotal: 10",
      actualStdout: "4\n3\n2\n1\nTotal: 6",
    },
  },
];

const UNIT_03_REFERENCE_SOLUTIONS = {
  "level-11.py":
    'count = int(input())\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nprint("Go!")\n',
  "level-12.py":
    "stop = int(input())\n\nfor number in range(stop):\n    print(number)\n",
  "level-13.py": "for number in range(2, 14, 3):\n    print(number)\n",
  "level-14.py":
    "stop = int(input())\ntotal = 0\n\nfor number in range(1, stop + 1):\n    total += number\n\nprint(total)\n",
  "level-15.py":
    'start = int(input())\ncount = start\ntotal = 0\n\nwhile count > 0:\n    print(count)\n    count -= 1\n\nfor number in range(1, start + 1):\n    total += number\n\nprint(f"Total: {total}")\n',
};

async function loadUnit03Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-03-looping-trail.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-03.js"),
      import("../fixtures/near-misses/unit-03.js"),
    ]);
  return { levels, validations, nearMisses };
}

describe("Unit 3 - Looping Trail", () => {
  test("has the exact five learner records, concepts, and latest syntax boundaries", async () => {
    const { levels } = await loadUnit03Modules();

    expect(levels).toEqual(UNIT_03_LEVELS);
    expect(
      levels.map(({ permittedThroughLevel }) => permittedThroughLevel),
    ).toEqual([11, 12, 13, 13, 13]);
    expect(levels.map(({ introducedConcepts }) => introducedConcepts)).toEqual([
      ["C_WHILE_LOOP", "C_NAME_AUG_ASSIGN"],
      ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"],
      ["C_RANGE_MULTI_ARGUMENT"],
      [],
      [],
    ]);
    expect(levels.at(-1).reward).toEqual({
      xp: 30,
      badgeId: "Loop Ranger",
    });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("locks one-argument then multi-argument range policy profiles", () => {
    expect(profileFor(11).rangeArgCounts).toEqual([]);
    expect(profileFor(12).rangeArgCounts).toEqual([1]);
    expect(profileFor(12).callArgCounts.range).toEqual([1]);
    expect(profileFor(13).rangeArgCounts).toEqual([1, 2, 3]);
    expect(profileFor(13).callArgCounts.range).toEqual([1, 2, 3]);
  });

  test("uses exact cases and closed loop relationships", async () => {
    const { validations } = await loadUnit03Modules();

    expect(validations).toEqual(UNIT_03_VALIDATIONS);
    for (const validation of validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
    expect(
      validations.map(({ policy }) => policy.permittedThroughLevel),
    ).toEqual([11, 12, 13, 13, 13]);
    expect(validations.map(({ cases }) => cases.length)).toEqual([
      3, 3, 1, 3, 3,
    ]);
  });

  test("requires while decrement, accumulator placement, and both checkpoint loop kinds", async () => {
    const { validations } = await loadUnit03Modules();

    expect(validations[0].source.require).toContainEqual({
      kind: "relationship",
      type: "whileUpdatesName",
      name: "count",
      comparison: "Gt",
      operator: "Sub",
      amount: 1,
    });
    expect(validations[3].source.require).toContainEqual({
      kind: "relationship",
      type: "loopAccumulator",
      loop: "For",
      target: "total",
      initialValue: 0,
      operator: "Add",
      value: "number",
      printAfter: true,
    });
    expect(
      validations[4].source.require
        .filter(({ kind }) => kind === "relationship")
        .map(({ type }) => type),
    ).toEqual([
      "whileUpdatesName",
      "forIteratesRange",
      "loopAccumulator",
      "callsMatchJoinedStrTemplates",
    ]);
  });

  test("keeps the loop relationship DSL closed and JSON-safe", () => {
    const canonical = makeValidation("level-15", {
      source: {
        require: [
          {
            kind: "relationship",
            type: "whileUpdatesName",
            name: "count",
            comparison: "Gt",
            operator: "Sub",
            amount: 1,
          },
          {
            kind: "relationship",
            type: "forIteratesRange",
            target: "number",
            argCount: 1,
            argumentNames: ["stop"],
          },
          {
            kind: "relationship",
            type: "loopAccumulator",
            loop: "For",
            target: "total",
            initialValue: 0,
            operator: "Add",
            value: "number",
            printAfter: true,
          },
        ],
        forbid: [],
      },
    });

    expect(
      curriculumSchema.normalizeValidation(canonical).source.require,
    ).toEqual(canonical.source.require);
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-11", {
          source: {
            require: [
              {
                ...canonical.source.require[0],
                callback: "grade",
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("unknown whileUpdatesName relationship keys");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-12", {
          source: {
            require: [
              {
                ...canonical.source.require[1],
                argCount: 4,
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("forIteratesRange.argCount must be 1, 2, or 3");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-14", {
          source: {
            require: [
              {
                ...canonical.source.require[2],
                loop: "Callback",
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("loopAccumulator.loop must be For or While");
  });

  test("stores exact finite near misses without a timeout case", async () => {
    const { nearMisses } = await loadUnit03Modules();

    expect(nearMisses).toEqual(UNIT_03_NEAR_MISSES);
    expect(nearMisses.filter(({ levelId }) => levelId === 15)).toHaveLength(3);
    expect(
      nearMisses.find(({ caseId }) => caseId === "wrong-decrement-step"),
    ).toEqual({
      levelId: 11,
      code: 'count = int(input())\n\nwhile count > 0:\n    print(count)\n    count -= 2\n\nprint("Go!")',
      caseId: "wrong-decrement-step",
      expectedFailure: "missing_requirement",
    });
  });

  test("stores the exact reference solution inventory and text with final LF", () => {
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-1[1-5]\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_03_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_03_REFERENCE_SOLUTIONS,
    )) {
      expect(readFileSync(`${directory}/${filename}`, "utf8")).toBe(expected);
    }
  });
});

const UNIT_04_LEVELS = [
  {
    id: 16,
    slug: "make-a-list",
    unitId: 4,
    kind: "lesson",
    title: "Make a List",
    objective: "Create a list and inspect its length.",
    permittedThroughLevel: 16,
    introducedConcepts: ["C_LIST_LITERAL", "C_LEN"],
    lesson: {
      what: "A list stores an ordered group of values between square brackets. `len(list_name)` reports how many values it contains.",
      why: "Lists let one name represent a changing collection.",
      example: {
        code: 'tools = ["map", "lamp"]\nprint(len(tools))',
        stdout: "2",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Make the three-item list, then print its length and the list.",
      constraints: [
        "Require a list literal assigned to `supplies` with exact string values and order, plus a `len` call.",
        "Visible stdout is exactly `3\n['rope', 'water', 'map']`.",
      ],
      starter: {
        kind: "inline",
        code: "# Create supplies with rope, water, and map in that order.\nsupplies = []\nprint(len(supplies))\nprint(supplies)",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-16",
      hints: [
        "List items are separated by commas inside square brackets.",
        "Each supply is text, so each needs quotes.",
        'The assignment begins `supplies = ["rope",`.',
      ],
      feedback: {
        "parentheses-instead-of-brackets": "Lists use square brackets.",
        "one-combined-string": "Each supply must be a separate list item.",
      },
      success: "Your first supply list is packed.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 17,
    slug: "pick-by-position",
    unitId: 4,
    kind: "lesson",
    title: "Pick by Position",
    objective: "Read the first and last list items with indexes.",
    permittedThroughLevel: 17,
    introducedConcepts: ["C_LIST_INDEX"],
    lesson: {
      what: "A list index selects one position. The first index is 0, and -1 selects the last item.",
      why: "Indexing retrieves a specific value without visiting the whole list.",
      example: {
        code: 'colors = ["red", "blue"]\nprint(colors[0])\nprint(colors[-1])',
        stdout: "red\nblue",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Use indexes `0` and `-1`; do not repeat the string literals in print calls.",
      constraints: [
        "Require print calls that use subscripts on `stops` with indexes `0` and `-1` in that order.",
        "Visible stdout is exactly `gate\nsummit`.",
      ],
      starter: {
        kind: "inline",
        code: 'stops = ["gate", "river", "summit"]\n\n# Print the first stop, then the last stop.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-17",
      hints: [
        "The first list position is 0.",
        "Negative one means the final item.",
        "Use `print(stops[...])` twice.",
      ],
      feedback: {
        "index-1-for-first": "Python starts counting list positions at 0.",
        "index-3": "A three-item list has indexes 0, 1, and 2.",
      },
      success: "You found both ends of the trail.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 18,
    slug: "grow-a-list",
    unitId: 4,
    kind: "lesson",
    title: "Grow a List",
    objective: "Add one item with `.append()`.",
    permittedThroughLevel: 18,
    introducedConcepts: ["C_LIST_APPEND"],
    lesson: {
      what: "The `append(value)` method adds one value to the end of a list. The list itself changes.",
      why: "Programs often collect data one item at a time.",
      example: {
        code: 'badges = ["start"]\nbadges.append("loop")\nprint(badges)',
        stdout: "['start', 'loop']",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Append the supplied item and print the new length, then the last item.",
      constraints: [
        "Require exactly one unassigned `supplies.append(new_item)` call, one `len` call, and a printed `supplies[-1]` subscript.",
        "Visible `torch` -> `3\ntorch`; hidden `compass` and `map` must stay dynamic.",
      ],
      starter: {
        kind: "inline",
        code: 'supplies = ["rope", "water"]\nnew_item = input()\n\n# Add new_item, then print the new length and last item.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-18",
      hints: [
        "Call the method on the list: `supplies.append(...)`.",
        "Length changes after append.",
        "The appended item becomes `supplies[-1]`.",
      ],
      feedback: {
        "assigning-append-result":
          "`append()` changes the list and returns no useful list value.",
        "quoted-new-item": "Pass the variable, not the text of its name.",
      },
      success: "The pack grew by one useful item.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 19,
    slug: "visit-every-item",
    unitId: 4,
    kind: "lesson",
    title: "Visit Every Item",
    objective: "Iterate directly over list values.",
    permittedThroughLevel: 18,
    introducedConcepts: [],
    lesson: {
      what: "A `for` loop can visit list values directly. The loop variable becomes each item in order.",
      why: "Most collection work applies the same action to every item.",
      example: {
        code: 'pets = ["fox", "owl"]\nfor pet in pets:\n    print(pet)',
        stdout: "fox\nowl",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print each list item on its own line in list order.",
      constraints: [
        "Require one `For` whose iterable is `stops` and whose loop variable is printed.",
        "Visible stdout is exactly `north\neast\ncamp`; reject three manual print calls.",
      ],
      starter: {
        kind: "inline",
        code: 'stops = ["north", "east", "camp"]\n\n# Print each stop with one for loop.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-19",
      hints: [
        "Loop over the list itself, not a range.",
        "The loop variable represents one stop.",
        "Use the shape `for stop in stops:`.",
      ],
      feedback: {
        "printing-full-list": "Print the loop variable, which is one item.",
        "missing-indentation": "The print belongs inside the loop.",
      },
      success: "Every item received a visit.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 20,
    slug: "supply-manifest",
    unitId: 4,
    kind: "checkpoint",
    title: "Checkpoint: Supply Manifest",
    objective: "Create, grow, index, count, and iterate a list.",
    permittedThroughLevel: 18,
    introducedConcepts: [],
    lesson: {
      what: "A useful list workflow creates a collection, changes it, inspects key positions, and loops over the result.",
      why: "This pattern appears in inventories, queues, and task lists.",
      example: {
        code: 'animals = ["fox"]\nanimals.append("owl")\nprint(f"Count: {len(animals)}")\nfor animal in animals:\n    print(f"* {animal}")',
        stdout: "Count: 2\n* fox\n* owl",
        explanation:
          "It demonstrates the same list workflow with different data and formatting.",
      },
    },
    challenge: {
      brief:
        "Produce `First: VALUE`, `Last: VALUE`, `Count: VALUE`, then one `- ITEM` line per item.",
      constraints: [
        "Require the original list, one dynamic append, indexes `0` and `-1`, `len`, one `For` over `supplies`, and f-strings.",
        "Visible `map` -> `First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map`; hidden `torch` and `compass` must stay dynamic.",
        "Summary lines must precede the loop; reject manual repeated print calls.",
      ],
      starter: {
        kind: "inline",
        code: 'supplies = ["rope", "water"]\nnew_item = input()\n\n# Append new_item.\n# Print First, Last, and Count lines.\n# Then print every item with "- " before it.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-20",
      hints: [
        "Append before calculating first, last, and count.",
        "The three summary lines come before the loop.",
        'Inside the loop, print `f"- {item}"`.',
      ],
      feedback: {
        "loop-before-summary": "Follow the requested output order.",
        "missing-original-items":
          "Append to the existing list instead of replacing it.",
      },
      success: "The full manifest is checked and legible.",
    },
    reward: { xp: 30, badgeId: "List Keeper" },
    estimatedMinutes: 15,
  },
];

const unit04Case = (id, visibility, inputs, stdout) => ({
  id,
  visibility,
  inputs,
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: inputs.length },
  ],
});

const UNIT_04_VALIDATIONS = [
  {
    id: "level-16",
    policy: {
      permittedThroughLevel: 16,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        { kind: "node", node: "List", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water", "map"],
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
        {
          kind: "relationship",
          type: "callArgumentIsName",
          call: "print",
          argumentIndex: 0,
          name: "supplies",
        },
      ],
      forbid: [],
    },
    cases: [
      unit04Case("visible", "visible", [], "3\n['rope', 'water', 'map']"),
    ],
  },
  {
    id: "level-17",
    policy: {
      permittedThroughLevel: 17,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "stops", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "stops",
          values: ["gate", "river", "summit"],
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "stops",
          indices: [0, -1],
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [unit04Case("visible", "visible", [], "gate\nsummit")],
  },
  {
    id: "level-18",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water"],
        },
        { kind: "assignment", target: "new_item", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        {
          kind: "call",
          name: "append",
          receiver: "supplies",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "listAppendFromName",
          list: "supplies",
          argument: "new_item",
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "node", node: "Subscript", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "supplies",
          indices: [-1],
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      unit04Case("visible", "visible", ["torch"], "3\ntorch"),
      unit04Case("hidden-compass", "hidden", ["compass"], "3\ncompass"),
      unit04Case("hidden-map", "hidden", ["map"], "3\nmap"),
    ],
  },
  {
    id: "level-19",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "stops", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "stops",
          values: ["north", "east", "camp"],
        },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesList",
          iterable: "stops",
          target: "stop",
          printTemplate: "{stop}",
        },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [unit04Case("visible", "visible", [], "north\neast\ncamp")],
  },
  {
    id: "level-20",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water"],
        },
        { kind: "assignment", target: "new_item", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        {
          kind: "call",
          name: "append",
          receiver: "supplies",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "listAppendFromName",
          list: "supplies",
          argument: "new_item",
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "supplies",
          indices: [0, -1],
        },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesList",
          iterable: "supplies",
          target: "item",
          printTemplate: "- {item}",
        },
        { kind: "call", name: "print", min: 4, max: 4, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 4, max: 4 },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: [
            "First: {supplies[0]}",
            "Last: {supplies[-1]}",
            "Count: {len(supplies)}",
            "- {item}",
          ],
        },
      ],
      forbid: [],
    },
    cases: [
      unit04Case(
        "visible",
        "visible",
        ["map"],
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      ),
      unit04Case(
        "hidden-torch",
        "hidden",
        ["torch"],
        "First: rope\nLast: torch\nCount: 3\n- rope\n- water\n- torch",
      ),
      unit04Case(
        "hidden-compass",
        "hidden",
        ["compass"],
        "First: rope\nLast: compass\nCount: 3\n- rope\n- water\n- compass",
      ),
    ],
  },
];

const UNIT_04_NEAR_MISSES = [
  {
    levelId: 16,
    code: 'supplies = ["rope", "map", "water"]\nprint(len(supplies))\nprint(supplies)',
    caseId: "tuple-instead-of-list",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "3\n['rope', 'water', 'map']",
      actualStdout: "3\n('rope', 'water', 'map')",
    },
  },
  {
    levelId: 17,
    code: 'stops = ["gate", "river", "summit"]\n\nprint(stops[1])\nprint(stops[-1])',
    caseId: "off-by-one-index",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "gate\nsummit",
      actualStdout: "river\nsummit",
    },
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append(new_item)\nprint(len(supplies))\nprint(supplies[0])',
    caseId: "assigned-append-result",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 18,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append("new_item")\nprint(len(supplies))\nprint(supplies[-1])',
    caseId: "quoted-new-item",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["torch"],
      expectedStdout: "3\ntorch",
      actualStdout: "3\nnew_item",
    },
  },
  {
    levelId: 19,
    code: 'stops = ["north", "east", "camp"]\n\nprint(stops[0])\nprint(stops[1])\nprint(stops[2])',
    caseId: "manual-repeated-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "north\neast\ncamp",
      actualStdout: "north\neast\ncamp",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies = [new_item]\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nfor item in supplies:\n    print(f"- {item}")',
    caseId: "replaced-original-list",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: map\nLast: map\nCount: 1\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nprint(f"- {supplies[0]}")\nprint(f"- {supplies[1]}")\nprint(f"- {supplies[2]}")',
    caseId: "manual-manifest-prints",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
    },
  },
  {
    levelId: 20,
    code: 'supplies = ["rope", "water"]\nnew_item = input()\nsupplies.append(new_item)\n\nfor item in supplies:\n    print(f"- {item}")\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")',
    caseId: "loop-before-summary",

    expectedFailure: "visible_mismatch",
    probe: {
      inputs: ["map"],
      expectedStdout:
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      actualStdout: "- rope\n- water\n- map\nFirst: rope\nLast: map\nCount: 3",
    },
  },
];

const UNIT_04_REFERENCE_SOLUTIONS = {
  "level-16.py":
    'supplies = ["rope", "water", "map"]\nprint(len(supplies))\nprint(supplies)\n',
  "level-17.py":
    'stops = ["gate", "river", "summit"]\n\nprint(stops[0])\nprint(stops[-1])\n',
  "level-18.py":
    'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append(new_item)\nprint(len(supplies))\nprint(supplies[-1])\n',
  "level-19.py":
    'stops = ["north", "east", "camp"]\n\nfor stop in stops:\n    print(stop)\n',
  "level-20.py":
    'supplies = ["rope", "water"]\nnew_item = input()\n\nsupplies.append(new_item)\nprint(f"First: {supplies[0]}")\nprint(f"Last: {supplies[-1]}")\nprint(f"Count: {len(supplies)}")\nfor item in supplies:\n    print(f"- {item}")\n',
};

async function loadUnit04Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-04-supply-pack.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-04.js"),
      import("../fixtures/near-misses/unit-04.js"),
    ]);
  return { levels, validations, nearMisses };
}

describe("Unit 4 - Supply Pack", () => {
  test("has the exact five learner records, concepts, boundaries, and badge", async () => {
    const { levels } = await loadUnit04Modules();

    expect(levels).toEqual(UNIT_04_LEVELS);
    expect(
      levels.map(({ permittedThroughLevel }) => permittedThroughLevel),
    ).toEqual([16, 17, 18, 18, 18]);
    expect(levels.map(({ introducedConcepts }) => introducedConcepts)).toEqual([
      ["C_LIST_LITERAL", "C_LEN"],
      ["C_LIST_INDEX"],
      ["C_LIST_APPEND"],
      [],
      [],
    ]);
    expect(levels.at(-1).reward).toEqual({
      xp: 30,
      badgeId: "List Keeper",
    });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("locks list policy profiles at the latest actual syntax boundary", () => {
    expect(profileFor(16).literals).toContain("List");
    expect(profileFor(16).calls).toContain("len");
    expect(profileFor(17).literals).toContain("Subscript.Integer");
    expect(profileFor(17).literals).toContain("Subscript.NegativeInteger");
    expect(profileFor(18).methods).toContain("append");
    expect(profileFor(19)).toEqual({ ...profileFor(18), levelId: 19 });
    expect(profileFor(20)).toEqual({ ...profileFor(18), levelId: 20 });
  });

  test("uses exact list validators, dynamic cases, and direct iteration", async () => {
    const { validations } = await loadUnit04Modules();

    expect(validations).toEqual(UNIT_04_VALIDATIONS);
    for (const validation of validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
    expect(
      validations.map(({ policy }) => policy.permittedThroughLevel),
    ).toEqual([16, 17, 18, 18, 18]);
    expect(validations.map(({ cases }) => cases.length)).toEqual([
      1, 1, 3, 1, 3,
    ]);
    expect(
      validations[4].source.require
        .filter(({ kind }) => kind === "relationship")
        .map(({ type }) => type),
    ).toEqual([
      "assignmentListLiteral",
      "listAppendFromName",
      "callUsesListLength",
      "callsUseListSubscripts",
      "forIteratesList",
      "callsMatchJoinedStrTemplates",
    ]);
  });

  test("keeps list relationships closed, typed, and JSON-safe", () => {
    const relationships = [
      {
        kind: "relationship",
        type: "assignmentListLiteral",
        target: "supplies",
        values: ["rope", "water"],
      },
      {
        kind: "relationship",
        type: "callUsesListLength",
        call: "print",
        list: "supplies",
      },
      {
        kind: "relationship",
        type: "callsUseListSubscripts",
        call: "print",
        list: "supplies",
        indices: [0, -1],
      },
      {
        kind: "relationship",
        type: "listAppendFromName",
        list: "supplies",
        argument: "new_item",
      },
      {
        kind: "relationship",
        type: "forIteratesList",
        iterable: "supplies",
        target: "item",
        printTemplate: "- {item}",
      },
    ];
    const canonical = makeValidation("level-20", {
      source: { require: relationships, forbid: [] },
    });

    expect(
      curriculumSchema.normalizeValidation(canonical).source.require,
    ).toEqual(relationships);
    for (const relationship of relationships) {
      expect(() =>
        curriculumSchema.normalizeValidation(
          makeValidation("level-20", {
            source: {
              require: [{ ...relationship, callback: "grade" }],
              forbid: [],
            },
          }),
        ),
      ).toThrow(`unknown ${relationship.type} relationship keys`);
    }
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-16", {
          source: {
            require: [
              {
                ...relationships[0],
                values: ["rope", 3],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("assignmentListLiteral.values[1] must be a non-empty string");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-17", {
          source: {
            require: [
              {
                ...relationships[2],
                indices: [0, 0],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("callsUseListSubscripts.indices must contain unique integers");
  });

  test("stores exact required near misses with three checkpoint failures", async () => {
    const { nearMisses } = await loadUnit04Modules();

    expect(nearMisses).toEqual(UNIT_04_NEAR_MISSES);
    expect(nearMisses.filter(({ levelId }) => levelId === 20)).toHaveLength(3);
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "visible_mismatch",
    ]);
  });

  test("stores the exact reference solution inventory and text with final LF", () => {
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-(1[6-9]|20)\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_04_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_04_REFERENCE_SOLUTIONS,
    )) {
      expect(readFileSync(`${directory}/${filename}`, "utf8")).toBe(expected);
    }
  });
});

const unit05Literal = (value) => ({ kind: "literal", value });
const unit05Name = (name) => ({ kind: "name", name });

const UNIT_05_LEVELS = [
  {
    id: 21,
    slug: "label-data-with-dictionaries",
    unitId: 5,
    kind: "lesson",
    title: "Label Data with Dictionaries",
    objective: "Create a dictionary and retrieve values by key.",
    permittedThroughLevel: 21,
    introducedConcepts: ["C_DICT_LITERAL", "C_DICT_LOOKUP"],
    lesson: {
      what: "A dictionary stores key-value pairs. A key is a label used in square brackets to retrieve its value.",
      why: "Dictionaries make related labeled data easy to understand.",
      example: {
        code: 'camp = {"name": "Pine", "beds": 4}\nprint(camp["beds"])',
        stdout: "4",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Fill the dictionary so the two lookups print `Mira` and `4`.",
      constraints: [
        "Require a dictionary literal assigned to `hero` with exact keys/values and two subscript lookups.",
        "Visible stdout is exactly `Mira\n4`.",
      ],
      starter: {
        kind: "inline",
        code: '# Create hero with name Mira and coins 4.\nhero = {}\n\nprint(hero["name"])\nprint(hero["coins"])',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-21",
      hints: [
        "Each dictionary entry has `key: value`.",
        "Both keys are strings.",
        'The literal begins `{"name": "Mira",`.',
      ],
      feedback: {
        "equals-inside-dictionary":
          "Separate each key from its value with a colon.",
        "missing-quotes-around-key": "These keys are text labels.",
      },
      success: "Your data now has useful labels.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 22,
    slug: "update-and-walk-a-dictionary",
    unitId: 5,
    kind: "lesson",
    title: "Update and Walk a Dictionary",
    objective: "Update a dictionary value and iterate over its keys.",
    permittedThroughLevel: 22,
    introducedConcepts: ["C_DICT_UPDATE", "C_DICT_ITERATION"],
    lesson: {
      what: "Assigning through a dictionary key updates that value. Looping over a dictionary directly supplies each key, which can be used for a lookup.",
      why: "Programs often change records and then report every field.",
      example: {
        code: 'stock = {"maps": 2}\nstock["maps"] += 1\nfor key in stock:\n    print(f"{key} {stock[key]}")',
        stdout: "maps 3",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Update coins, then print `name=Mira` and `coins=TOTAL` in dictionary order.",
      constraints: [
        'Require augmented assignment to `hero["coins"]`, a `For` directly over `hero`, lookup `hero[key]`, and an f-string.',
        "Visible bonus `3` -> `name=Mira\ncoins=7`; hidden `0` -> `name=Mira\ncoins=4` and `6` -> `name=Mira\ncoins=10`.",
      ],
      starter: {
        kind: "inline",
        code: 'hero = {"name": "Mira", "coins": 4}\nbonus = int(input())\n\n# Add bonus to coins.\n# Print each entry as key=value by looping over hero.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-22",
      hints: [
        "Update the coins key before the loop.",
        "The loop variable is one key.",
        "Print the value with `hero[key]` inside the f-string.",
      ],
      feedback: {
        "replacing-coins-with-bonus": "Add the bonus to the existing value.",
        "printing-only-keys": "Use each key to look up and print its value.",
      },
      success: "The record was updated and fully reported.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 23,
    slug: "fixed-pairs-with-tuples",
    unitId: 5,
    kind: "lesson",
    title: "Fixed Pairs with Tuples",
    objective: "Create and unpack a two-value tuple.",
    permittedThroughLevel: 23,
    introducedConcepts: ["C_TUPLE", "C_DICT_ITEMS"],
    lesson: {
      what: "A tuple is an ordered collection usually used for a fixed group. Unpacking assigns its positions to multiple names at once; dictionary `.items()` supplies key-value tuples that can be unpacked the same way.",
      why: "Tuples are convenient for coordinates and paired return values.",
      example: {
        code: 'record = {"maps": 2}\nfor key, value in record.items():\n    print(f"{key}: {value}")',
        stdout: "maps: 2",
        explanation:
          "It shows dictionary item pairs being unpacked; the challenge practices the same unpacking with a coordinate tuple.",
      },
    },
    challenge: {
      brief: "Build a tuple from both inputs, unpack it, and print `x + y`.",
      constraints: [
        "Require a two-element `Tuple`, unpack assignment, and sum of unpacked names.",
        "Visible `3`, `8` -> `11`; hidden `0`, `5` -> `5` and `-2`, `7` -> `5`.",
      ],
      starter: {
        kind: "inline",
        code: "first = int(input())\nsecond = int(input())\n\n# Put the values in point, unpack x and y, then print their sum.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-23",
      hints: [
        "A tuple uses parentheses and a comma.",
        "Unpack with `x, y = point`.",
        "Print the sum only after unpacking.",
      ],
      feedback: {
        "list-instead-of-tuple":
          "This mission asks for a fixed tuple with parentheses.",
        "printing-tuple": "Unpack and add its two numeric values.",
      },
      success: "The coordinate pair unpacked cleanly.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 24,
    slug: "unique-values-with-sets",
    unitId: 5,
    kind: "lesson",
    title: "Unique Values with Sets",
    objective: "Use a set to remove duplicates and test membership.",
    permittedThroughLevel: 24,
    introducedConcepts: ["C_SET_LITERAL", "C_MEMBERSHIP"],
    lesson: {
      what: "A set keeps only unique values. The `in` operator asks whether a value belongs to a collection.",
      why: "Sets make duplicate removal and membership questions simple.",
      example: {
        code: 'tags = {"map", "map", "lamp"}\nprint(len(tags))\nprint("map" in tags)',
        stdout: "2\nTrue",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Print the number of unique colors and the boolean membership result.",
      constraints: [
        "Require a `Set` containing all three variables, `len`, and an `In` comparison.",
        "Visible `blue`, `red`, `blue` -> `2\nTrue`; hidden `red`, `green`, `red` -> `2\nFalse` and `blue`, `blue`, `blue` -> `1\nTrue`.",
      ],
      starter: {
        kind: "inline",
        code: 'first = input()\nsecond = input()\nthird = input()\n\n# Create colors as a set from all three answers.\n# Print its size, then whether "blue" is present.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-24",
      hints: [
        "Put the three variables between curly braces.",
        "A set discards repeated values automatically.",
        'Membership is written `"blue" in colors`.',
      ],
      feedback: {
        "dictionary-syntax": "A set has values but no colons.",
        "text-true-false": "Print the membership comparison itself.",
      },
      success: "Duplicates cleared; membership confirmed.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 25,
    slug: "explorer-profile",
    unitId: 5,
    kind: "checkpoint",
    title: "Checkpoint: Explorer Profile",
    objective:
      "Combine dictionary update/iteration, tuple unpacking, and set uniqueness.",
    permittedThroughLevel: 24,
    introducedConcepts: [],
    lesson: {
      what: "Different collections express different shapes: dictionaries label fields, tuples hold fixed positions, and sets keep unique values.",
      why: "Choosing the right collection makes a program clearer.",
      example: {
        code: 'camp = {"name": "Pine"}\npoint = (2, 3)\nx, y = point\ntools = {"map", "map", "lamp"}\nfor key, value in camp.items():\n    print(f"{key}: {value}")\nprint(x + y)\nprint(len(tools))',
        stdout: "name: Pine\n5\n2",
        explanation:
          "It combines the three collection shapes with different data.",
      },
    },
    challenge: {
      brief: "Produce the four requested lines in that order.",
      constraints: [
        "Require dictionary key update, `.items()` loop, tuple unpack, set, and length.",
        "Visible `Mira`, `guide`, `scout` -> `name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2`; hidden `Ari`, `cook`, `cook` -> `name: Ari\nvisits: 2\nCoordinate total: 7\nUnique roles: 2` and `Bo`, `guide`, `guide` -> `name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1`.",
      ],
      starter: {
        kind: "inline",
        code: 'name = input()\nfirst_role = input()\nsecond_role = input()\n\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\n\n# Increase visits once.\n# Print profile entries as key: value.\n# Unpack position and print Coordinate total: VALUE.\n# Print Unique roles: VALUE.',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-25",
      hints: [
        'Update `profile["visits"]` before iterating.',
        "The profile loop prints the first two lines in insertion order.",
        "Unpack `position`, then use `len(roles)` for the final line.",
      ],
      feedback: {
        "three-unique-roles-in-visible-case":
          "Sets merge duplicate `guide` values.",
        "dictionary-printed-as-one-value":
          "Use `.items()` and one formatted line per entry.",
      },
      success: "Every collection is doing the job it fits best.",
    },
    reward: { xp: 30, badgeId: "Collection Cartographer" },
    estimatedMinutes: 15,
  },
];

const unit05Case = (id, visibility, inputs, stdout) => ({
  id,
  visibility,
  inputs,
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: inputs.length },
  ],
});

const UNIT_05_VALIDATIONS = [
  {
    id: "level-21",
    policy: {
      permittedThroughLevel: 21,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "hero", valueNode: "Dict" },
        { kind: "node", node: "Dict", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "hero",
          collection: "Dict",
          entries: [
            {
              key: unit05Literal("name"),
              value: unit05Literal("Mira"),
            },
            {
              key: unit05Literal("coins"),
              value: unit05Literal(4),
            },
          ],
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [unit05Case("visible", "visible", [], "Mira\n4")],
  },
  {
    id: "level-22",
    policy: {
      permittedThroughLevel: 22,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "hero", valueNode: "Dict" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "hero",
          collection: "Dict",
          entries: [
            {
              key: unit05Literal("name"),
              value: unit05Literal("Mira"),
            },
            {
              key: unit05Literal("coins"),
              value: unit05Literal(4),
            },
          ],
        },
        { kind: "assignment", target: "bonus", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
        {
          kind: "assignment",
          target: 'hero["coins"]',
          valueNode: "Name",
        },
        { kind: "node", node: "AugAssign", min: 1, max: 1 },
        { kind: "operator", node: "AugAssign", operator: "Add" },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "dictionaryIteration",
          dictionary: "hero",
          mode: "keys",
          targets: ["key"],
          valueLookup: "hero[key]",
          printTemplate: "{key}={hero[key]}",
        },
        { kind: "node", node: "JoinedStr", min: 1, max: 1 },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [
        {
          kind: "call",
          name: "items",
          receiver: "hero",
          min: 1,
          argCount: 0,
        },
      ],
    },
    cases: [
      unit05Case("visible", "visible", ["3"], "name=Mira\ncoins=7"),
      unit05Case("hidden-zero", "hidden", ["0"], "name=Mira\ncoins=4"),
      unit05Case("hidden-six", "hidden", ["6"], "name=Mira\ncoins=10"),
    ],
  },
  {
    id: "level-23",
    policy: {
      permittedThroughLevel: 23,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "first", valueNode: "Call" },
        { kind: "assignment", target: "second", valueNode: "Call" },
        { kind: "call", name: "input", min: 2, max: 2, argCount: 0 },
        { kind: "call", name: "int", min: 2, max: 2, argCount: 1 },
        { kind: "assignment", target: "point", valueNode: "Tuple" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "point",
          collection: "Tuple",
          elements: [unit05Name("first"), unit05Name("second")],
        },
        { kind: "assignment", target: "x, y", valueNode: "Name" },
        {
          kind: "relationship",
          type: "unpackFeedsOperator",
          source: "point",
          targets: ["x", "y"],
          operator: "Add",
          call: "print",
        },
        {
          kind: "operator",
          node: "BinOp",
          operator: "Add",
          withinCall: "print",
        },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      unit05Case("visible", "visible", ["3", "8"], "11"),
      unit05Case("hidden-zero-five", "hidden", ["0", "5"], "5"),
      unit05Case("hidden-negative", "hidden", ["-2", "7"], "5"),
    ],
  },
  {
    id: "level-24",
    policy: {
      permittedThroughLevel: 24,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 3, max: 3, argCount: 0 },
        { kind: "assignment", target: "colors", valueNode: "Set" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "colors",
          collection: "Set",
          elements: [
            unit05Name("first"),
            unit05Name("second"),
            unit05Name("third"),
          ],
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        { kind: "operator", node: "Compare", operator: "In" },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      unit05Case("visible", "visible", ["blue", "red", "blue"], "2\nTrue"),
      unit05Case(
        "hidden-no-blue",
        "hidden",
        ["red", "green", "red"],
        "2\nFalse",
      ),
      unit05Case(
        "hidden-all-blue",
        "hidden",
        ["blue", "blue", "blue"],
        "1\nTrue",
      ),
    ],
  },
  {
    id: "level-25",
    policy: {
      permittedThroughLevel: 24,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "call", name: "input", min: 3, max: 3, argCount: 0 },
        { kind: "assignment", target: "profile", valueNode: "Dict" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "profile",
          collection: "Dict",
          entries: [
            {
              key: unit05Literal("name"),
              value: unit05Name("name"),
            },
            {
              key: unit05Literal("visits"),
              value: unit05Literal(1),
            },
          ],
        },
        { kind: "assignment", target: "position", valueNode: "Tuple" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "position",
          collection: "Tuple",
          elements: [unit05Literal(3), unit05Literal(4)],
        },
        { kind: "assignment", target: "roles", valueNode: "Set" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "roles",
          collection: "Set",
          elements: [
            unit05Literal("guide"),
            unit05Name("first_role"),
            unit05Name("second_role"),
          ],
        },
        {
          kind: "assignment",
          target: 'profile["visits"]',
          valueNode: "Constant",
        },
        { kind: "node", node: "AugAssign", min: 1, max: 1 },
        { kind: "operator", node: "AugAssign", operator: "Add" },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "call",
          name: "items",
          receiver: "profile",
          min: 1,
          max: 1,
          argCount: 0,
        },
        {
          kind: "relationship",
          type: "dictionaryIteration",
          dictionary: "profile",
          mode: "items",
          targets: ["key", "value"],
          printTemplate: "{key}: {value}",
        },
        { kind: "assignment", target: "x, y", valueNode: "Name" },
        {
          kind: "relationship",
          type: "unpackFeedsOperator",
          source: "position",
          targets: ["x", "y"],
          operator: "Add",
          call: "print",
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 3, max: 3 },
        { kind: "call", name: "print", min: 3, max: 3, argCount: 1 },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: [
            "{key}: {value}",
            "Coordinate total: {x + y}",
            "Unique roles: {len(roles)}",
          ],
        },
      ],
      forbid: [],
    },
    cases: [
      unit05Case(
        "visible",
        "visible",
        ["Mira", "guide", "scout"],
        "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      ),
      unit05Case(
        "hidden-duplicate-cook",
        "hidden",
        ["Ari", "cook", "cook"],
        "name: Ari\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      ),
      unit05Case(
        "hidden-all-guide",
        "hidden",
        ["Bo", "guide", "guide"],
        "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1",
      ),
    ],
  },
];

const UNIT_05_NEAR_MISSES = [
  {
    levelId: 21,
    code: 'hero = {"name": "Mira", "coins": 5}\nprint(hero["name"])\nprint(hero["coins"])',
    caseId: "invalid-dictionary-syntax",

    expectedFailure: "missing_requirement",
  },
  {
    levelId: 22,
    code: 'hero = {"name": "Mira", "coins": 4}\nbonus = int(input())\nhero["coins"] += bonus\nfor key in hero:\n    print(f"{hero[key]}={key}")',
    caseId: "items-one-level-early",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["3"],
      expectedStdout: "name=Mira\ncoins=7",
      actualStdout: "name=Mira\ncoins=7",
    },
  },
  {
    levelId: 23,
    code: "first = int(input())\nsecond = int(input())\npoint = [first, second]\nx, y = point\nprint(x + y)",
    caseId: "list-instead-of-tuple",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["3", "8"],
      expectedStdout: "11",
      actualStdout: "11",
    },
  },
  {
    levelId: 24,
    code: 'first = input()\nsecond = input()\nthird = input()\ncolors = {first: 0, second: 0, third: 0}\nprint(len(colors))\nprint("blue" in colors)',
    caseId: "dictionary-instead-of-set",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["blue", "red", "blue"],
      expectedStdout: "2\nTrue",
      actualStdout: "2\nTrue",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\nprofile["visits"] += 1\nprint(profile)\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint(f"Unique roles: {len(roles)}")',
    caseId: "profile-printed-as-dictionary",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["Mira", "guide", "scout"],
      expectedStdout:
        "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      actualStdout:
        "{'name': 'Mira', 'visits': 2}\nCoordinate total: 7\nUnique roles: 2",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = ["guide", first_role, second_role]\nprofile["visits"] += 1\nfor key, value in profile.items():\n    print(f"{key}: {value}")\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint(f"Unique roles: {len(roles)}")',
    caseId: "list-counts-duplicate-roles",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["Mira", "guide", "scout"],
      expectedStdout:
        "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      actualStdout:
        "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 3",
    },
  },
  {
    levelId: 25,
    code: 'name = input()\nfirst_role = input()\nsecond_role = input()\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\nprofile["visits"] += 1\nfor key, value in profile.items():\n    print(f"{key}: {value}")\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint("Unique roles: 2")',
    caseId: "hard-coded-unique-role-count",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["Bo", "guide", "guide"],
      expectedStdout:
        "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1",
      actualStdout: "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
    },
  },
];

const UNIT_05_REFERENCE_SOLUTIONS = {
  "level-21.py":
    'hero = {"name": "Mira", "coins": 4}\nprint(hero["name"])\nprint(hero["coins"])\n',
  "level-22.py":
    'hero = {"name": "Mira", "coins": 4}\nbonus = int(input())\n\nhero["coins"] += bonus\nfor key in hero:\n    print(f"{key}={hero[key]}")\n',
  "level-23.py":
    "first = int(input())\nsecond = int(input())\n\npoint = (first, second)\nx, y = point\nprint(x + y)\n",
  "level-24.py":
    'first = input()\nsecond = input()\nthird = input()\n\ncolors = {first, second, third}\nprint(len(colors))\nprint("blue" in colors)\n',
  "level-25.py":
    'name = input()\nfirst_role = input()\nsecond_role = input()\n\nprofile = {"name": name, "visits": 1}\nposition = (3, 4)\nroles = {"guide", first_role, second_role}\n\nprofile["visits"] += 1\nfor key, value in profile.items():\n    print(f"{key}: {value}")\nx, y = position\nprint(f"Coordinate total: {x + y}")\nprint(f"Unique roles: {len(roles)}")\n',
};

async function loadUnit05Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-05-map-room.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-05.js"),
      import("../fixtures/near-misses/unit-05.js"),
    ]);
  return { levels, validations, nearMisses };
}

describe("Unit 5 - Map Room", () => {
  test("has the exact five learner records, concepts, boundaries, and badge", async () => {
    const { levels } = await loadUnit05Modules();

    expect(levels).toEqual(UNIT_05_LEVELS);
    expect(
      levels.map(({ permittedThroughLevel }) => permittedThroughLevel),
    ).toEqual([21, 22, 23, 24, 24]);
    expect(levels.map(({ introducedConcepts }) => introducedConcepts)).toEqual([
      ["C_DICT_LITERAL", "C_DICT_LOOKUP"],
      ["C_DICT_UPDATE", "C_DICT_ITERATION"],
      ["C_TUPLE", "C_DICT_ITEMS"],
      ["C_SET_LITERAL", "C_MEMBERSHIP"],
      [],
    ]);
    expect(levels.at(-1).reward).toEqual({
      xp: 30,
      badgeId: "Collection Cartographer",
    });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("unlocks dictionary, tuple, and set syntax only at exact boundaries", () => {
    expect(profileFor(21).literals).toEqual(
      expect.arrayContaining(["Dict", "Subscript.DictionaryKey"]),
    );
    expect(profileFor(21).methods).not.toContain("items");
    expect(profileFor(21).augAssignRules.map(({ id }) => id)).not.toContain(
      "target:subscript",
    );

    expect(profileFor(22).assignments).toContain("Subscript");
    expect(profileFor(22).methods).not.toContain("items");
    expect(profileFor(22).augAssignRules).toContainEqual({
      id: "target:subscript",
      targetKind: "subscript",
      receiverType: "dict",
      operators: ["Add", "Sub"],
    });

    expect(profileFor(23).assignments).toContain("Tuple");
    expect(profileFor(23).literals).toContain("Tuple");
    expect(profileFor(23).methods).toContain("items");
    expect(profileFor(24).literals).toContain("Set");
    expect(profileFor(24).operators).toContain("In");
    expect(profileFor(25)).toEqual({ ...profileFor(24), levelId: 25 });
  });

  test("keeps items unavailable in level 22 and teaches unpacking before the checkpoint", async () => {
    const { levels, validations } = await loadUnit05Modules();

    expect(levels[1].lesson.example.code).not.toContain(".items()");
    expect(levels[2].lesson.example.code).toContain(".items()");
    expect(validations[1].source.forbid).toContainEqual({
      kind: "call",
      name: "items",
      receiver: "hero",
      min: 1,
      argCount: 0,
    });
    expect(
      validations[2].source.require.find(
        ({ type }) => type === "unpackFeedsOperator",
      ),
    ).toEqual({
      kind: "relationship",
      type: "unpackFeedsOperator",
      source: "point",
      targets: ["x", "y"],
      operator: "Add",
      call: "print",
    });
    expect(levels[2].introducedConcepts).toContain("C_TUPLE");
    expect(levels[4].introducedConcepts).toEqual([]);
  });

  test("uses exact validators, dynamic cases, and insertion-order dictionary output", async () => {
    const { validations } = await loadUnit05Modules();

    expect(validations).toEqual(UNIT_05_VALIDATIONS);
    for (const validation of validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
    expect(
      validations.map(({ policy }) => policy.permittedThroughLevel),
    ).toEqual([21, 22, 23, 24, 24]);
    expect(validations.map(({ cases }) => cases.length)).toEqual([
      1, 3, 3, 3, 3,
    ]);
    expect(validations[1].cases[0].assertions[0].value).toBe(
      "name=Mira\ncoins=7",
    );
    expect(validations[4].cases[0].assertions[0].value).toBe(
      "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
    );
  });

  test("keeps collection relationships closed, typed, nested-key-safe, and JSON-safe", () => {
    const relationships = [
      {
        kind: "relationship",
        type: "literalCollectionAssignment",
        target: "hero",
        collection: "Dict",
        entries: [
          {
            key: unit05Literal("name"),
            value: unit05Literal("Mira"),
          },
        ],
      },
      {
        kind: "relationship",
        type: "dictionaryIteration",
        dictionary: "hero",
        mode: "keys",
        targets: ["key"],
        valueLookup: "hero[key]",
        printTemplate: "{key}={hero[key]}",
      },
      {
        kind: "relationship",
        type: "unpackFeedsOperator",
        source: "point",
        targets: ["x", "y"],
        operator: "Add",
        call: "print",
      },
    ];
    const canonical = makeValidation("level-25", {
      source: { require: relationships, forbid: [] },
    });

    expect(
      curriculumSchema.normalizeValidation(canonical).source.require,
    ).toEqual(relationships);
    for (const relationship of relationships) {
      expect(() =>
        curriculumSchema.normalizeValidation(
          makeValidation("level-25", {
            source: {
              require: [{ ...relationship, callback: "grade" }],
              forbid: [],
            },
          }),
        ),
      ).toThrow(`unknown ${relationship.type} relationship keys`);
    }
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-21", {
          source: {
            require: [
              {
                ...relationships[0],
                entries: [
                  {
                    key: { ...unit05Literal("name"), callback: "grade" },
                    value: unit05Literal("Mira"),
                  },
                ],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("literalCollectionAssignment.entries[0].key has unknown keys");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-24", {
          source: {
            require: [
              {
                kind: "relationship",
                type: "literalCollectionAssignment",
                target: "colors",
                collection: "Set",
                elements: [{ ...unit05Name("first"), callback: "grade" }],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("literalCollectionAssignment.elements[0] has unknown keys");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-22", {
          source: {
            require: [
              {
                ...relationships[1],
                targets: ["key", "key"],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("dictionaryIteration.targets must contain unique names");
  });

  test("never makes set validation or output depend on iteration order", async () => {
    const { validations } = await loadUnit05Modules();
    const setValidations = [validations[3], validations[4]];

    for (const validation of setValidations) {
      const setRelationship = validation.source.require.find(
        ({ type, collection }) =>
          type === "literalCollectionAssignment" && collection === "Set",
      );
      expect(setRelationship).toBeDefined();
      expect(
        validation.source.require.some(
          ({ type, dictionary }) =>
            type === "dictionaryIteration" &&
            dictionary === setRelationship.target,
        ),
      ).toBe(false);
    }
    expect(
      validations[3].cases.map(({ assertions }) => assertions[0].value),
    ).toEqual(["2\nTrue", "2\nFalse", "1\nTrue"]);
    expect(
      validations[4].cases.map(({ assertions }) => assertions[0].value),
    ).toEqual([
      "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      "name: Ari\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1",
    ]);
  });

  test("stores exact required near misses with at least three checkpoint failures", async () => {
    const { nearMisses } = await loadUnit05Modules();

    expect(nearMisses).toEqual(UNIT_05_NEAR_MISSES);
    expect(nearMisses.filter(({ levelId }) => levelId === 25)).toHaveLength(3);
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
    ]);
  });

  test("stores the exact reference solution inventory and text with final LF", () => {
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-2[1-5]\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_05_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_05_REFERENCE_SOLUTIONS,
    )) {
      expect(readFileSync(`${directory}/${filename}`, "utf8")).toBe(expected);
    }
  });
});

const UNIT_06_LEVELS = [
  {
    id: 26,
    slug: "name-a-reusable-action",
    unitId: 6,
    kind: "lesson",
    title: "Name a Reusable Action",
    objective: "Define and call a no-argument function.",
    permittedThroughLevel: 26,
    introducedConcepts: ["C_FUNCTION", "C_NO_ARGUMENT_CALL", "C_PASS"],
    lesson: {
      what: "A function gives a name to a reusable block of code. Defining it stores the steps; calling it runs them.",
      why: "Functions prevent repeated code and divide work into understandable pieces.",
      example: {
        code: 'def wave():\n    print("hello")\n\nwave()',
        stdout: "hello",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Make `signal()` print `Trail clear`, then call it once.",
      constraints: [
        "Require `FunctionDef` named `signal`, `print` inside its body, and one top-level call.",
        "Visible stdout is exactly `Trail clear`.",
        "`pass` may remain only if another statement performs the work.",
      ],
      starter: {
        kind: "inline",
        code: "def signal():\n    # Replace this line with the mission output.\n    pass\n\n# Call signal once.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-26",
      hints: [
        "Indented lines belong to the function.",
        "Replace `pass` with a print call.",
        "After the definition, call `signal()` without arguments.",
      ],
      feedback: {
        "never-calling-function":
          "Defining stores the steps; call the function to run them.",
        "unindented-body": "Indent the function body by four spaces.",
      },
      success: "Your first reusable action answered the call.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 27,
    slug: "give-it-parameters",
    unitId: 6,
    kind: "lesson",
    title: "Give It Parameters",
    objective: "Accept a parameter and use the argument supplied by each call.",
    permittedThroughLevel: 27,
    introducedConcepts: ["C_FUNCTION_PARAMETERS", "C_POSITIONAL_ARGUMENTS"],
    lesson: {
      what: "A parameter is a function's local name for an incoming value. A call supplies an argument for that parameter.",
      why: "Parameters let one function handle many values.",
      example: {
        code: 'def show(item):\n    print(f"Item: {item}")\n\nshow("map")',
        stdout: "Item: map",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Use the parameter so any name receives the correct greeting.",
      constraints: [
        "Require function `greet` with one parameter and an f-string using it.",
        "Visible call output is `Welcome, Mira!`.",
        'Hidden direct calls `greet("Ada")` and `greet("Bo")` capture stdout.',
      ],
      starter: {
        kind: "inline",
        code: 'def greet(name):\n    # Print Welcome, NAME!\n    pass\n\ngreet("Mira")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-27",
      hints: [
        "The parameter `name` changes for each call.",
        "Use that name inside an f-string in the function.",
        'The key line can start `print(f"Welcome, {name}`.',
      ],
      feedback: {
        "hard-coded-mira": "Hidden calls use other names; use the parameter.",
        "returning-without-printing":
          "This mission asks the function to print.",
      },
      success: "One function now welcomes every traveler.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 28,
    slug: "send-a-value-back",
    unitId: 6,
    kind: "lesson",
    title: "Send a Value Back",
    objective: "Return a computed value and use it outside the function.",
    permittedThroughLevel: 28,
    introducedConcepts: ["C_RETURN"],
    lesson: {
      what: "`return` ends a function call and sends one value back to the caller. The caller can print, store, or combine that value.",
      why: "Returned results make functions composable.",
      example: {
        code: "def triple(n):\n    return n * 3\n\nprint(triple(4))",
        stdout: "12",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Implement `double` with a return value.",
      constraints: [
        "Require a `Return` whose expression uses the parameter and multiplication.",
        "Visible stdout is exactly `12`.",
        "Hidden direct calls check `double(0) == 0`, `double(9) == 18`, and `double(-3) == -6`.",
      ],
      starter: {
        kind: "inline",
        code: "def double(number):\n    # Return twice the number.\n    pass\n\nprint(double(6))",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-28",
      hints: [
        "Do not print inside `double`; send a value back.",
        "Use the parameter in a multiplication expression.",
        "The function line you need begins `return number *`.",
      ],
      feedback: {
        "printing-inside-function":
          "The hidden checks inspect the returned value.",
        "returning-literal-12": "Use the parameter so other numbers work.",
      },
      success: "Your function returned a reusable result.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 29,
    slug: "helpful-defaults",
    unitId: 6,
    kind: "lesson",
    title: "Helpful Defaults",
    objective: "Give a function parameter a default value.",
    permittedThroughLevel: 29,
    introducedConcepts: ["C_DEFAULT_PARAMETERS"],
    lesson: {
      what: "A default parameter supplies a value when the caller leaves that argument out. A caller can still provide a replacement.",
      why: "Defaults make common calls short while preserving flexibility.",
      example: {
        code: 'def label(name, mark="+"):\n    return f"{mark}{name}"\n\nprint(label("camp"))',
        stdout: "+camp",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Return a badge string that uses the default symbol or a supplied replacement.",
      constraints: [
        "Require two parameters with one default and a return f-string using both.",
        "Visible stdout is exactly `* Mira *`.",
        'Hidden direct calls check `badge("Sol", "#") == "# Sol #"` and `badge("Ada") == "* Ada *"`.',
      ],
      starter: {
        kind: "inline",
        code: 'def badge(name, symbol="*"):\n    # Return: SYMBOL NAME SYMBOL\n    pass\n\nprint(badge("Mira"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-29",
      hints: [
        "The default is already in the function heading.",
        "Build the returned text from both parameters.",
        'Return `f"{symbol} {name} {symbol}"`.',
      ],
      feedback: {
        "always-using-star-literal":
          "Use `symbol` so a caller can replace the default.",
        "printing-instead-of-returning":
          "The challenge checks the returned string.",
      },
      success: "The function is simple by default and flexible on demand.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 30,
    slug: "route-analyzer",
    unitId: 6,
    kind: "checkpoint",
    title: "Checkpoint: Route Analyzer",
    objective:
      "Define a function with parameters/default, loop over a list, use a conditional, and return a tuple.",
    permittedThroughLevel: 29,
    introducedConcepts: [],
    lesson: {
      what: "A well-shaped function accepts data, performs its own calculation, and returns a result without depending on fixed outside values.",
      why: "This makes logic testable and reusable.",
      example: {
        code: "def count_large(values, limit=10):\n    count = 0\n    for value in values:\n        if value >= limit:\n            count += 1\n    return count\nprint(count_large([4, 12, 15]))",
        stdout: "2",
        explanation:
          "It demonstrates a parameterized accumulator returning one value rather than the checkpoint's tuple.",
      },
    },
    challenge: {
      brief: "Complete `analyze`.",
      constraints: [
        "Require named function, two parameters with one default, one loop, one conditional, accumulators, and tuple return.",
        "Visible stdout is exactly `15\n2`.",
        "Hidden direct calls check empty, custom-target, and boundary data.",
      ],
      starter: {
        kind: "inline",
        code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n\n    # Add every step to total.\n    # Count values greater than or equal to target.\n    # Return (total, reached).\n    pass\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-30",
      hints: [
        "One loop can update both accumulators.",
        "Increase `reached` only when a value meets the target.",
        "After the loop, `return (total, reached)`.",
      ],
      feedback: {
        "return-inside-loop": "Return after every list item has been visited.",
        "fixed-target-5": "Compare against the `target` parameter.",
      },
      success: "The route analyzer works beyond its example.",
    },
    reward: { xp: 30, badgeId: "Function Smith" },
    estimatedMinutes: 15,
  },
];

const unit06StdoutCase = (id, visibility, stdout) => ({
  id,
  visibility,
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
  ],
});

const unit06CallCase = (id, assertion) => ({
  id,
  visibility: "hidden",
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [assertion],
});

const UNIT_06_VALIDATIONS = [
  {
    id: "level-26",
    policy: {
      permittedThroughLevel: 26,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "signal",
          parameters: [],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "signal",
          node: "Call",
          name: "print",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "signal",
          min: 1,
          max: 1,
          argCount: 0,
        },
      ],
      forbid: [],
    },
    cases: [unit06StdoutCase("visible", "visible", "Trail clear")],
  },
  {
    id: "level-27",
    policy: {
      permittedThroughLevel: 27,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "greet",
          parameters: ["name"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "greet",
          node: "Call",
          name: "print",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "functionParameterDataflow",
          function: "greet",
          parameter: "name",
          container: "JoinedStr",
          role: "formattedValue",
        },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: ["Welcome, {name}!"],
          function: "greet",
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "greet",
          min: 1,
          max: 1,
          argCount: 1,
        },
      ],
      forbid: [],
    },
    cases: [
      unit06StdoutCase("visible", "visible", "Welcome, Mira!"),
      unit06CallCase("hidden-ada", {
        type: "callStdout",
        function: "greet",
        args: ["Ada"],
        value: "Welcome, Ada!",
      }),
      unit06CallCase("hidden-bo", {
        type: "callStdout",
        function: "greet",
        args: ["Bo"],
        value: "Welcome, Bo!",
      }),
    ],
  },
  {
    id: "level-28",
    policy: {
      permittedThroughLevel: 28,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "double",
          parameters: ["number"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "functionReturn",
          function: "double",
          valueNode: "BinOp",
          operator: "Mult",
          parameters: ["number"],
          operands: [
            { kind: "parameter", name: "number" },
            { kind: "literal", value: 2 },
          ],
          location: "functionBody",
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "double",
          min: 1,
          max: 1,
          argCount: 1,
        },
      ],
      forbid: [
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "double",
          node: "Call",
          name: "print",
          min: 1,
        },
      ],
    },
    cases: [
      unit06StdoutCase("visible", "visible", "12"),
      unit06CallCase("hidden-zero", {
        type: "callReturn",
        function: "double",
        args: [0],
        value: 0,
      }),
      unit06CallCase("hidden-nine", {
        type: "callReturn",
        function: "double",
        args: [9],
        value: 18,
      }),
      unit06CallCase("hidden-negative", {
        type: "callReturn",
        function: "double",
        args: [-3],
        value: -6,
      }),
    ],
  },
  {
    id: "level-29",
    policy: {
      permittedThroughLevel: 29,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "badge",
          parameters: ["name", "symbol"],
          defaults: ["*"],
        },
        {
          kind: "relationship",
          type: "functionReturn",
          function: "badge",
          valueNode: "JoinedStr",
          parameters: ["name", "symbol"],
          template: "{symbol} {name} {symbol}",
          location: "functionBody",
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "badge",
          min: 1,
          max: 1,
          argCount: 1,
        },
      ],
      forbid: [
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "badge",
          node: "Call",
          name: "print",
          min: 1,
        },
      ],
    },
    cases: [
      unit06StdoutCase("visible", "visible", "* Mira *"),
      unit06CallCase("hidden-custom-symbol", {
        type: "callReturn",
        function: "badge",
        args: ["Sol", "#"],
        value: "# Sol #",
      }),
      unit06CallCase("hidden-default-symbol", {
        type: "callReturn",
        function: "badge",
        args: ["Ada"],
        value: "* Ada *",
      }),
    ],
  },
  {
    id: "level-30",
    policy: {
      permittedThroughLevel: 29,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "analyze",
          parameters: ["steps", "target"],
          defaults: [5],
        },
        {
          kind: "relationship",
          type: "functionParameterDataflow",
          function: "analyze",
          parameter: "steps",
          container: "For",
          role: "iterable",
        },
        {
          kind: "relationship",
          type: "functionParameterDataflow",
          function: "analyze",
          parameter: "target",
          container: "Compare",
          role: "comparator",
          operator: "GtE",
        },
        {
          kind: "relationship",
          type: "functionLoopNesting",
          function: "analyze",
          loop: "For",
          iterable: "steps",
          target: "step",
          initializers: [
            { target: "total", value: 0 },
            { target: "reached", value: 0 },
          ],
          conditional: {
            left: "step",
            operator: "GtE",
            right: "target",
          },
          unconditionalUpdates: [
            {
              target: "total",
              operator: "Add",
              value: { kind: "name", name: "step" },
            },
          ],
          conditionalUpdates: [
            {
              target: "reached",
              operator: "Add",
              value: { kind: "literal", value: 1 },
            },
          ],
        },
        {
          kind: "relationship",
          type: "functionReturn",
          function: "analyze",
          valueNode: "Tuple",
          elements: ["total", "reached"],
          location: "afterLoop",
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "analyze",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "module",
          node: "Call",
          name: "print",
          min: 2,
          max: 2,
          argCount: 1,
        },
      ],
      forbid: [],
    },
    cases: [
      unit06StdoutCase("visible", "visible", "15\n2"),
      unit06CallCase("hidden-empty", {
        type: "callReturn",
        function: "analyze",
        args: [[], 5],
        value: [0, 0],
      }),
      unit06CallCase("hidden-tens", {
        type: "callReturn",
        function: "analyze",
        args: [[10, 1, 10]],
        value: [21, 2],
      }),
      unit06CallCase("hidden-boundary", {
        type: "callReturn",
        function: "analyze",
        args: [[2, 3], 3],
        value: [5, 1],
      }),
    ],
  },
];

const UNIT_06_NEAR_MISSES = [
  {
    levelId: 26,
    code: 'def signal():\n    print("Trail clear")',
    caseId: "define-without-call",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: [],
      expectedStdout: "Trail clear",
      actualStdout: "",
    },
  },
  {
    levelId: 27,
    code: 'def greet(name):\n    print("Welcome, Mira!")\n\ngreet("Mira")',
    caseId: "hard-coded-parameter-output",

    expectedFailure: "missing_requirement",
    probe: {
      function: "greet",
      args: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Mira!",
    },
  },
  {
    levelId: 27,
    code: 'def greet(name):\n    print(f"{\'Welcome\'}, {name}!")\n\ngreet("Mira")',
    caseId: "wrong-greeting-template",

    expectedFailure: "missing_requirement",
    probe: {
      function: "greet",
      args: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Ada!",
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    print(number * 2)\n\nprint(double(6))",
    caseId: "print-instead-of-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "double",
      args: [9],
      expectedReturn: 18,
      actualReturn: null,
      actualStdout: "18",
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    number * 2\n    return 12\n\nprint(double(6))",
    caseId: "decoy-number-use-hard-coded-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "double",
      args: [9],
      expectedReturn: 18,
      actualReturn: 12,
    },
  },
  {
    levelId: 28,
    code: "def double(number):\n    factor = 2\n    if number == 7:\n        factor = 3\n    return number * factor\n\nprint(double(6))",
    caseId: "nonliteral-return-factor",

    expectedFailure: "missing_requirement",
    returnShape: {
      valueNode: "BinOp",
      operator: "Mult",
      operands: [
        { kind: "parameter", name: "number" },
        { kind: "name", name: "factor" },
      ],
    },
    probe: {
      listedCalls: [
        { args: [6], value: 12 },
        { args: [0], value: 0 },
        { args: [9], value: 18 },
        { args: [-3], value: -6 },
      ],
      unseen: {
        args: [7],
        expectedReturn: 14,
        actualReturn: 21,
      },
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    return f"* {name} *"\n\nprint(badge("Mira"))',
    caseId: "ignored-custom-default-argument",

    expectedFailure: "missing_requirement",
    probe: {
      function: "badge",
      args: ["Sol", "#"],
      expectedReturn: "# Sol #",
      actualReturn: "* Sol *",
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    f"{symbol} {name} {symbol}"\n    return "* Mira *"\n\nprint(badge("Mira"))',
    caseId: "decoy-parameters-hard-coded-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "badge",
      args: ["Sol", "#"],
      expectedReturn: "# Sol #",
      actualReturn: "* Mira *",
    },
  },
  {
    levelId: 29,
    code: 'def badge(name, symbol="*"):\n    ending = symbol\n    if name == "Eve":\n        ending = "!"\n    return f"{symbol} {name} {ending}"\n\nprint(badge("Mira"))',
    caseId: "noncanonical-return-template",

    expectedFailure: "missing_requirement",
    returnShape: {
      valueNode: "JoinedStr",
      template: "{symbol} {name} {ending}",
    },
    probe: {
      listedCalls: [
        { args: ["Mira"], value: "* Mira *" },
        { args: ["Sol", "#"], value: "# Sol #" },
        { args: ["Ada"], value: "* Ada *" },
      ],
      unseen: {
        args: ["Eve"],
        expectedReturn: "* Eve *",
        actualReturn: "* Eve !",
      },
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n        return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "return-inside-loop",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[3, 7, 5]],
      expectedReturn: [15, 2],
      actualReturn: [3, 0],
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= 5:\n            reached += 1\n    return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "fixed-target",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[2, 3], 3],
      expectedReturn: [5, 1],
      actualReturn: [5, 0],
    },
  },
  {
    levelId: 30,
    code: "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n    return (reached, total)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])",
    caseId: "reversed-tuple-return",

    expectedFailure: "missing_requirement",
    probe: {
      function: "analyze",
      args: [[3, 7, 5]],
      expectedReturn: [15, 2],
      actualReturn: [2, 15],
    },
  },
];

const UNIT_06_REFERENCE_SOLUTIONS = {
  "level-26.py": 'def signal():\n    print("Trail clear")\n\nsignal()\n',
  "level-27.py":
    'def greet(name):\n    print(f"Welcome, {name}!")\n\ngreet("Mira")\n',
  "level-28.py":
    "def double(number):\n    return number * 2\n\nprint(double(6))\n",
  "level-29.py":
    'def badge(name, symbol="*"):\n    return f"{symbol} {name} {symbol}"\n\nprint(badge("Mira"))\n',
  "level-30.py":
    "def analyze(steps, target=5):\n    total = 0\n    reached = 0\n\n    for step in steps:\n        total += step\n        if step >= target:\n            reached += 1\n\n    return (total, reached)\n\nresult = analyze([3, 7, 5])\nprint(result[0])\nprint(result[1])\n",
};

async function loadUnit06Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-06-function-forge.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-06.js"),
      import("../fixtures/near-misses/unit-06.js"),
    ]);
  return { levels, validations, nearMisses };
}

describe("Unit 6 - Function Forge", () => {
  test("has the exact five learner records, concepts, boundaries, and badge", async () => {
    const { levels } = await loadUnit06Modules();

    expect(levels).toEqual(UNIT_06_LEVELS);
    expect(
      levels.map(({ permittedThroughLevel }) => permittedThroughLevel),
    ).toEqual([26, 27, 28, 29, 29]);
    expect(levels.map(({ introducedConcepts }) => introducedConcepts)).toEqual([
      ["C_FUNCTION", "C_NO_ARGUMENT_CALL", "C_PASS"],
      ["C_FUNCTION_PARAMETERS", "C_POSITIONAL_ARGUMENTS"],
      ["C_RETURN"],
      ["C_DEFAULT_PARAMETERS"],
      [],
    ]);
    expect(levels.at(-1).reward).toEqual({
      xp: 30,
      badgeId: "Function Smith",
    });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("preserves pass scaffolding while requiring executable function work", async () => {
    const { levels, validations } = await loadUnit06Modules();

    expect(profileFor(26).statements).toContain("Pass");
    expect(levels[0].challenge.starter.code).toContain("    pass");
    expect(validations[0].source.require).toContainEqual({
      kind: "relationship",
      type: "scopedNode",
      scope: "function",
      function: "signal",
      node: "Call",
      name: "print",
      min: 1,
      max: 1,
      argCount: 1,
    });
    expect(
      validations[0].source.forbid.some(({ node }) => node === "Pass"),
    ).toBe(false);
  });

  test("uses exact signatures, direct-call cases, and stdout-versus-return contracts", async () => {
    const { validations } = await loadUnit06Modules();

    expect(validations).toEqual(UNIT_06_VALIDATIONS);
    for (const validation of validations) {
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(
        validation,
      );
    }
    expect(
      validations.map(({ source }) =>
        source.require.find(({ kind }) => kind === "function"),
      ),
    ).toEqual([
      { kind: "function", name: "signal", parameters: [], defaults: [] },
      { kind: "function", name: "greet", parameters: ["name"], defaults: [] },
      {
        kind: "function",
        name: "double",
        parameters: ["number"],
        defaults: [],
      },
      {
        kind: "function",
        name: "badge",
        parameters: ["name", "symbol"],
        defaults: ["*"],
      },
      {
        kind: "function",
        name: "analyze",
        parameters: ["steps", "target"],
        defaults: [5],
      },
    ]);
    expect(validations.map(({ cases }) => cases.length)).toEqual([
      1, 3, 4, 3, 4,
    ]);
    expect(
      validations[1].cases.slice(1).map(({ assertions }) => assertions[0].type),
    ).toEqual(["callStdout", "callStdout"]);
    expect(
      validations
        .slice(2)
        .flatMap(({ cases }) =>
          cases.slice(1).map(({ assertions }) => assertions[0].type),
        ),
    ).toEqual([
      "callReturn",
      "callReturn",
      "callReturn",
      "callReturn",
      "callReturn",
      "callReturn",
      "callReturn",
      "callReturn",
    ]);
    expect(validations[2].source.forbid).toContainEqual({
      kind: "relationship",
      type: "scopedNode",
      scope: "function",
      function: "double",
      node: "Call",
      name: "print",
      min: 1,
    });
  });

  test("locks parameter dataflow, return shape and location, and checkpoint loop nesting", async () => {
    const { validations } = await loadUnit06Modules();

    expect(validations[1].source.require).toContainEqual({
      kind: "relationship",
      type: "callsMatchJoinedStrTemplates",
      call: "print",
      templates: ["Welcome, {name}!"],
      function: "greet",
    });
    expect(validations[2].source.require).toContainEqual({
      kind: "relationship",
      type: "functionReturn",
      function: "double",
      valueNode: "BinOp",
      operator: "Mult",
      parameters: ["number"],
      operands: [
        { kind: "parameter", name: "number" },
        { kind: "literal", value: 2 },
      ],
      location: "functionBody",
    });
    expect(validations[3].source.require).toContainEqual({
      kind: "relationship",
      type: "functionReturn",
      function: "badge",
      valueNode: "JoinedStr",
      parameters: ["name", "symbol"],
      template: "{symbol} {name} {symbol}",
      location: "functionBody",
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "functionLoopNesting",
      function: "analyze",
      loop: "For",
      iterable: "steps",
      target: "step",
      initializers: [
        { target: "total", value: 0 },
        { target: "reached", value: 0 },
      ],
      conditional: {
        left: "step",
        operator: "GtE",
        right: "target",
      },
      unconditionalUpdates: [
        {
          target: "total",
          operator: "Add",
          value: { kind: "name", name: "step" },
        },
      ],
      conditionalUpdates: [
        {
          target: "reached",
          operator: "Add",
          value: { kind: "literal", value: 1 },
        },
      ],
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "functionReturn",
      function: "analyze",
      valueNode: "Tuple",
      elements: ["total", "reached"],
      location: "afterLoop",
    });
    expect(
      validations.flatMap(({ source }) =>
        source.require.filter(
          ({ type }) => type === "functionParameterDataflow",
        ),
      ),
    ).toHaveLength(3);
  });

  test("keeps every Unit 6 relationship closed, typed, and JSON-safe", () => {
    const relationships = [
      {
        kind: "relationship",
        type: "scopedNode",
        scope: "module",
        node: "Call",
        name: "signal",
        min: 1,
        max: 1,
        argCount: 0,
      },
      {
        kind: "relationship",
        type: "functionParameterDataflow",
        function: "double",
        parameter: "number",
        container: "BinOp",
        role: "operand",
        operator: "Mult",
      },
      {
        kind: "relationship",
        type: "functionReturn",
        function: "double",
        valueNode: "BinOp",
        operator: "Mult",
        parameters: ["number"],
        operands: [
          { kind: "parameter", name: "number" },
          { kind: "literal", value: 2 },
        ],
        location: "functionBody",
      },
      {
        kind: "relationship",
        type: "functionReturn",
        function: "analyze",
        valueNode: "Tuple",
        elements: ["total", "reached"],
        location: "afterLoop",
      },
      UNIT_06_VALIDATIONS[4].source.require.find(
        ({ type }) => type === "functionLoopNesting",
      ),
    ];
    const returnWithoutParameters = { ...relationships[2] };
    delete returnWithoutParameters.parameters;
    const canonical = makeValidation("level-30", {
      source: { require: relationships, forbid: [] },
    });

    expect(
      curriculumSchema.normalizeValidation(canonical).source.require,
    ).toEqual(relationships);
    for (const relationship of relationships) {
      expect(() =>
        curriculumSchema.normalizeValidation(
          makeValidation("level-30", {
            source: {
              require: [{ ...relationship, callback: "grade" }],
              forbid: [],
            },
          }),
        ),
      ).toThrow(`unknown ${relationship.type} relationship keys`);
    }
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-26", {
          source: {
            require: [
              {
                ...relationships[0],
                function: "signal",
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("module scopedNode must not include function");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-28", {
          source: {
            require: [
              {
                ...relationships[1],
                container: "JoinedStr",
                role: "formattedValue",
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow(
      "JoinedStr parameter dataflow must use formattedValue without operator",
    );
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-30", {
          source: {
            require: [
              {
                ...relationships[4],
                conditionalUpdates: [
                  {
                    target: "reached",
                    operator: "Add",
                    value: {
                      kind: "literal",
                      value: 1,
                      callback: "grade",
                    },
                  },
                ],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow(
      "functionLoopNesting.conditionalUpdates[0].value has unknown keys",
    );
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-28", {
          source: {
            require: [returnWithoutParameters],
            forbid: [],
          },
        }),
      ),
    ).toThrow("BinOp functionReturn requires parameters");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-28", {
          source: {
            require: [
              {
                ...relationships[2],
                operands: [
                  {
                    ...relationships[2].operands[0],
                    callback: "grade",
                  },
                  relationships[2].operands[1],
                ],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("functionReturn.operands[0] has unknown keys");
    const factorMiss = UNIT_06_NEAR_MISSES.find(
      ({ caseId }) => caseId === "nonliteral-return-factor",
    );
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-28", {
          source: {
            require: [
              {
                kind: "relationship",
                type: "functionReturn",
                function: "double",
                parameters: ["number"],
                location: "functionBody",
                ...factorMiss.returnShape,
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("functionReturn.operands[1].kind must be parameter or literal");
    const templateMiss = UNIT_06_NEAR_MISSES.find(
      ({ caseId }) => caseId === "noncanonical-return-template",
    );
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-29", {
          source: {
            require: [
              {
                kind: "relationship",
                type: "functionReturn",
                function: "badge",
                parameters: ["name", "symbol"],
                location: "functionBody",
                ...templateMiss.returnShape,
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow(
      "functionReturn.template placeholders must exactly match parameters",
    );
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-30", {
          source: {
            require: [
              {
                ...relationships[4],
                loop: "While",
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("functionLoopNesting.loop must be For");
    expect(() =>
      curriculumSchema.normalizeValidation(
        makeValidation("level-29", {
          source: {
            require: [
              {
                kind: "function",
                name: "badge",
                parameters: ["name", "symbol"],
                defaults: [{ callback: "grade" }],
              },
            ],
            forbid: [],
          },
        }),
      ),
    ).toThrow("function matcher.defaults[0] must be a JSON scalar");
  });

  test("rejects hidden raw metadata before JSON cloning", () => {
    const symbolKey = makeValidation("level-26");
    symbolKey[Symbol("hidden")] = true;

    const nonEnumerable = makeValidation("level-26");
    Object.defineProperty(nonEnumerable.policy, "hidden", {
      value: true,
      enumerable: false,
    });

    const accessor = makeValidation("level-26");
    Object.defineProperty(accessor.policy, "trap", {
      enumerable: true,
      get() {
        throw new Error("accessor must not run");
      },
    });

    const customArray = makeValidation("level-26");
    customArray.source.require.extra = true;

    for (const validation of [
      symbolKey,
      nonEnumerable,
      accessor,
      customArray,
    ]) {
      expect(() => curriculumSchema.normalizeValidation(validation)).toThrow(
        "validation must be JSON-safe",
      );
    }
  });

  test("stores exact required near misses with three checkpoint failures", async () => {
    const { nearMisses } = await loadUnit06Modules();

    expect(nearMisses).toEqual(UNIT_06_NEAR_MISSES);
    expect(nearMisses.filter(({ levelId }) => levelId === 30)).toHaveLength(3);
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
    ]);
    const adversarial = nearMisses.filter(({ caseId }) =>
      ["nonliteral-return-factor", "noncanonical-return-template"].includes(
        caseId,
      ),
    );
    expect(adversarial.map(({ probe }) => probe.listedCalls.length)).toEqual([
      4, 3,
    ]);
    expect(adversarial.map(({ probe }) => probe.unseen.actualReturn)).toEqual([
      21,
      "* Eve !",
    ]);
  });

  test("stores the exact reference solution inventory and text with final LF", () => {
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-(2[6-9]|30)\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_06_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_06_REFERENCE_SOLUTIONS,
    )) {
      expect(readFileSync(`${directory}/${filename}`, "utf8")).toBe(expected);
    }
  });
});

const UNIT_07_LEVELS = [
  {
    id: 31,
    slug: "catch-an-error",
    unitId: 7,
    kind: "lesson",
    title: "Catch an Error",
    objective: "Catch `ZeroDivisionError` with a targeted `try`/`except`.",
    permittedThroughLevel: 31,
    introducedConcepts: ["C_TRY_EXCEPT", "C_ZERO_DIVISION_ERROR"],
    lesson: {
      what: "Code in `try` runs normally. If the named error happens, its `except` block runs instead of ending the program.",
      why: "Targeted handling lets a program recover from expected problems.",
      example: {
        code: 'try:\n    print(8 / 0)\nexcept ZeroDivisionError:\n    print("blocked")',
        stdout: "blocked",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Handle division by zero while preserving normal division.",
      constraints: [
        "Require a `Try` with an except handler specifically for `ZeroDivisionError`.",
        "Visible `0` -> `Cannot divide`; hidden `2` -> `5.0` and `5` -> `2.0`.",
      ],
      starter: {
        kind: "inline",
        code: "number = int(input())\n\n# Try to print 10 / number.\n# Catch only ZeroDivisionError and print Cannot divide.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-31",
      hints: [
        "Put the risky division inside `try`.",
        "Name the exact error after `except`.",
        "The handler heading is `except ZeroDivisionError:`.",
      ],
      feedback: {
        "bare-except": "Catch only the error this mission expects.",
        "division-outside-try":
          "The risky line must be inside the protected block.",
      },
      success: "The error was caught without losing the normal path.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 32,
    slug: "validate-text",
    unitId: 7,
    kind: "lesson",
    title: "Validate Text",
    objective: "Convert text safely and return a fallback on `ValueError`.",
    permittedThroughLevel: 32,
    introducedConcepts: ["C_VALUE_ERROR"],
    lesson: {
      what: "`int()` raises `ValueError` when text is not a whole number. A small conversion function can return a clear fallback.",
      why: "User-supplied text is not always valid, so robust programs check it.",
      example: {
        code: 'def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\nprint(parse("bad"))',
        stdout: "0",
        explanation:
          "It shows the invalid conversion taking the targeted fallback path.",
      },
    },
    challenge: {
      brief: "Implement the targeted conversion function.",
      constraints: [
        "Require `Try`, `int(text)`, handler for `ValueError`, and returns on both paths.",
        'Visible `12\n-1`; hidden calls `"7" -> 7`, `"oops" -> -1`, and `"-3" -> -3`.',
      ],
      starter: {
        kind: "inline",
        code: 'def to_number(text):\n    # Return int(text), or -1 when conversion fails.\n    pass\n\nprint(to_number("12"))\nprint(to_number("bad"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-32",
      hints: [
        "Try returning the conversion directly.",
        "Only failed conversion should reach except.",
        "The except branch returns `-1`.",
      ],
      feedback: {
        "treating-negative-text-as-invalid":
          '`int("-3")` is valid and should return -3.',
        "bare-except": "Catch `ValueError` specifically.",
      },
      success: "Unexpected text now has a safe path.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 33,
    slug: "write-a-file",
    unitId: 7,
    kind: "lesson",
    title: "Write a File",
    objective: 'Write text to a virtual file with `with open(..., "w")`.',
    permittedThroughLevel: 33,
    introducedConcepts: ["C_WITH_OPEN_WRITE"],
    lesson: {
      what: '`open(name, "w")` creates or replaces a text file in this mission\'s virtual folder. A `with` block closes it automatically.',
      why: "Files let a program produce data that can be read later.",
      example: {
        code: 'with open("note.txt", "w") as file:\n    file.write("ready\\n")\nprint("saved")',
        stdout: "saved",
        explanation:
          "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief:
        "Create `route.txt` with exact content `north\\neast\\ncamp\\n`, then print `saved`.",
      constraints: [
        'Require `With`, allowed `open("route.txt", "w")`, and at least one write.',
        "Visible stdout `saved`; file exists with exact bytes.",
        "Absolute paths and traversal fail before execution.",
      ],
      starter: {
        kind: "inline",
        code: "# Write north, east, and camp on separate lines in route.txt.\n# Then print saved.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-33",
      hints: [
        "Open the exact relative filename in write mode.",
        "Newlines inside text are written as `\\n`.",
        'One valid write is `file.write("north\\neast\\ncamp\\n")`.',
      ],
      feedback: {
        "missing-final-newline": "The file needs a newline after camp.",
        "printing-content-instead-of-writing":
          "The grader checks the virtual file itself.",
      },
      success: "The route is saved inside the mission workspace.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 34,
    slug: "read-a-file",
    unitId: 7,
    kind: "lesson",
    title: "Read a File",
    objective:
      "Read lines from a seeded virtual file, strip newlines, convert, and accumulate.",
    permittedThroughLevel: 34,
    introducedConcepts: ["C_FILE_READ", "C_STRIP"],
    lesson: {
      what: "A file opened for reading can be looped over one line at a time. `strip()` removes the line ending before conversion.",
      why: "Reading turns saved text back into data a program can use.",
      example: {
        code: 'with open("names.txt") as file:\n    for line in file:\n        print(line.strip())',
        stdout: "Mira\nSol",
        explanation: "It shows line endings being removed before output.",
      },
    },
    challenge: {
      brief: "Sum every number in the provided file.",
      constraints: [
        "Require read-mode `With`, loop over file, `strip`, `int`, and accumulator.",
        "Visible file `4\\n7\\n` -> `11`; hidden `1\\n2\\n3\\n` -> `6` and `10\\n` -> `10`.",
      ],
      starter: {
        kind: "inline",
        code: "total = 0\n\n# Open scores.txt for reading.\n# Add each stripped integer line to total.\n# Print total after reading.",
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-34",
      hints: [
        "The test harness creates `scores.txt` before your code runs.",
        "Convert `line.strip()` with `int()`.",
        "Add inside the loop, print after the with block.",
      ],
      feedback: {
        "trying-to-create-scores-txt":
          "This mission already provides the input file; open it for reading.",
        "printing-each-number": "Accumulate and print one final total.",
      },
      success: "The saved numbers returned as one useful total.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  },
  {
    id: 35,
    slug: "safe-score-log",
    unitId: 7,
    kind: "checkpoint",
    title: "Checkpoint: Safe Score Log",
    objective:
      "Validate text, write valid data, read it back, and return a result from one function.",
    permittedThroughLevel: 34,
    introducedConcepts: [],
    lesson: {
      what: "Reliable file workflows validate before writing and verify by reading the saved value.",
      why: "Bad data should not create misleading files.",
      example: {
        code: 'def save_note(text):\n    with open("note.txt", "w") as file:\n        file.write(text)\n    with open("note.txt") as file:\n        return file.read()\nprint(save_note("ready"))',
        stdout: "ready",
        explanation:
          "It demonstrates write-then-read without the checkpoint's validation rule.",
      },
    },
    challenge: {
      brief: "Complete `store_score` exactly as described.",
      constraints: [
        "Require function/default, targeted `ValueError`, negative check, write and read `With` blocks, and return values.",
        "Visible -> `saved: 12` with `score.txt` content `12`.",
        'Hidden: `"7"` saves `7`; `"oops"` returns `invalid` and creates no file; `"-1"` returns `invalid` and creates no file; custom safe filename works.',
      ],
      starter: {
        kind: "inline",
        code: 'def store_score(text, filename="score.txt"):\n    # Convert text safely.\n    # Return "invalid" for conversion failure or a negative score.\n    # Write a valid score, read it back, and return "saved: VALUE".\n    pass\n\nprint(store_score("12"))',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-35",
      hints: [
        "Convert first inside try/except.",
        "Return early before opening a file when the value is invalid.",
        'Write with `file.write(f"{score}")`, then open the same filename and build `f"saved: {file.read()}"`.',
      ],
      feedback: {
        "invalid-input-creates-a-file":
          "Validate and return before opening write mode.",
        "catching-all-errors": "Only conversion failure is expected here.",
      },
      success: "The score log accepts good data and refuses bad data.",
    },
    reward: { xp: 30, badgeId: "Safe Scripter" },
    estimatedMinutes: 15,
  },
];

const inputCase07 = (id, visibility, input, stdout) => ({
  id,
  visibility,
  inputs: [input],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 1 },
  ],
});

const fileStdoutCase07 = (
  id,
  visibility,
  seedFiles,
  stdout,
  assertions = [],
) => ({
  id,
  visibility,
  inputs: [],
  seedFiles,
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
    ...assertions,
  ],
});

const UNIT_07_VALIDATIONS = [
  {
    id: "level-31",
    policy: {
      permittedThroughLevel: 31,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "module",
          exception: "ZeroDivisionError",
          protectedKind: "operator",
          protectedNode: "BinOp",
          protectedOperator: "Div",
          allowProtectedOutside: false,
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase07("visible", "visible", "0", "Cannot divide"),
      inputCase07("hidden-normal-two", "hidden", "2", "5.0"),
      inputCase07("hidden-normal-five", "hidden", "5", "2.0"),
    ],
  },
  {
    id: "level-32",
    policy: {
      permittedThroughLevel: 32,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "to_number",
          parameters: ["text"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "function",
          function: "to_number",
          exception: "ValueError",
          protectedKind: "call",
          protectedCall: "int",
          protectedArgumentNames: ["text"],
          allowProtectedOutside: false,
          tryReturns: true,
          handlerReturns: true,
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase07("visible", "visible", {}, "12\n-1"),
      {
        id: "hidden-seven",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "callReturn", function: "to_number", args: ["7"], value: 7 },
        ],
      },
      {
        id: "hidden-oops",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "callReturn",
            function: "to_number",
            args: ["oops"],
            value: -1,
          },
        ],
      },
      {
        id: "hidden-negative",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "callReturn",
            function: "to_number",
            args: ["-3"],
            value: -3,
          },
        ],
      },
    ],
  },
  {
    id: "level-33",
    policy: {
      permittedThroughLevel: 33,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "withOpen",
          scope: "module",
          pathKind: "literal",
          path: "route.txt",
          mode: "write",
          bodyOperation: "write",
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase07("visible", "visible", {}, "saved", [
        { type: "fileExact", path: "route.txt", value: "north\neast\ncamp\n" },
        { type: "fileCountAtMost", count: 1 },
      ]),
    ],
  },
  {
    id: "level-34",
    policy: {
      permittedThroughLevel: 34,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "withOpenLineAccumulator",
          scope: "module",
          pathKind: "literal",
          path: "scores.txt",
          lineTarget: "line",
          stripMethod: "strip",
          convertCall: "int",
          accumulator: "total",
          operator: "Add",
          printAfter: true,
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase07("visible", "visible", { "scores.txt": "4\n7\n" }, "11"),
      fileStdoutCase07(
        "hidden-three-lines",
        "hidden",
        { "scores.txt": "1\n2\n3\n" },
        "6",
      ),
      fileStdoutCase07(
        "hidden-one-line",
        "hidden",
        { "scores.txt": "10\n" },
        "10",
      ),
    ],
  },
  {
    id: "level-35",
    policy: {
      permittedThroughLevel: 34,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "store_score",
          parameters: ["text", "filename"],
          defaults: ["score.txt"],
        },
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "function",
          function: "store_score",
          exception: "ValueError",
          protectedKind: "call",
          protectedCall: "int",
          protectedArgumentNames: ["text"],
          allowProtectedOutside: false,
          handlerReturns: true,
        },
        {
          kind: "relationship",
          type: "guardedReturnBeforeWithOpen",
          function: "store_score",
          name: "score",
          operator: "Lt",
          value: 0,
          returnValue: "invalid",
          pathName: "filename",
          beforeModes: ["write", "read"],
        },
        {
          kind: "relationship",
          type: "withOpen",
          scope: "function",
          function: "store_score",
          pathKind: "name",
          path: "filename",
          mode: "write",
          bodyOperation: "write",
        },
        {
          kind: "relationship",
          type: "withOpenReadReturn",
          scope: "function",
          function: "store_score",
          pathKind: "name",
          path: "filename",
          method: "read",
          template: "saved: {content}",
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase07("visible", "visible", {}, "saved: 12", [
        { type: "fileExact", path: "score.txt", value: "12" },
      ]),
      {
        id: "hidden-seven",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["7"],
            bind: "result",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "result" },
            value: "saved: 7",
          },
          { type: "fileExact", path: "score.txt", value: "7" },
        ],
      },
      {
        id: "hidden-oops",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["oops"],
            bind: "defaultResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["oops", "invalid-score.txt"],
            bind: "customResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "defaultResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "customResult" },
            value: "invalid",
          },
          { type: "fileExact", path: "score.txt", value: "12" },
          { type: "fileAbsent", path: "invalid-score.txt" },
        ],
      },
      {
        id: "hidden-negative",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["-1"],
            bind: "defaultResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["-1", "negative-score.txt"],
            bind: "customResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "defaultResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "customResult" },
            value: "invalid",
          },
          { type: "fileExact", path: "score.txt", value: "12" },
          { type: "fileAbsent", path: "negative-score.txt" },
        ],
      },
      {
        id: "hidden-negative-two-eight",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["-2", "negative-two.txt"],
            bind: "negativeTwoResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["-8", "negative-eight.txt"],
            bind: "negativeEightResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "negativeTwoResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "negativeEightResult" },
            value: "invalid",
          },
          { type: "fileAbsent", path: "negative-two.txt" },
          { type: "fileAbsent", path: "negative-eight.txt" },
        ],
      },
      {
        id: "hidden-custom-file",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["9", "camp-score.txt"],
            bind: "result",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "result" },
            value: "saved: 9",
          },
          { type: "fileExact", path: "camp-score.txt", value: "9" },
        ],
      },
    ],
  },
];

const UNIT_07_NEAR_MISSES = [
  {
    levelId: 31,
    code: 'number = int(input())\n\ntry:\n    print(10 / number)\nexcept:\n    print("Cannot divide")',
    caseId: "bare-except",

    expectedFailure: "missing_requirement",
    probe: {
      expectedException: "ZeroDivisionError",
      actualException: null,
    },
  },
  {
    levelId: 32,
    code: 'def to_number(text):\n    try:\n        return int(text)\n    except:\n        return -1\n\nprint(to_number("12"))',
    caseId: "bare-except",

    expectedFailure: "missing_requirement",
    visible: "12",
  },
  {
    levelId: 31,
    code: 'number = int(input())\nresult = 10 / number\n\ntry:\n    print(result)\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    caseId: "risky-operation-outside-try",

    expectedFailure: "missing_requirement",
    probe: {
      inputs: ["0"],
      expectedStdout: "Cannot divide",
      actualError: "ZeroDivisionError",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "negative-score-accepted",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["-1", "negative-score.txt"],
      expectedReturn: "invalid",
      actualReturn: "saved: -1",
    },
  },
  {
    levelId: 33,
    code: 'with open("route.txt", "w") as file:\n    file.write("north\\neast\\ncamp")\n\nprint("saved")',
    caseId: "missing-final-newline",

    expectedFailure: "visible_mismatch",
    probe: {
      path: "route.txt",
      expectedFile: "north\neast\ncamp\n",
      actualFile: "north\neast\ncamp",
    },
  },
  {
    levelId: 34,
    code: 'total = 0\n\nwith open("scores.txt", "w") as file:\n    file.write("4\\n7\\n")\n\nprint(total)',
    caseId: "write-instead-of-read",

    expectedFailure: "missing_requirement",
    probe: {
      seedFiles: { "scores.txt": "4\n7\n" },
      expectedStdout: "11",
      actualStdout: "0",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        with open(filename, "w") as file:\n            file.write("invalid")\n        return "invalid"\n    if score < 0:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "invalid-checkpoint-file-created",

    expectedFailure: "hidden_mismatch",
    probe: {
      function: "store_score",
      args: ["oops", "invalid-score.txt"],
      expectedFile: null,
      actualFile: "invalid",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    if 0 < 1:\n        pass\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))',
    caseId: "decoy-negative-comparison",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["-2", "negative-two.txt"],
      expectedReturn: "invalid",
      actualReturn: "saved: -2",
    },
  },
  {
    levelId: 35,
    code: 'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n    if score < 0:\n        return "invalid"\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n    with open(filename) as file:\n        file.read()\n    return f"saved: {score}"\n\nprint(store_score("12"))',
    caseId: "ignored-read-result",

    expectedFailure: "missing_requirement",
    probe: {
      function: "store_score",
      args: ["9", "camp-score.txt"],
      expectedReturn: "saved: 9",
      actualReturn: "saved: 9",
      readResultUsed: false,
    },
  },
  {
    levelId: 34,
    code: 'total = 0\n\nwith open("scores.txt") as file:\n    for line in file:\n        line.strip()\n\ntotal += int("11")\nprint(total)',
    caseId: "disconnected-file-accumulator",

    expectedFailure: "missing_requirement",
    probe: {
      seedFiles: { "scores.txt": "1\n2\n3\n" },
      expectedStdout: "6",
      actualStdout: "11",
    },
  },
];

const UNIT_07_REFERENCE_SOLUTIONS = {
  "level-31.py":
    'number = int(input())\n\ntry:\n    print(10 / number)\nexcept ZeroDivisionError:\n    print("Cannot divide")\n',
  "level-32.py":
    'def to_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        return -1\n\nprint(to_number("12"))\nprint(to_number("bad"))\n',
  "level-33.py":
    'with open("route.txt", "w") as file:\n    file.write("north\\neast\\ncamp\\n")\n\nprint("saved")\n',
  "level-34.py":
    'total = 0\n\nwith open("scores.txt") as file:\n    for line in file:\n        total += int(line.strip())\n\nprint(total)\n',
  "level-35.py":
    'def store_score(text, filename="score.txt"):\n    try:\n        score = int(text)\n    except ValueError:\n        return "invalid"\n\n    if score < 0:\n        return "invalid"\n\n    with open(filename, "w") as file:\n        file.write(f"{score}")\n\n    with open(filename) as file:\n        return f"saved: {file.read()}"\n\nprint(store_score("12"))\n',
};

const loadUnit07Modules = async () => {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-07-safety-cabin.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-07.js"),
      import("../fixtures/near-misses/unit-07.js"),
    ]);
  return { levels, validations, nearMisses };
};

describe("Unit 7 - Safety Cabin", () => {
  test("has the exact five learner records, concepts, boundaries, and badge", async () => {
    const [{ validateLevel }, { default: levels }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/units/unit-07-safety-cabin.js"),
    ]);

    expect(levels).toEqual(UNIT_07_LEVELS);
    expect(
      levels.map(({ permittedThroughLevel }) => permittedThroughLevel),
    ).toEqual([31, 32, 33, 34, 34]);
    expect(levels.map(({ introducedConcepts }) => introducedConcepts)).toEqual([
      ["C_TRY_EXCEPT", "C_ZERO_DIVISION_ERROR"],
      ["C_VALUE_ERROR"],
      ["C_WITH_OPEN_WRITE"],
      ["C_FILE_READ", "C_STRIP"],
      [],
    ]);
    expect(levels.at(-1).reward).toEqual({
      xp: 30,
      badgeId: "Safe Scripter",
    });
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("stores exact validations for targeted errors, files, and custom names", async () => {
    const [{ normalizeValidation }, { validations }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-07.js"),
    ]);

    expect(validations).toEqual(UNIT_07_VALIDATIONS);
    expect(validations.map(({ cases }) => cases.length)).toEqual([
      3, 4, 1, 3, 6,
    ]);
    expect(validations.map(({ policy }) => policy.fileAccess)).toEqual([
      false,
      false,
      true,
      true,
      true,
    ]);
    for (const validation of validations) {
      expect(normalizeValidation(validation)).toEqual(validation);
    }
  });

  test("keeps targeted try and with-open relationships closed and typed", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const canonical = UNIT_07_VALIDATIONS[4];

    expect(normalizeValidation(canonical)).toEqual(canonical);
    expect(() =>
      normalizeValidation({
        ...canonical,
        source: {
          ...canonical.source,
          require: [
            {
              ...canonical.source.require[1],
              callback: "grade",
            },
          ],
        },
      }),
    ).toThrow("unknown targetedTryExcept relationship keys");
    expect(() =>
      normalizeValidation({
        ...canonical,
        source: {
          ...canonical.source,
          require: [
            {
              ...canonical.source.require[3],
              bodyOperation: "delete",
            },
          ],
        },
      }),
    ).toThrow("withOpen.bodyOperation must be write, read, or iterate");
    expect(() =>
      normalizeValidation({
        ...UNIT_07_VALIDATIONS[0],
        source: {
          require: [
            {
              ...UNIT_07_VALIDATIONS[0].source.require[0],
              exception: "",
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow("targetedTryExcept.exception must be a non-empty string");
  });

  test("couples the negative guard, read return, and line accumulator workflows", async () => {
    const { validations } =
      await import("../../tests/fixtures/legacy/curriculum/validations/unit-07.js");

    expect(validations[3].source.require).toEqual([
      {
        kind: "relationship",
        type: "withOpenLineAccumulator",
        scope: "module",
        pathKind: "literal",
        path: "scores.txt",
        lineTarget: "line",
        stripMethod: "strip",
        convertCall: "int",
        accumulator: "total",
        operator: "Add",
        printAfter: true,
      },
    ]);
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "guardedReturnBeforeWithOpen",
      function: "store_score",
      name: "score",
      operator: "Lt",
      value: 0,
      returnValue: "invalid",
      pathName: "filename",
      beforeModes: ["write", "read"],
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "withOpenReadReturn",
      scope: "function",
      function: "store_score",
      pathKind: "name",
      path: "filename",
      method: "read",
      template: "saved: {content}",
    });
    expect(validations[4].source.require).not.toContainEqual({
      kind: "operator",
      node: "Compare",
      operator: "Lt",
    });
  });

  test("keeps all coupled workflow relationships closed and discriminated", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const relationships = [
      UNIT_07_VALIDATIONS[3].source.require[0],
      UNIT_07_VALIDATIONS[4].source.require[2],
      UNIT_07_VALIDATIONS[4].source.require[4],
    ];

    for (const relationship of relationships) {
      expect(() =>
        normalizeValidation({
          ...UNIT_07_VALIDATIONS[4],
          source: {
            require: [{ ...relationship, callback: "grade" }],
            forbid: [],
          },
        }),
      ).toThrow(`unknown ${relationship.type} relationship keys`);
    }
    expect(() =>
      normalizeValidation({
        ...UNIT_07_VALIDATIONS[4],
        source: {
          require: [{ ...relationships[1], value: 1 }],
          forbid: [],
        },
      }),
    ).toThrow("guardedReturnBeforeWithOpen.value must be 0");
    expect(() =>
      normalizeValidation({
        ...UNIT_07_VALIDATIONS[4],
        source: {
          require: [{ ...relationships[2], method: "write" }],
          forbid: [],
        },
      }),
    ).toThrow("withOpenReadReturn.method must be read");
    expect(() =>
      normalizeValidation({
        ...UNIT_07_VALIDATIONS[4],
        source: {
          require: [{ ...relationships[0], operator: "Sub" }],
          forbid: [],
        },
      }),
    ).toThrow("withOpenLineAccumulator.operator must be Add");
  });

  test("rejects unsafe authored seed, assertion, and literal-open paths", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const canonical = UNIT_07_VALIDATIONS[2];

    expect(() =>
      normalizeValidation({
        ...canonical,
        cases: [
          {
            ...canonical.cases[0],
            seedFiles: { "../escape.txt": "blocked" },
          },
        ],
      }),
    ).toThrow("seed file path must be a safe relative POSIX path");
    expect(() =>
      normalizeValidation({
        ...canonical,
        cases: [
          {
            ...canonical.cases[0],
            assertions: [
              {
                type: "fileExact",
                path: "/tmp/escape.txt",
                value: "blocked",
              },
            ],
          },
        ],
      }),
    ).toThrow("fileExact.path must be a safe relative POSIX path");
    expect(() =>
      normalizeValidation({
        ...canonical,
        source: {
          require: [
            {
              ...canonical.source.require[0],
              path: "../route.txt",
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow("withOpen.path must be a safe relative POSIX path");
  });

  test("stores the six required near misses and three workflow regressions", async () => {
    const { nearMisses } = await loadUnit07Modules();

    expect(nearMisses).toEqual(UNIT_07_NEAR_MISSES);
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "visible_mismatch",
      "missing_requirement",
      "hidden_mismatch",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
    ]);
  });

  test("stores the exact reference solution inventory and final LF", async () => {
    const { readdirSync, readFileSync } = await import("node:fs");
    const { fileURLToPath } = await import("node:url");
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-(3[1-5])\.py$/.test(filename))
      .sort();

    expect(filenames).toEqual(Object.keys(UNIT_07_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_07_REFERENCE_SOLUTIONS,
    )) {
      const contents = readFileSync(`${directory}/${filename}`, "utf8");
      expect(contents).toBe(expected);
      expect(contents.endsWith("\n")).toBe(true);
    }
  });
});

const UNIT_08_REFERENCE_SOLUTIONS = {
  "level-36.py": "import math\n\nprint(math.sqrt(81))\n",
  "level-37.py":
    "import math\n\ndef tiles_needed(area, per_box):\n    return math.ceil(area / per_box)\n\nprint(tiles_needed(10, 4))\n",
  "level-38.py":
    "import random\n\ndef roll(seed_value):\n    random.seed(seed_value)\n    return random.randint(1, 6)\n\nprint(roll(4))\n",
  "level-39.py":
    "from statistics import mean as average\n\ndef average_score(values):\n    return average(values)\n\nprint(average_score([3, 6, 9]))\n",
  "level-40.py":
    "import math\nimport random\nfrom statistics import mean\n\ndef forecast(values, seed):\n    random.seed(seed)\n    rounded_average = math.ceil(mean(values))\n    index = random.randint(0, len(values) - 1)\n    chosen_value = values[index]\n    return (rounded_average, chosen_value)\n\nresult = forecast([2, 5, 9], 4)\nprint(result[0])\nprint(result[1])\n",
};

const loadUnit08Modules = async () => {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-08-module-observatory.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-08.js"),
      import("../fixtures/near-misses/unit-08.js"),
    ]);
  return { levels, validations, nearMisses };
};

describe("Unit 8 - Module Observatory", () => {
  test("has the exact five learner record identities, unlocks, rewards, and copy", async () => {
    const [{ validateLevel }, { default: levels }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/units/unit-08-module-observatory.js"),
    ]);

    expect(
      levels.map(
        ({
          id,
          slug,
          unitId,
          kind,
          title,
          objective,
          permittedThroughLevel,
          introducedConcepts,
          reward,
          estimatedMinutes,
        }) => ({
          id,
          slug,
          unitId,
          kind,
          title,
          objective,
          permittedThroughLevel,
          introducedConcepts,
          reward,
          estimatedMinutes,
        }),
      ),
    ).toEqual([
      {
        id: 36,
        slug: "import-a-module",
        unitId: 8,
        kind: "lesson",
        title: "Import a Module",
        objective:
          "Import `math` and call a function through its module namespace.",
        permittedThroughLevel: 36,
        introducedConcepts: ["C_MATH_SQRT"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 37,
        slug: "math-toolkit",
        unitId: 8,
        kind: "lesson",
        title: "Math Toolkit",
        objective: "Use `math.ceil` inside a reusable function.",
        permittedThroughLevel: 37,
        introducedConcepts: ["C_MATH_CEIL"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 38,
        slug: "predictable-randomness",
        unitId: 8,
        kind: "lesson",
        title: "Predictable Randomness",
        objective: "Seed `random` and generate a reproducible integer.",
        permittedThroughLevel: 38,
        introducedConcepts: ["C_RANDOM"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 39,
        slug: "selective-imports-and-aliases",
        unitId: 8,
        kind: "lesson",
        title: "Selective Imports and Aliases",
        objective:
          "Import `statistics.mean` with an alias and use it in a function.",
        permittedThroughLevel: 39,
        introducedConcepts: ["C_STATISTICS_MEAN"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 40,
        slug: "mission-forecast",
        unitId: 8,
        kind: "checkpoint",
        title: "Checkpoint: Mission Forecast",
        objective:
          "Combine full module imports, a selective import, math, deterministic random, and a returned tuple.",
        permittedThroughLevel: 39,
        introducedConcepts: [],
        reward: { xp: 30, badgeId: "Module Scout" },
        estimatedMinutes: 15,
      },
    ]);
    expect(levels.map(({ lesson }) => lesson)).toEqual([
      {
        what: "A module groups reusable tools under a name. `import math` makes its functions available as `math.function()`.",
        why: "Imports let programs reuse trusted library code.",
        example: {
          code: "import math\nprint(math.sqrt(49))",
          stdout: "7.0",
          explanation:
            "It shows a module-qualified call with data different from the mission.",
        },
      },
      {
        what: "`math.ceil(number)` rounds upward to the next whole number, unless the number is already whole.",
        why: "Rounding up is useful when partial boxes, trips, or days still require a whole unit.",
        example: {
          code: "import math\nprint(math.ceil(7 / 3))",
          stdout: "3",
          explanation:
            "The example uses the new idea with different data from your mission.",
        },
      },
      {
        what: "The `random` module produces pseudo-random values. Setting the same seed resets it to the same sequence, which makes behavior testable.",
        why: "Games use randomness, while tests need repeatable results.",
        example: {
          code: "import random\nrandom.seed(2)\nprint(random.randint(1, 3))",
          stdout: "1",
          explanation:
            "It shows that the same seed and bounds reproduce the same roll.",
        },
      },
      {
        what: "`from module import name as alias` brings in one tool under a chosen local name. The module prefix is no longer used for that tool.",
        why: "Selective imports can make focused code concise and readable.",
        example: {
          code: "from statistics import mean as center\nprint(center([2, 4]))",
          stdout: "3",
          explanation:
            "It shows that the alias, rather than the module prefix, is used at the call site.",
        },
      },
      {
        what: "Modules can work together inside your own function: one summarizes data, one rounds it, and one makes a reproducible choice.",
        why: "Library composition solves larger tasks without reinventing every tool.",
        example: {
          code: "import math\nimport random\nfrom statistics import mean\nrandom.seed(2)\naverage = math.ceil(mean([1, 4]))\nindex = random.randint(0, 1)\nprint(average)\nprint(index)",
          stdout: "3\n0",
          explanation:
            "It composes the three known module tools with data different from the checkpoint.",
        },
      },
    ]);
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("stores exact import policies, coupled module workflows, and trusted cases", async () => {
    const [{ normalizeValidation }, { validations }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-08.js"),
    ]);

    expect(validations.map(({ id, policy }) => ({ id, policy }))).toEqual([
      {
        id: "level-36",
        policy: {
          permittedThroughLevel: 36,
          allowedImports: ["math"],
          fileAccess: false,
        },
      },
      {
        id: "level-37",
        policy: {
          permittedThroughLevel: 37,
          allowedImports: ["math"],
          fileAccess: false,
        },
      },
      {
        id: "level-38",
        policy: {
          permittedThroughLevel: 38,
          allowedImports: ["random"],
          fileAccess: false,
        },
      },
      {
        id: "level-39",
        policy: {
          permittedThroughLevel: 39,
          allowedImports: ["statistics"],
          fileAccess: false,
        },
      },
      {
        id: "level-40",
        policy: {
          permittedThroughLevel: 39,
          allowedImports: ["math", "random", "statistics"],
          fileAccess: false,
        },
      },
    ]);
    expect(validations[0].source.require).toContainEqual({
      kind: "relationship",
      type: "qualifiedCallDestination",
      scope: "module",
      receiver: "math",
      name: "sqrt",
      arguments: [{ kind: "literal", value: 81 }],
      destination: "print",
    });
    expect(validations[1].source.require).toContainEqual({
      kind: "relationship",
      type: "qualifiedCallDestination",
      scope: "function",
      function: "tiles_needed",
      receiver: "math",
      name: "ceil",
      arguments: [
        {
          kind: "binOp",
          operator: "Div",
          left: { kind: "name", name: "area" },
          right: { kind: "name", name: "per_box" },
        },
      ],
      destination: "return",
    });
    expect(validations[2].source.require).toContainEqual({
      kind: "relationship",
      type: "orderedQualifiedCalls",
      function: "roll",
      before: {
        receiver: "random",
        name: "seed",
        arguments: [{ kind: "name", name: "seed_value" }],
      },
      after: {
        receiver: "random",
        name: "randint",
        arguments: [
          { kind: "literal", value: 1 },
          { kind: "literal", value: 6 },
        ],
      },
    });
    expect(validations[3].source.require).toContainEqual({
      kind: "relationship",
      type: "qualifiedCallDestination",
      scope: "function",
      function: "average_score",
      receiver: null,
      name: "average",
      arguments: [{ kind: "name", name: "values" }],
      destination: "return",
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "indexedTupleReturn",
      function: "forecast",
      collection: "values",
      index: "index",
      selected: "chosen_value",
      elements: ["rounded_average", "chosen_value"],
    });
    expect(
      validations[2].cases
        .slice(1)
        .map(({ assertions }) => assertions[0].reference),
    ).toEqual(["seededRandint", "seededRandint"]);
    expect(
      validations[4].cases
        .slice(1)
        .map(({ assertions }) => assertions[0].reference),
    ).toEqual(["ceilMeanAndSeededIndex", "ceilMeanAndSeededIndex"]);
    for (const validation of validations) {
      expect(normalizeValidation(validation)).toEqual(validation);
    }
  });

  test("keeps Module Observatory relationships closed and discriminated", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const { validations } =
      await import("../../tests/fixtures/legacy/curriculum/validations/unit-08.js");

    expect(() =>
      normalizeValidation({
        ...validations[0],
        source: {
          require: [{ ...validations[0].source.require[1], callback: "grade" }],
          forbid: [],
        },
      }),
    ).toThrow("unknown qualifiedCallDestination relationship keys");
    expect(() =>
      normalizeValidation({
        ...validations[2],
        source: {
          require: [
            {
              ...validations[2].source.require[3],
              before: {
                ...validations[2].source.require[3].before,
                name: "randint",
                arguments: validations[2].source.require[3].after.arguments,
              },
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow(
      "orderedQualifiedCalls.before.receiver must differ from orderedQualifiedCalls.after.receiver or name",
    );
    expect(() =>
      normalizeValidation({
        ...validations[4],
        source: {
          require: [
            {
              ...validations[4].source.require.at(-1),
              elements: ["chosen_value", "rounded_average"],
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow(
      "indexedTupleReturn.elements must preserve selected value second",
    );
  });

  test("stores the six required near misses and exact reference solutions with final LF", async () => {
    const { nearMisses } = await loadUnit08Modules();
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
      "missing_requirement",
    ]);
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const filenames = readdirSync(directory)
      .filter((filename) => /^level-(3[6-9]|40)\.py$/.test(filename))
      .sort();
    expect(filenames).toEqual(Object.keys(UNIT_08_REFERENCE_SOLUTIONS));
    for (const [filename, expected] of Object.entries(
      UNIT_08_REFERENCE_SOLUTIONS,
    )) {
      const contents = readFileSync(`${directory}/${filename}`, "utf8");
      expect(contents).toBe(expected);
      expect(contents.endsWith("\n")).toBe(true);
    }
  });
});

const UNIT_09_REFERENCE_SOLUTIONS = {
  "level-41.py":
    'class Beacon:\n    pass\n\nbeacon = Beacon()\nprint("Beacon ready")\n',
  "level-42.py":
    'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\nexplorer = Explorer("Mira")\nprint(explorer.name)\n',
  "level-43.py":
    'class Explorer:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f"I am {self.name}"\n\nexplorer = Explorer("Mira")\nprint(explorer.introduce())\n',
  "level-44.py":
    "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self, amount):\n        self.count += amount\n\n    def total(self):\n        return self.count\n\ncounter = Counter()\ncounter.add(2)\ncounter.add(3)\nprint(counter.total())\n",
  "level-45.py":
    'class QuestPack:\n    def __init__(self):\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\npack = QuestPack()\npack.add("water", 2)\npack.add("rope", 1)\npack.add("water", 3)\nprint(pack.inventory["water"])\nprint(pack.total())\n',
};

const loadUnit09Modules = async () => {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-09-workshop.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-09.js"),
      import("../fixtures/near-misses/unit-09.js"),
    ]);
  return { levels, validations, nearMisses };
};

describe("Unit 9 - Workshop", () => {
  test("has the exact five learner record identities, unlocks, rewards, and copy", async () => {
    const [{ validateLevel }, { default: levels }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/units/unit-09-workshop.js"),
    ]);

    const levelRecords = levels.map(
      ({
        id,
        slug,
        unitId,
        kind,
        title,
        objective,
        permittedThroughLevel,
        introducedConcepts,
        reward,
        estimatedMinutes,
      }) => ({
        id,
        slug,
        unitId,
        kind,
        title,
        objective,
        permittedThroughLevel,
        introducedConcepts,
        reward,
        estimatedMinutes,
      }),
    );

    expect(levelRecords).toEqual([
      {
        id: 41,
        slug: "make-a-class",
        unitId: 9,
        kind: "lesson",
        title: "Make a Class",
        objective: "Define a class and create an instance.",
        permittedThroughLevel: 41,
        introducedConcepts: ["C_CLASS"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 42,
        slug: "initialize-attributes",
        unitId: 9,
        kind: "lesson",
        title: "Initialize Attributes",
        objective: "Store constructor data on self in __init__.",
        permittedThroughLevel: 42,
        introducedConcepts: ["C_INIT", "C_SELF", "C_PUBLIC_ATTRIBUTE"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 43,
        slug: "add-methods",
        unitId: 9,
        kind: "lesson",
        title: "Add Methods",
        objective:
          "Define an instance method that reads object state and returns a value.",
        permittedThroughLevel: 43,
        introducedConcepts: ["C_INSTANCE_METHOD"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 44,
        slug: "change-object-state",
        unitId: 9,
        kind: "lesson",
        title: "Change Object State",
        objective:
          "Update an attribute in one method and read it through another.",
        permittedThroughLevel: 44,
        introducedConcepts: ["C_ATTRIBUTE_AUG_ASSIGN"],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 6,
      },
      {
        id: 45,
        slug: "checkpoint-quest-pack-class",
        unitId: 9,
        kind: "checkpoint",
        title: "Checkpoint: Quest Pack Class",
        objective:
          "Build a class backed by a dictionary, with methods that update and summarize state.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 30, badgeId: "Object Builder" },
        estimatedMinutes: 15,
      },
    ]);
    expect(levels.map(({ lesson }) => lesson)).toEqual([
      {
        what: "A class describes a kind of object. Calling the class creates an instance that follows that description.",
        why: "Classes group related data and behavior under one model.",
        example: {
          code: 'class Camp:\n    pass\n\ncamp = Camp()\nprint("created")',
          stdout: "created",
          explanation:
            "It shows that defining a class and instantiating it are separate actions.",
        },
      },
      {
        what: "`__init__` runs when an instance is created. Assigning `self.name = name` stores data on that particular object.",
        why: "Attributes let different instances carry different state.",
        example: {
          code: 'class Camp:\n    def __init__(self, name):\n        self.name = name\n\ncamp = Camp("Pine")\nprint(camp.name)',
          stdout: "Pine",
          explanation:
            "The example shows constructor input surviving as instance state.",
        },
      },
      {
        what: "A method is a function defined inside a class. It receives `self`, so it can use that instance's attributes.",
        why: "Methods keep behavior next to the data it uses.",
        example: {
          code: 'class Lamp:\n    def __init__(self, color):\n        self.color = color\n\n    def label(self):\n        return f"Lamp: {self.color}"\n\nprint(Lamp("blue").label())',
          stdout: "Lamp: blue",
          explanation: "It shows a method reading its own instance.",
        },
      },
      {
        what: "A method can change attributes on `self`. Later method calls see the updated state on that same instance.",
        why: "Stateful objects model counters, players, inventories, and other things that change.",
        example: {
          code: "class Lamp:\n    def __init__(self):\n        self.fuel = 0\n\n    def refill(self, amount):\n        self.fuel += amount\n\nlamp = Lamp()\nlamp.refill(4)\nprint(lamp.fuel)",
          stdout: "4",
          explanation:
            "It shows a method changing state that a later read can observe.",
        },
      },
      {
        what: "A practical class owns its data, exposes clear methods, and keeps repeated update logic in one place.",
        why: "This is the core model for the final project.",
        example: {
          code: 'class Scoreboard:\n    def __init__(self):\n        self.scores = {}\n\n    def add(self, name, score):\n        self.scores[name] = score\n\nboard = Scoreboard()\nboard.add("Ada", 4)\nprint(board.scores["Ada"])',
          stdout: "4",
          explanation:
            "It models dictionary state without solving duplicate accumulation or total.",
        },
      },
    ]);
    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("stores exact class contracts, constructor rules, and hidden behavior checks", async () => {
    const [{ normalizeValidation }, { validations }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-09.js"),
    ]);

    expect(validations.map(({ id, policy }) => ({ id, policy }))).toEqual([
      {
        id: "level-41",
        policy: {
          permittedThroughLevel: 41,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-42",
        policy: {
          permittedThroughLevel: 42,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-43",
        policy: {
          permittedThroughLevel: 43,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-44",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-45",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: [],
          fileAccess: false,
        },
      },
    ]);
    expect(validations[0].source.require).toContainEqual({
      kind: "class",
      name: "Beacon",
    });
    expect(validations[0].source.require).toContainEqual({
      kind: "call",
      name: "Beacon",
      argCount: 0,
      min: 1,
      max: 1,
    });
    expect(validations[0].source.require).toContainEqual({
      kind: "assignment",
      target: "beacon",
      valueNode: "Call",
    });
    expect(validations[0].cases[0].assertions).toContainEqual({
      type: "stdoutExact",
      value: "Beacon ready",
    });
    expect(validations[1].source.require).toContainEqual({
      kind: "class",
      name: "Explorer",
      methods: ["__init__"],
    });
    expect(validations[1].cases[1].assertions).toContainEqual({
      type: "classScenario",
      className: "Explorer",
      args: ["Ada"],
      steps: [{ op: "inspectAttribute", attribute: "name", bind: "name" }],
      returns: [{ actual: { ref: "name" }, value: "Ada" }],
      attributes: [],
    });
    expect(validations[2].cases[0].assertions).toContainEqual({
      type: "classScenario",
      className: "Explorer",
      args: ["Mira"],
      steps: [{ op: "call", method: "introduce", args: [], bind: "message" }],
      returns: [{ actual: { ref: "message" }, value: "I am Mira" }],
      attributes: [],
    });
    expect(validations[3].source.require).toContainEqual({
      kind: "operator",
      node: "AugAssign",
      operator: "Add",
    });
    expect(validations[3].cases[0].assertions).toContainEqual({
      type: "classScenario",
      className: "Counter",
      args: [],
      steps: [
        { op: "call", method: "add", args: [2], bind: "scenarioFirst" },
        { op: "call", method: "add", args: [3], bind: "scenarioSecond" },
        { op: "call", method: "total", args: [], bind: "scenarioTotal" },
      ],
      returns: [{ actual: { ref: "scenarioTotal" }, value: 5 }],
      attributes: [],
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "class",
      name: "QuestPack",
      methods: ["__init__", "add", "total"],
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "relationship",
      type: "dictionaryIteration",
      dictionary: "self.inventory",
      mode: "keys",
      targets: ["item"],
      valueLookup: "self.inventory[item]",
      printTemplate: "item={self.inventory[item]}",
    });
    expect(validations[4].cases[0].assertions).toContainEqual({
      type: "classScenario",
      className: "QuestPack",
      args: [],
      steps: [
        {
          op: "call",
          method: "add",
          args: ["water", 2],
          bind: "scenarioFirst",
        },
        {
          op: "call",
          method: "add",
          args: ["rope", 1],
          bind: "scenarioSecond",
        },
        {
          op: "call",
          method: "add",
          args: ["water", 3],
          bind: "scenarioThird",
        },
        { op: "call", method: "total", args: [], bind: "scenarioTotal" },
        {
          op: "inspectAttribute",
          attribute: "inventory",
          bind: "inventoryFromScenario",
        },
      ],
      returns: [{ actual: { ref: "scenarioTotal" }, value: 6 }],
      attributes: [
        {
          actual: { ref: "inventoryFromScenario" },
          value: { water: 5, rope: 1 },
        },
      ],
    });
    for (const validation of validations) {
      expect(normalizeValidation(validation)).toEqual(validation);
    }
  });

  test("keeps Workshop assertions and relationships closed and discriminated", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const { validations } =
      await import("../../tests/fixtures/legacy/curriculum/validations/unit-09.js");

    expect(() =>
      normalizeValidation({
        ...validations[1],
        source: {
          require: [
            { ...validations[1].source.require[1], defaults: ["A", "B", "C"] },
          ],
          forbid: [],
        },
      }),
    ).toThrow("function matcher.defaults must fit the parameter list");
    expect(() =>
      normalizeValidation({
        ...validations[4],
        source: {
          require: [
            {
              ...validations[4].source.require.at(-1),
              value: 1,
            },
          ],
          forbid: [],
        },
        cases: [
          {
            id: "visible",
            visibility: "visible",
            inputs: [],
            seedFiles: {},
            setup: [],
            assertions: [
              { type: "stdoutExact", value: "5\n6" },
              { type: "inputsConsumed", count: 0 },
            ],
          },
        ],
      }),
    ).toThrow("unknown dictionaryIteration relationship keys");
    expect(() =>
      normalizeValidation({
        ...validations[4],
        source: {
          require: [{ ...validations[4].source.require[1], printTemplate: 1 }],
          forbid: [],
        },
      }),
    ).toThrow("dictionaryIteration.printTemplate must be a non-empty string");
    const reference = validations[3].cases[1].assertions.at(-1);
    expect(() =>
      normalizeValidation({
        ...validations[3],
        cases: [
          {
            ...validations[3].cases[1],
            assertions: [{ ...reference, actual: 1 }],
          },
        ],
      }),
    ).toThrow("bindingValue.actual must be a reference");
  });

  test("stores the five required near misses and exact reference solutions with final LF", async () => {
    const { nearMisses } = await loadUnit09Modules();
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "missing_requirement",
      "missing_requirement",
      "hidden_mismatch",
      "missing_requirement",
      "visible_mismatch",
      "visible_mismatch",
      "visible_mismatch",
    ]);
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const expectedReferenceSolutionFiles = Object.keys(
      UNIT_09_REFERENCE_SOLUTIONS,
    );
    const filenames = readdirSync(directory)
      .filter((filename) => expectedReferenceSolutionFiles.includes(filename))
      .sort();
    expect(filenames).toEqual(expectedReferenceSolutionFiles);
    for (const [filename, expected] of Object.entries(
      UNIT_09_REFERENCE_SOLUTIONS,
    )) {
      const contents = readFileSync(`${directory}/${filename}`, "utf8");
      expect(contents).toBe(expected);
      expect(contents.endsWith("\n")).toBe(true);
    }
  });
});

const UNIT_10_REFERENCE_SOLUTIONS = {
  "level-46.py":
    "def parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n",
  "level-47.py":
    "def parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n\n\nclass QuestPack:\n    def __init__(self):\n        # Create an empty inventory dictionary.\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        # Add or accumulate quantity.\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        # Sum and return all quantities.\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n",
  "level-48.py":
    "def parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n\n\nclass QuestPack:\n    def __init__(self):\n        # Create an empty inventory dictionary.\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        # Add or accumulate quantity.\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        # Sum and return all quantities.\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    # Unpack each (name, quantity_text) tuple.\n    # Parse the quantity.\n    # Add only positive quantities.\n    # Return pack.\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n\n    return pack\n",
  "level-49.py":
    'import math\n\ndef parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n\n\nclass QuestPack:\n    def __init__(self):\n        # Create an empty inventory dictionary.\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        # Add or accumulate quantity.\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        # Sum and return all quantities.\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    # Unpack each (name, quantity_text) tuple.\n    # Parse the quantity.\n    # Add only positive quantities.\n    # Return pack.\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    # Write:\n    # Quest Pack\n    # one "name: quantity" line per inventory entry\n    # Total: VALUE\n    # Days: ceil(total / 3)\n    total = pack.total()\n\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {total}\\n")\n        file.write(f"Days: {math.ceil(total / 3)}\\n")\n',
  "level-50.py":
    'import math\n\ndef parse_quantity(text):\n    try:\n        quantity = int(text)\n    except ValueError:\n        return 0\n\n    if quantity < 1:\n        return 0\n\n    return quantity\n\n\nclass QuestPack:\n    def __init__(self):\n        # Create an empty inventory dictionary.\n        self.inventory = {}\n\n    def add(self, item, quantity):\n        # Add or accumulate quantity.\n        if item in self.inventory:\n            self.inventory[item] += quantity\n        else:\n            self.inventory[item] = quantity\n\n    def total(self):\n        # Sum and return all quantities.\n        total = 0\n        for item in self.inventory:\n            total += self.inventory[item]\n        return total\n\n\ndef load_entries(pack, entries):\n    # Unpack each (name, quantity_text) tuple.\n    # Parse the quantity.\n    # Add only positive quantities.\n    # Return pack.\n    for name, quantity_text in entries:\n        quantity = parse_quantity(quantity_text)\n        if quantity > 0:\n            pack.add(name, quantity)\n\n    return pack\n\n\ndef save_report(pack, filename="pack_report.txt"):\n    # Write:\n    # Quest Pack\n    # one "name: quantity" line per inventory entry\n    # Total: VALUE\n    # Days: ceil(total / 3)\n    total = pack.total()\n\n    with open(filename, "w") as file:\n        file.write("Quest Pack\\n")\n        for item, quantity in pack.inventory.items():\n            file.write(f"{item}: {quantity}\\n")\n        file.write(f"Total: {total}\\n")\n        file.write(f"Days: {math.ceil(total / 3)}\\n")\n\n\ndef main(entries, filename="pack_report.txt"):\n    # Create a QuestPack.\n    # Load entries.\n    # Save the report.\n    # Read, strip the final newline, and return the report text.\n    pack = QuestPack()\n    load_entries(pack, entries)\n    save_report(pack, filename)\n\n    with open(filename) as file:\n        return file.read().strip()\n\n\ndemo_entries = [\n    ("water", "2"),\n    ("berries", "bad"),\n    ("rope", "1"),\n    ("water", "3"),\n]\nprint(main(demo_entries))\n',
};

const loadUnit10Modules = async () => {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/units/unit-10-final-expedition.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-10.js"),
      import("../fixtures/near-misses/unit-10.js"),
    ]);
  return { levels, validations, nearMisses };
};

describe("Unit 10 - Final Expedition", () => {
  test("has the exact five learner record identities, unlocks, rewards, and copy", async () => {
    const [{ validateLevel }, { default: levels }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/units/unit-10-final-expedition.js"),
    ]);

    const levelRecords = levels.map(
      ({
        id,
        slug,
        unitId,
        kind,
        title,
        objective,
        permittedThroughLevel,
        introducedConcepts,
        reward,
        estimatedMinutes,
      }) => ({
        id,
        slug,
        unitId,
        kind,
        title,
        objective,
        permittedThroughLevel,
        introducedConcepts,
        reward,
        estimatedMinutes,
      }),
    );

    expect(levelRecords).toEqual([
      {
        id: 46,
        slug: "parse-quantities",
        unitId: 10,
        kind: "project",
        title: "Project: Parse Quantities",
        objective:
          "Build a reusable parser that accepts positive whole-number text and rejects other values.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 12,
      },
      {
        id: 47,
        slug: "build-quest-pack",
        unitId: 10,
        kind: "project",
        title: "Project: Build QuestPack",
        objective: "Add the QuestPack data model to the cumulative project.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 12,
      },
      {
        id: 48,
        slug: "load-entries",
        unitId: 10,
        kind: "project",
        title: "Project: Load Entries",
        objective:
          "Process a list of `(name, quantity_text)` tuples through the parser and model.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 12,
      },
      {
        id: 49,
        slug: "save-a-report",
        unitId: 10,
        kind: "project",
        title: "Project: Save a Report",
        objective:
          "Write a deterministic report using the model, dictionary iteration, and `math.ceil`.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 10, badgeId: null },
        estimatedMinutes: 12,
      },
      {
        id: 50,
        slug: "final-checkpoint-quest-pack-tracker",
        unitId: 10,
        kind: "final",
        title: "Final Checkpoint: Quest Pack Tracker",
        objective:
          "Orchestrate the complete project and demonstrate it with mixed valid, invalid, and duplicate entries.",
        permittedThroughLevel: 44,
        introducedConcepts: [],
        reward: { xp: 50, badgeId: "Python Trailblazer" },
        estimatedMinutes: 30,
      },
    ]);
    expect(levels.map(({ lesson }) => lesson)).toEqual([
      {
        what: "A project starts with one small boundary function. Parsing in one place keeps invalid external data away from the rest of the program.",
        why: "Reliable projects separate input cleanup from core behavior.",
        example: {
          code: 'def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return 0\n    if age < 0:\n        return 0\n    return age\nprint(parse_age("9"))',
          stdout: "9",
          explanation:
            "It demonstrates boundary parsing with a different rule and name.",
        },
      },
      {
        what: "The model owns the project's inventory and all rules for changing it. Other functions should ask the model to add or total items.",
        why: "One owner for state prevents update rules from being duplicated.",
        example: {
          code: 'class Basket:\n    def __init__(self):\n        self.food = {}\n\n    def add(self, name, amount):\n        self.food[name] = amount\n\nbasket = Basket()\nbasket.add("apple", 2)\nprint(basket.food["apple"])',
          stdout: "2",
          explanation:
            "It shows a smaller model with different data and no duplicate rule.",
        },
      },
      {
        what: "An orchestration helper connects existing pieces. It loops over entries, parses each quantity, ignores invalid rows, and delegates valid updates to the model.",
        why: "Small connectors keep parsing and storage responsibilities separate.",
        example: {
          code: 'def parse_age(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\ndef load_people(rows):\n    kept = []\n    for name, age_text in rows:\n        age = parse_age(age_text)\n        if age > 0:\n            kept.append((name, age))\n    return kept\nprint(load_people([("Ada", "9"), ("Bo", "bad")]))',
          stdout: "[('Ada', 9)]",
          explanation:
            "It demonstrates a complete connector delegating validation and collection updates with different domain names.",
        },
      },
      {
        what: "A report function reads model state without changing it, formats each item, calculates a derived value, and writes one predictable file.",
        why: "Separating output keeps the model reusable and makes reports easy to test.",
        example: {
          code: 'import math\nscores = {"Ada": 4, "Sol": 7}\nwith open("scores.txt", "w") as file:\n    file.write("Scores\\n")\n    for name, score in scores.items():\n        file.write(f"{name}: {score}\\n")\n    file.write(f"Groups: {math.ceil(11 / 5)}\\n")',
          stdout: "",
          explanation:
            "It demonstrates reporting with different data and labels.",
        },
      },
      {
        what: "A complete small project is a group of focused parts with a clear flow: parse input, update a model, create a report, and return the result.",
        why: "You now have the tools to build and test beginner Python projects independently.",
        example: {
          code: 'def save_lines(lines, filename):\n    with open(filename, "w") as file:\n        for line in lines:\n            file.write(f"{line}\\n")\n\ndef run(lines):\n    save_lines(lines, "people.txt")\n    with open("people.txt") as file:\n        return file.read().strip()\nprint(run(["Ada: 9"]))',
          stdout: "Ada: 9",
          explanation:
            "It shows a complete create-call-read-return orchestration with different data.",
        },
      },
    ]);
    levels.forEach((level) => {
      expect(level.challenge.starter.append).toEqual(
        level.id === 46 ? "" : level.challenge.starter.append,
      );
      if (level.id < 50) {
        expect(level.challenge.starter.code).not.toContain("print(main(");
      }
    });

    expect(levels[0].challenge.starter.kind).toBe("inline");
    expect(levels[1].challenge.starter.kind).toBe("carry-forward");
    expect(levels[2].challenge.starter.kind).toBe("carry-forward");
    expect(levels[3].challenge.starter.kind).toBe("carry-forward");
    expect(levels[4].challenge.starter.kind).toBe("carry-forward");
    expect(levels[0].challenge.starter.fromLevelId).toBeNull();
    expect(levels[1].challenge.starter.fromLevelId).toBe(46);
    expect(levels[2].challenge.starter.fromLevelId).toBe(47);
    expect(levels[3].challenge.starter.fromLevelId).toBe(48);
    expect(levels[4].challenge.starter.fromLevelId).toBe(49);

    for (const level of levels) {
      expect(validateLevel(level)).toEqual({ ok: true, errors: [] });
    }
  });

  test("stores exact project validations and contracts", async () => {
    const [{ normalizeValidation }, { validations }] = await Promise.all([
      import("../../tests/fixtures/legacy/curriculum/schema.js"),
      import("../../tests/fixtures/legacy/curriculum/validations/unit-10.js"),
    ]);

    expect(validations.map(({ id, policy }) => ({ id, policy }))).toEqual([
      {
        id: "level-46",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-47",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-48",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: [],
          fileAccess: false,
        },
      },
      {
        id: "level-49",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: ["math"],
          fileAccess: true,
        },
      },
      {
        id: "level-50",
        policy: {
          permittedThroughLevel: 44,
          allowedImports: ["math"],
          fileAccess: true,
        },
      },
    ]);
    expect(validations[0].cases.length).toBe(6);
    expect(validations[4].cases.length).toBe(4);
    expect(validations[0].source.require).toContainEqual({
      kind: "function",
      name: "parse_quantity",
      parameters: ["text"],
      defaults: [],
    });
    expect(validations[1].source.require).toContainEqual({
      kind: "class",
      name: "QuestPack",
      methods: ["__init__", "add", "total"],
    });
    expect(validations[2].source.require).toContainEqual({
      kind: "function",
      name: "load_entries",
      parameters: ["pack", "entries"],
      defaults: [],
    });
    expect(validations[3].source.require).toContainEqual({
      kind: "function",
      name: "save_report",
      parameters: ["pack", "filename"],
      defaults: ["pack_report.txt"],
    });
    expect(validations[4].source.require).toContainEqual({
      kind: "function",
      name: "main",
      parameters: ["entries", "filename"],
      defaults: ["pack_report.txt"],
    });
    for (const validation of validations.slice(2)) {
      expect(validation.source.require).toContainEqual({
        kind: "function",
        name: "parse_quantity",
        parameters: ["text"],
        defaults: [],
      });
      expect(validation.source.require).toContainEqual({
        kind: "class",
        name: "QuestPack",
        methods: ["__init__", "add", "total"],
      });
    }
    for (const validation of validations.slice(3)) {
      expect(validation.source.require).toContainEqual({
        kind: "function",
        name: "load_entries",
        parameters: ["pack", "entries"],
        defaults: [],
      });
    }
    expect(validations[4].source.require).toContainEqual({
      kind: "function",
      name: "save_report",
      parameters: ["pack", "filename"],
      defaults: ["pack_report.txt"],
    });
    for (const validation of validations) {
      expect(normalizeValidation(validation)).toEqual(validation);
    }
  });

  test("keeps project orchestration constraints and relationships closed and discriminated", async () => {
    const { normalizeValidation } =
      await import("../../tests/fixtures/legacy/curriculum/schema.js");
    const { validations } =
      await import("../../tests/fixtures/legacy/curriculum/validations/unit-10.js");
    const reportWrite = validations[3].source.require.find(
      ({ type, function: functionName }) =>
        type === "withOpen" && functionName === "save_report",
    );
    const finalRead = validations[4].source.require.find(
      ({ type, function: functionName }) =>
        type === "withOpenReadReturn" && functionName === "main",
    );

    expect(() =>
      normalizeValidation({
        ...validations[0],
        source: {
          require: [
            {
              ...validations[0].source.require[1],
              callback: "grade",
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow("unknown targetedTryExcept relationship keys");
    expect(() =>
      normalizeValidation({
        ...validations[3],
        source: {
          require: [
            {
              ...reportWrite,
              bodyOperation: "delete",
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow("withOpen.bodyOperation must be write, read, or iterate");
    expect(() =>
      normalizeValidation({
        ...validations[4],
        source: {
          require: [
            {
              ...finalRead,
              method: "write",
            },
          ],
          forbid: [],
        },
      }),
    ).toThrow("withOpenReadReturn.method must be read");
    expect(() =>
      normalizeValidation({
        ...validations[4],
        cases: [
          {
            ...validations[4].cases[0],
            setup: [
              {
                op: "callFunction",
                function: "main",
                args: ["bad"],
                bind: "report",
              },
            ],
          },
        ],
      }),
    ).toThrow("callFunction args must be JSON-safe");
  });

  test("stores near misses and exact reference solutions with final LF", async () => {
    const { nearMisses } = await loadUnit10Modules();
    expect(nearMisses.map(({ expectedFailure }) => expectedFailure)).toEqual([
      "hidden_mismatch",
      "missing_requirement",
      "visible_mismatch",
      "visible_mismatch",
      "visible_mismatch",
      "visible_mismatch",
      "missing_requirement",
      "visible_mismatch",
      "missing_requirement",
      "missing_requirement",
      "visible_mismatch",
    ]);
    const directory = fileURLToPath(
      new URL("../fixtures/reference-solutions/", import.meta.url),
    );
    const expectedReferenceSolutionFiles = Object.keys(
      UNIT_10_REFERENCE_SOLUTIONS,
    );
    const filenames = readdirSync(directory)
      .filter((filename) => expectedReferenceSolutionFiles.includes(filename))
      .sort();
    expect(filenames).toEqual(expectedReferenceSolutionFiles);
    for (const [filename, expected] of Object.entries(
      UNIT_10_REFERENCE_SOLUTIONS,
    )) {
      const contents = readFileSync(`${directory}/${filename}`, "utf8");
      expect(contents).toBe(expected);
      expect(contents.endsWith("\n")).toBe(true);
    }
  });
});

describe("curriculum index", () => {
  test("aggregates complete curriculum records with complete contracts", async () => {
    const { levels, validations, getLevel, getValidation, getConceptProfile } =
      await import("../../tests/fixtures/legacy/curriculum/v2/catalog.js");

    expect(levels.map(({ id }) => id)).toEqual(
      Array.from({ length: 100 }, (_, index) => index + 1),
    );
    expect(levels.map(({ unitId }) => unitId)).toEqual(
      levels.map(({ id }) => getLevel(id).unitId),
    );
    expect(validations.map(({ id }) => id)).toEqual(
      Array.from(
        { length: 100 },
        (_, index) => `level-${String(index + 1).padStart(2, "0")}`,
      ),
    );

    expect(new Set(validations.map(({ id }) => id)).size).toBe(100);
    expect(levels.reduce((sum, { reward }) => sum + reward.xp, 0)).toBe(1360);

    const badges = levels
      .map(({ reward }) => reward.badgeId)
      .filter((badge) => badge !== null);
    expect(badges.length).toBe(16);
    expect(new Set(badges).size).toBe(16);

    expect(
      levels.filter(({ reward }) => reward.badgeId).map(({ id }) => id),
    ).toEqual([6, 12, 18, 24, 30, 36, 42, 48, 54, 61, 67, 72, 78, 84, 89, 100]);

    const validationById = new Map(
      validations.map((validation) => [validation.id, validation]),
    );

    for (const level of levels) {
      const levelValidation = getValidation(level.challenge.validationId);
      expect(levelValidation).toBe(
        validationById.get(level.challenge.validationId),
      );
      expect(levelValidation.id).toBe(level.challenge.validationId);
      expect(levelValidation.cases.length).toBeGreaterThanOrEqual(1);
      expect(levelValidation.cases.length).toBeLessThanOrEqual(6);
      expect(
        levelValidation.cases.filter(
          ({ visibility }) => visibility === "visible",
        ),
      ).toHaveLength(1);
      expect(level.challenge.hints).toHaveLength(3);
      expect(getLevel(level.id)).toBe(level);
      expect(getConceptProfile(level.id).levelId).toBe(level.id);
    }

    expect(() => getLevel(0)).toThrow();
    expect(() => getLevel(101)).toThrow();
    expect(() => getLevel(2.5)).toThrow();
    expect(() => getValidation("missing")).toThrow();
  });
});
