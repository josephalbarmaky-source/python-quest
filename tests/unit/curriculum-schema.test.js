import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import * as curriculumSchema from "../../src/curriculum/schema.js";
import { concepts } from "../../src/curriculum/concepts.js";
import unit01 from "../../src/curriculum/units/unit-01-base-camp.js";
import { validations as unit01Validations } from "../../src/curriculum/validations/unit-01.js";
import { nearMisses as unit01NearMisses } from "../fixtures/near-misses/unit-01.js";

const {
  MINUTES_BY_KIND,
  normalizeLevel,
  validateLevel,
  validateCurriculum,
} = curriculumSchema;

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
  1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 16, 17, 18, 21, 22, 23, 24,
  26, 27, 28, 29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44,
];

function expectedPermittedThroughLevel(id) {
  return CONCEPT_UNLOCK_LEVELS.filter((unlockLevel) => unlockLevel <= id).at(-1);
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
        explanation: "The example uses the new idea with different data from your mission.",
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
      normalizeLevel(makeLevel({
        lesson: {
          ...makeLevel().lesson,
          what: fiftyFiveWords,
          why: thirtyWords,
        },
      })),
    ).not.toThrow();
    expect(() =>
      normalizeLevel(makeLevel({
        lesson: { ...makeLevel().lesson, what: fiftySixWords },
      })),
    ).toThrow("what must be at most 55 words");
    expect(() =>
      normalizeLevel(makeLevel({
        lesson: { ...makeLevel().lesson, why: thirtyOneWords },
      })),
    ).toThrow("why must be at most 30 words");
  });

  test("enforces exact level cadence, mapping, rewards, concepts, and minutes", () => {
    expect(() => normalizeLevel(makeLevel({ id: 2, permittedThroughLevel: 3 })))
      .toThrow("level 2 permittedThroughLevel must be 2");
    expect(() => normalizeLevel(makeLevel({ id: 6, unitId: 1 })))
      .toThrow("unitId must match level id");
    expect(() => normalizeLevel(makeLevel({ id: 5, kind: "lesson" })))
      .toThrow("level 5 kind must be checkpoint");
    expect(() => normalizeLevel(makeLevel({ id: 50, kind: "checkpoint" })))
      .toThrow("level 50 kind must be final");
    expect(() => normalizeLevel(makeLevel({ id: 46, kind: "lesson" })))
      .toThrow("level 46 kind must be project");
    expect(() => normalizeLevel(makeLevel({ id: 2, reward: { xp: 30, badgeId: null } })))
      .toThrow("level 2 reward.xp must be 10");
    expect(() => normalizeLevel(makeLevel({ id: 5, reward: { xp: 30, badgeId: null } })))
      .toThrow("level 5 reward.badgeId must be Signal Starter");
    expect(() => normalizeLevel(makeLevel({ introducedConcepts: ["C_UNKNOWN"] })))
      .toThrow("unknown introduced concept C_UNKNOWN");
    expect(() =>
      normalizeLevel(makeLevel({ introducedConcepts: ["C_PRINT", "C_PRINT"] })),
    ).toThrow("duplicate introduced concept C_PRINT");
    expect(() =>
      normalizeLevel(makeLevel({ id: 2, introducedConcepts: ["C_INTEGER_LITERAL"] })),
    ).toThrow("introducedConcepts must exactly match concepts unlocking at level 2");
    expect(() =>
      normalizeLevel(makeLevel({ id: 5, introducedConcepts: ["C_F_STRING"] })),
    ).toThrow("introducedConcepts must exactly match concepts unlocking at level 5");
    expect(() => normalizeLevel(makeLevel({ estimatedMinutes: 7 })))
      .toThrow("estimatedMinutes must use kind default value");
  });

  test("derives exact permitted boundaries from concept unlock rows", () => {
    expect(normalizeLevel(makeLevel({ id: 4 })).permittedThroughLevel).toBe(4);
    expect(normalizeLevel(makeLevel({ id: 5 })).permittedThroughLevel).toBe(4);
    expect(normalizeLevel(makeLevel({ id: 10 })).permittedThroughLevel).toBe(9);
    expect(normalizeLevel(makeLevel({ id: 14 })).permittedThroughLevel).toBe(13);
    expect(normalizeLevel(makeLevel({ id: 25 })).permittedThroughLevel).toBe(24);
    expect(normalizeLevel(makeLevel({ id: 40 })).permittedThroughLevel).toBe(39);
    expect(normalizeLevel(makeLevel({ id: 45 })).permittedThroughLevel).toBe(44);
    expect(normalizeLevel(makeLevel({ id: 50 })).permittedThroughLevel).toBe(44);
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
              { type: "bindingValue", actual: { ref: "payload.score" }, value: 6 },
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
    ["policy field", { policy: { permittedThroughLevel: 1, allowedImports: [], fileAccess: false, callback: "no" } }, "unknown validation.policy keys"],
    ["source field", { source: { require: [], forbid: [], mode: "open" } }, "unknown validation.source keys"],
    ["matcher kind", { source: { require: [{ kind: "statement", node: "Assign" }], forbid: [] } }, "unknown matcher kind statement"],
    ["matcher field", { source: { require: [{ kind: "node", node: "Expr", arbitrary: true }], forbid: [] } }, "unknown node matcher keys"],
    ["relationship type", { source: { require: [{ kind: "relationship", type: "runArbitraryCode" }], forbid: [] } }, "unknown relationship type runArbitraryCode"],
    ["case field", { cases: [{ ...makeValidation().cases[0], arbitrary: true }] }, "unknown validation case keys"],
    ["setup operation", { cases: [{ ...makeValidation().cases[0], setup: [{ op: "runCode", code: "pass" }] }] }, "unknown setup operation runCode"],
    ["setup field", { cases: [{ ...makeValidation().cases[0], setup: [{ op: "bindValue", value: 1, bind: "value", arbitrary: true }] }] }, "unknown bindValue setup keys"],
    ["assertion type", { cases: [{ ...makeValidation().cases[0], assertions: [{ type: "callback", function: "grade" }] }] }, "unknown assertion type callback"],
    ["assertion field", { cases: [{ ...makeValidation().cases[0], assertions: [{ type: "stdoutExact", value: "ok", arbitrary: true }] }] }, "unknown stdoutExact assertion keys"],
  ])("rejects unknown %s", (_label, overrides, message) => {
    expect(() => curriculumSchema.normalizeValidation(makeValidation("level-01", overrides)))
      .toThrow(message);
  });

  test("rejects callbacks, non-JSON values, and non-reference snapshots", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [{ op: "bindValue", value: () => 6, bind: "value" }],
        }],
      })),
    ).toThrow("validation must be JSON-safe");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [{ op: "bindValue", value: { missing: undefined }, bind: "value" }],
        }],
      })),
    ).toThrow("validation must be JSON-safe");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [{ op: "snapshot", target: { value: "not-a-reference" }, bind: "before" }],
        }],
      })),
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
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup,
        }],
      })),
    ).toThrow(message);
  });

  test("rejects invalid case counts, visibility, duplicate case ids, and duplicate bindings", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", { cases: [] })),
    ).toThrow("validation requires 1-6 cases");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: Array.from({ length: 7 }, (_, index) => ({
          ...makeValidation().cases[0],
          id: `case-${index}`,
          visibility: index === 0 ? "visible" : "hidden",
        })),
      })),
    ).toThrow("validation requires 1-6 cases");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{ ...makeValidation().cases[0], visibility: "hidden" }],
      })),
    ).toThrow("validation requires exactly one visible case");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [
          makeValidation().cases[0],
          { ...makeValidation().cases[0], visibility: "hidden" },
        ],
      })),
    ).toThrow("duplicate validation case id visible");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [
            { op: "bindValue", value: 1, bind: "same" },
            { op: "bindValue", value: 2, bind: "same" },
          ],
        }],
      })),
    ).toThrow("duplicate setup binding same");
  });

  test("validates references structurally and against prior bindings", () => {
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [{ op: "snapshot", target: { ref: "missing.value" }, bind: "before" }],
        }],
      })),
    ).toThrow("references unknown binding missing");
    expect(() =>
      curriculumSchema.normalizeValidation(makeValidation("level-01", {
        cases: [{
          ...makeValidation().cases[0],
          setup: [
            { op: "bindValue", value: 1, bind: "value" },
            {
              op: "snapshot",
              target: { ref: "value", extra: true },
              bind: "before",
            },
          ],
        }],
      })),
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
      returns: [
        { actual: { ref: "advanceResult" }, value: 6 },
      ],
      attributes: [
        { actual: { ref: "levelValue" }, value: 6 },
      ],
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
    expect(Object.isFrozen(validation.cases[0].assertions[0].returns[0])).toBe(true);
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
        steps: [{
          op: "call",
          method: "advance",
          args: [],
          bind: "result",
          code: "pass",
        }],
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
        steps: [{
          op: "call",
          method: "advance",
          args: [],
          bind: "seed",
        }],
        returns: [],
        attributes: [],
      }),
      "duplicate classScenario binding seed",
    ],
    [
      "unknown return field",
      makeClassScenario({
        returns: [{
          actual: { ref: "advanceResult" },
          value: 6,
          callback: "grade",
        }],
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
        returns: [{
          actual: { ref: "advanceResult" },
          expected: { ref: "missing" },
        }],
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
    objective: "Call `print()` with a string literal and recognize stdout as the program's visible result.",
    permittedThroughLevel: 1,
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    lesson: {
      what: "`print()` sends a value to the console. Text written between matching quotes is a string.",
      why: "Visible output lets you check what a program is doing.",
      example: {
        code: 'print("Trail ready")',
        stdout: "Trail ready",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print exactly `Hello, Python!` on one line.",
      constraints: [
        "Require one `print` call with one string argument.",
        "Visible stdout is exactly `Hello, Python!`.",
        "Reject extra executable statements.",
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
        "Use the `print()` shape from the example.",
        "Put the requested text between matching quotes.",
        "The key line begins `print(\"Hello`.",
      ],
      feedback: {
        "Missing quotes": "Text needs matching quotes.",
        "Wrong case or punctuation": "The console text must match the mission exactly.",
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
    objective: "Build and print a numeric expression using addition, multiplication, and Python's order of operations.",
    permittedThroughLevel: 2,
    introducedConcepts: ["C_INTEGER_LITERAL", "C_ARITHMETIC"],
    lesson: {
      what: "An expression combines values and operators to make a new value. Python multiplies before it adds unless parentheses change the order.",
      why: "Programs become useful when they calculate instead of only repeating text.",
      example: {
        code: "print(4 + 3 * 2)",
        stdout: "10",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Use multiplication and addition in the argument to `print()` to produce `17`.",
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
        "Direct `print(17)`": "Use both multiplication and addition so Python does the calculation.",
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
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Store `north` in the variable `direction`, then print the variable.",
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
        "Printing `\"north\"` directly": "Print the stored variable so the name is actually used.",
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
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print exactly `Mira is the navigator` using one f-string and both variables.",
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
        "The message shape is `f\"{name} is the {role}\"`.",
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
    objective: "Combine printing, arithmetic, variables, and f-strings in a two-line hero card.",
    permittedThroughLevel: 4,
    introducedConcepts: [],
    lesson: {
      what: "A small program can calculate values, store them under clear names, and format them into useful output.",
      why: "This is the complete pattern behind many simple reports.",
      example: {
        code: 'pilot = "Ada"\nscore = 4 + 5\nprint(f"{pilot}: {score}")',
        stdout: "Ada: 9",
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Set `hero` to `Nova`, calculate level 6 with a multiplication expression, set `place` to `Base Camp`, then print `Hero: Nova` and `Level 6 at Base Camp` on separate lines.",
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
        "Literal level 6": "The checkpoint asks Python to calculate the level with multiplication.",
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
        { kind: "operator", node: "BinOp", operator: "Mult", withinCall: "print" },
        { kind: "operator", node: "BinOp", operator: "Add", withinCall: "print" },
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
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(validation);
    }
  });

  test("Unit 1 includes the exact near-miss inventory with three checkpoint misses", () => {
    expect(unit01NearMisses).toEqual([
      {
        levelId: 1,
        code: "print(17)",
        expectedFailure: "requires-string-literal",
        visible: "17",
      },
      {
        levelId: 2,
        code: "print(17)",
        expectedFailure: "missing-operators",
        visible: "17",
      },
      {
        levelId: 2,
        code: "print(17 + 0 * 1)",
        expectedFailure: "dead-operator-shortcut",
        visible: "17",
      },
      {
        levelId: 3,
        code: 'print("north")\ndirection = "north"',
        expectedFailure: "prints-literal",
        visible: "north",
      },
      {
        levelId: 3,
        code: 'direction = "north"\nprint(direction * 0 + "north")',
        expectedFailure: "dead-variable-use",
        visible: "north",
      },
      {
        levelId: 4,
        code: 'name = "Mira"\nrole = "navigator"\nprint(name + " is the " + role)',
        expectedFailure: "uses-string-concatenation",
        visible: "Mira is the navigator",
      },
      {
        levelId: 4,
        code: 'name = "Mira"\nrole = "navigator"\nprint(f"Mira is the navigator{name * 0}{role * 0}")',
        expectedFailure: "hard-coded-f-string-template",
        visible: "Mira is the navigator",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {place} at {level}")',
        expectedFailure: "wrong-output-order",
        visible: "Hero: Nova\nLevel Base Camp at 6",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 6\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
        expectedFailure: "literal-level",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: {hero} Level {level} at {place}")',
        expectedFailure: "one-combined-line",
        visible: "Hero: Nova Level 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 6 * 1\nplace = "Base Camp"\nprint(f"Hero: {hero}")\nprint(f"Level {level} at {place}")',
        expectedFailure: "dead-level-computation",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
      {
        levelId: 5,
        code: 'hero = "Nova"\nlevel = 2 * 3\nplace = "Base Camp"\nprint(f"Hero: Nova{hero * 0}")\nprint(f"Level 6 at Base Camp{\'\' * level}{place * 0}")',
        expectedFailure: "hard-coded-hero-card-template",
        visible: "Hero: Nova\nLevel 6 at Base Camp",
      },
    ]);
    expect(unit01NearMisses.filter(({ levelId }) => levelId === 5)).toHaveLength(5);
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
      what: "`input()` pauses for one answer and returns that answer as text. In Python Quest, the mission supplies test answers automatically.",
      why: "Input lets the same program respond to different people.",
      example: {
        code: 'city = input()\nprint(f"Next stop: {city}")',
        stdout: "Next stop: Lyon",
        explanation: "The example uses the new idea with different data from your mission.",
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
        "printing-the-word-name": "Put the variable in braces inside an f-string.",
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
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Read width and height, convert both with `int()`, and print the rectangular area.",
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
        "concatenated-text-such-as-43": "Convert both answers before using `*`.",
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
        explanation: "The example uses the new idea with different data from your mission.",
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
        "quoted-booleans": "Print the comparisons themselves, not text that says True or False.",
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
        explanation: "The example uses the new idea with different data from your mission.",
      },
    },
    challenge: {
      brief: "Print `hot`, `mild`, or `cold` using one `if`/`elif`/`else` chain.",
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
    objective: "Combine input, integer conversion, comparisons, branching, variables, and f-string output.",
    permittedThroughLevel: 9,
    introducedConcepts: [],
    lesson: {
      what: "Interactive programs read values, convert them when needed, choose a branch, and format the result.",
      why: "This pattern powers forms, menus, and simple games.",
      example: {
        code: 'name = "Ada"\nage = 16\nif age < 16:\n    label = "junior"\nelse:\n    label = "senior"\nprint(f"{name}: {label}")',
        stdout: "Ada: senior",
        explanation: "This example shows the same read-decide-format flow with different labels and fixed data.",
      },
    },
    challenge: {
      brief: "Assign the correct rank with `if`/`elif`/`else`, then print `NAME: RANK`.",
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
        "age-13-labeled-apprentice": "Check the exact boundary: apprentice means under 13.",
        "printing-in-every-branch-plus-final-print": "Assign `rank` in the branches and print once.",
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
      require: [
        { kind: "relationship", type: "ifElifElseChain" },
      ],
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
    expectedFailure: "hard-coded-name",
    probe: {
      inputs: ["Ada"],
      expectedStdout: "Welcome, Ada!",
      actualStdout: "Welcome, Mira!",
    },
  },
  {
    levelId: 7,
    code: "width_text = input()\nheight_text = input()\nprint(width_text + height_text)",
    expectedFailure: "missing-int-conversion",
    probe: {
      inputs: ["4", "3"],
      expectedStdout: "12",
      actualStdout: "43",
    },
  },
  {
    levelId: 8,
    code: 'number = int(input())\nprint("True")\nprint("False")',
    expectedFailure: "quoted-booleans",
    probe: {
      inputs: ["10"],
      expectedStdout: "False\nTrue",
      actualStdout: "True\nFalse",
    },
  },
  {
    levelId: 9,
    code: 'temperature = int(input())\nlabel = ""\nif temperature > 25:\n    label = "hot"\nif temperature <= 25:\n    if temperature >= 15:\n        label = "mild"\n    else:\n        label = "cold"\nprint(label)',
    expectedFailure: "separate-if-blocks",
    probe: {
      inputs: ["30"],
      expectedStdout: "hot",
      actualStdout: "hot",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "scout"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    expectedFailure: "wrong-under-13-branch",
    probe: {
      inputs: ["Mia", "9"],
      expectedStdout: "Mia: apprentice",
      actualStdout: "Mia: scout",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age <= 13:\n    rank = "apprentice"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    expectedFailure: "age-13-apprentice",
    probe: {
      inputs: ["Mia", "13"],
      expectedStdout: "Mia: scout",
      actualStdout: "Mia: apprentice",
    },
  },
  {
    levelId: 10,
    code: 'name = input()\nage = int(input())\nrank = ""\nif age < 13:\n    rank = "apprentice"\nelif age <= 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\nprint(f"{name}: {rank}")',
    expectedFailure: "age-18-scout",
    probe: {
      inputs: ["Sol", "18"],
      expectedStdout: "Sol: explorer",
      actualStdout: "Sol: scout",
    },
  },
];

const UNIT_02_REFERENCE_SOLUTIONS = {
  "level-06.py": 'name = input()\nprint(f"Welcome, {name}!")\n',
  "level-07.py": "width_text = input()\nheight_text = input()\nwidth = int(width_text)\nheight = int(height_text)\nprint(width * height)\n",
  "level-08.py": "number = int(input())\nprint(number > 10)\nprint(number == 10)\n",
  "level-09.py": 'temperature = int(input())\n\nif temperature > 25:\n    print("hot")\nelif temperature >= 15:\n    print("mild")\nelse:\n    print("cold")\n',
  "level-10.py": 'name = input()\nage = int(input())\nrank = ""\n\nif age < 13:\n    rank = "apprentice"\nelif age < 18:\n    rank = "scout"\nelse:\n    rank = "explorer"\n\nprint(f"{name}: {rank}")\n',
};

async function loadUnit02Modules() {
  const [{ default: levels }, { validations }, { nearMisses }] =
    await Promise.all([
      import("../../src/curriculum/units/unit-02-forked-path.js"),
      import("../../src/curriculum/validations/unit-02.js"),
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
      expect(curriculumSchema.normalizeValidation(validation)).toEqual(validation);
    }
    expect(
      validations.flatMap(({ source }) =>
        source.require.filter(({ kind }) => kind === "relationship"),
      ).filter(({ type }) => type === "ifElifElseChain"),
    ).toEqual([
      { kind: "relationship", type: "ifElifElseChain" },
      { kind: "relationship", type: "ifElifElseChain" },
    ]);
    expect(
      validations.flatMap(({ source }) =>
        source.require.filter(({ kind }) => kind === "node"),
      ).some(({ node }) => node === "elif"),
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
