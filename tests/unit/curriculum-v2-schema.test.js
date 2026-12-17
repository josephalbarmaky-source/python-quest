import { describe, expect, test } from "vitest";
import {
  normalizeLevelV2,
  normalizeValidationV2,
  validateCurriculumV2,
} from "../../tests/fixtures/legacy/curriculum/v2/schema.js";
import { normalizeValidation as normalizeLiveValidation } from "../../tests/fixtures/legacy/curriculum/schema.js";
import {
  getLevelKind,
  getLevelReward,
  getUnitForLevel,
} from "../../tests/fixtures/legacy/curriculum/v2/legacy-structure.js";
import { validations as unit01Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-01.js";
import { validations as unit02Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-02.js";
import { validations as unit03Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-03.js";
import { validations as unit04Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-04.js";
import { validations as unit05Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-05.js";
import { validations as unit06Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-06.js";
import { validations as unit07Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-07.js";
import { validations as unit08Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-08.js";
import { validations as unit09Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-09.js";
import { validations as unit10Validations } from "../../tests/fixtures/legacy/curriculum/validations/unit-10.js";

const liveValidations = [
  ...unit01Validations,
  ...unit02Validations,
  ...unit03Validations,
  ...unit04Validations,
  ...unit05Validations,
  ...unit06Validations,
  ...unit07Validations,
  ...unit08Validations,
  ...unit09Validations,
  ...unit10Validations,
];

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
        assertions: [{ type: "stdoutExact", value: "" }],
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

const SUPPORTED_PAYLOADS = {
  matcher: [
    "assignment",
    "call",
    "class",
    "function",
    "import",
    "node",
    "operator",
  ],
  relationship: [
    "assignmentListLiteral",
    "assignmentValueComputation",
    "callArgumentComputation",
    "callArgumentIsName",
    "callBeforeCall",
    "callUsesListLength",
    "callsHaveArgumentNode",
    "callsMatchJoinedStrTemplates",
    "callsUseListSubscripts",
    "dictionaryIteration",
    "executableStatementCount",
    "forIteratesList",
    "forIteratesRange",
    "functionLoopNesting",
    "functionParameterDataflow",
    "functionReturn",
    "guardedReturnBeforeWithOpen",
    "ifElifElseChain",
    "indexedTupleReturn",
    "listAppendFromName",
    "literalCollectionAssignment",
    "loopAccumulator",
    "orderedQualifiedCalls",
    "qualifiedCallDestination",
    "scopedNode",
    "targetedTryExcept",
    "unpackFeedsOperator",
    "whileUpdatesName",
    "withOpen",
    "withOpenLineAccumulator",
    "withOpenReadReturn",
  ],
  setup: [
    "bindValue",
    "callFunction",
    "callMethod",
    "construct",
    "instrumentFunctions",
    "snapshot",
  ],
  assertion: [
    "bindingValue",
    "callOrder",
    "callReturn",
    "callStdout",
    "classScenario",
    "fileAbsent",
    "fileCountAtMost",
    "fileExact",
    "inputsConsumed",
    "namespaceValue",
    "notMutated",
    "referenceEqual",
    "sameIdentity",
    "stderrExact",
    "stdoutExact",
    "symbolExists",
  ],
};

function collectSupportedPayloads() {
  const payloads = {
    matcher: new Map(),
    relationship: new Map(),
    setup: new Map(),
    assertion: new Map(),
  };

  liveValidations.forEach((validation) => {
    for (const sourceField of ["require", "forbid"]) {
      validation.source[sourceField].forEach((matcher, index) => {
        const category =
          matcher.kind === "relationship" ? "relationship" : "matcher";
        const discriminator =
          category === "relationship" ? matcher.type : matcher.kind;
        if (!payloads[category].has(discriminator)) {
          payloads[category].set(discriminator, {
            validation,
            path: ["source", sourceField, index],
          });
        }
      });
    }

    validation.cases.forEach((testCase, caseIndex) => {
      testCase.setup.forEach((operation, operationIndex) => {
        if (!payloads.setup.has(operation.op)) {
          payloads.setup.set(operation.op, {
            validation,
            path: ["cases", caseIndex, "setup", operationIndex],
          });
        }
      });
      testCase.assertions.forEach((assertion, assertionIndex) => {
        if (!payloads.assertion.has(assertion.type)) {
          payloads.assertion.set(assertion.type, {
            validation,
            path: ["cases", caseIndex, "assertions", assertionIndex],
          });
        }
      });
    });
  });

  const extraAssertions = [
    { type: "stderrExact", value: "" },
    { type: "symbolExists", symbol: "helper", symbolType: "function" },
    {
      type: "referenceEqual",
      actualPath: "result",
      reference: "math.sqrt",
      args: [4],
    },
  ];
  extraAssertions.forEach((assertion) => {
    const validation = makeValidation(1, {
      cases: [
        {
          ...makeValidation().cases[0],
          assertions: [assertion],
        },
      ],
    });
    payloads.assertion.set(assertion.type, {
      validation,
      path: ["cases", 0, "assertions", 0],
    });
  });

  return payloads;
}

function getAtPath(value, path) {
  return path.reduce((current, segment) => current[segment], value);
}

function mutatePayload({ validation, path }, key, mutation) {
  const mutated = structuredClone(validation);
  const payload = getAtPath(mutated, path);
  if (mutation === "remove") {
    delete payload[key];
  } else {
    payload[key] = wrongTypeFor(payload[key]);
  }
  return mutated;
}

function wrongTypeFor(value) {
  if (Array.isArray(value)) {
    return {};
  }
  if (value !== null && typeof value === "object") {
    return [];
  }
  if (typeof value === "string") {
    return 17;
  }
  if (typeof value === "number") {
    return "not-a-number";
  }
  if (typeof value === "boolean") {
    return "not-a-boolean";
  }
  return Symbol("not-json-safe");
}

function rejectsLive(validation) {
  try {
    normalizeLiveValidation(validation);
    return false;
  } catch {
    return true;
  }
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

  test("accepts optional source teaching points for every level kind", () => {
    expect(() =>
      normalizeLevelV2(
        makeLevel(1, {
          lesson: { ...makeLevel(1).lesson, symbols: [] },
        }),
      ),
    ).not.toThrow();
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

    for (const id of [6, 85, 89]) {
      expect(() =>
        normalizeLevelV2(
          makeLevel(id, {
            lesson: {
              ...makeLevel(id).lesson,
              symbols: [{ code: "extra", meaning: "Must not be introduced." }],
            },
          }),
        ),
      ).not.toThrow();
    }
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

  test("requires at least one behavioral assertion in every validation case", () => {
    const noOpCase = {
      ...makeValidation().cases[0],
      assertions: [],
    };

    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          source: { require: [], forbid: [] },
          cases: [noOpCase],
        }),
      ),
    ).toThrow("validation case.assertions must not be empty");

    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          cases: [
            makeValidation().cases[0],
            {
              ...noOpCase,
              id: "hidden",
              visibility: "hidden",
            },
          ],
        }),
      ),
    ).toThrow("validation case.assertions must not be empty");

    expect(() =>
      normalizeValidationV2(
        makeValidation(1, {
          source: { require: [], forbid: [] },
        }),
      ),
    ).not.toThrow();
  });

  test("matches live required-field and payload-type rejection for every supported discriminator", () => {
    const payloads = collectSupportedPayloads();

    for (const [category, expectedDiscriminators] of Object.entries(
      SUPPORTED_PAYLOADS,
    )) {
      expect([...payloads[category].keys()].sort()).toEqual(
        [...expectedDiscriminators].sort(),
      );

      for (const [discriminator, sample] of payloads[category]) {
        expect(
          () => normalizeLiveValidation(sample.validation),
          `${category} ${discriminator} live fixture`,
        ).not.toThrow();
        expect(
          () => normalizeValidationV2(sample.validation),
          `${category} ${discriminator} v2 fixture`,
        ).not.toThrow();

        const payload = getAtPath(sample.validation, sample.path);
        let requiredFieldsChecked = 0;
        let wrongTypesChecked = 0;

        for (const key of Object.keys(payload)) {
          const missingField = mutatePayload(sample, key, "remove");
          if (rejectsLive(missingField)) {
            requiredFieldsChecked += 1;
            expect(
              () => normalizeValidationV2(missingField),
              `${category} ${discriminator} must require ${key}`,
            ).toThrow();
          }

          const wrongType = mutatePayload(sample, key, "wrong-type");
          if (rejectsLive(wrongType)) {
            wrongTypesChecked += 1;
            expect(
              () => normalizeValidationV2(wrongType),
              `${category} ${discriminator} must type-check ${key}`,
            ).toThrow();
          }
        }

        expect(
          requiredFieldsChecked,
          `${category} ${discriminator} needs a required-field probe`,
        ).toBeGreaterThan(0);
        expect(
          wrongTypesChecked,
          `${category} ${discriminator} needs a wrong-type probe`,
        ).toBeGreaterThan(0);
      }
    }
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

  test("requires the complete 100-level catalog by default", () => {
    const result = validateCurriculumV2([makeLevel()], [makeValidation()]);

    expect(result.ok).toBe(false);
    expect(result.errors).toContain("missing level 2");
    expect(result.errors).toContain("missing level 100");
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

  test("does not invoke level entry accessors and labels rejected levels by index", () => {
    let arrayGetterInvoked = false;
    const accessorLevels = [];
    Object.defineProperty(accessorLevels, "0", {
      enumerable: true,
      get() {
        arrayGetterInvoked = true;
        return makeLevel();
      },
    });
    accessorLevels.length = 1;

    const accessorResult = validateCurriculumV2(accessorLevels, [], {
      requireAllLevels: false,
    });
    expect(arrayGetterInvoked).toBe(false);
    expect(accessorResult.errors).toContain(
      "level index 0: entry must be an enumerable data property",
    );

    let idGetterInvoked = false;
    const unsafeLevel = makeLevel();
    Object.defineProperty(unsafeLevel, "id", {
      enumerable: true,
      get() {
        idGetterInvoked = true;
        return 1;
      },
    });

    const nestedResult = validateCurriculumV2([unsafeLevel], [], {
      requireAllLevels: false,
    });
    expect(idGetterInvoked).toBe(false);
    expect(nestedResult.errors).toContain(
      "level index 0: level must be JSON-safe",
    );
  });

  test("does not invoke validation array or map accessors", () => {
    let arrayGetterInvoked = false;
    const accessorValidations = [];
    Object.defineProperty(accessorValidations, "0", {
      enumerable: true,
      get() {
        arrayGetterInvoked = true;
        return makeValidation();
      },
    });
    accessorValidations.length = 1;

    const arrayResult = validateCurriculumV2([], accessorValidations, {
      requireAllLevels: false,
    });
    expect(arrayGetterInvoked).toBe(false);
    expect(arrayResult.errors).toContain(
      "validation index 0: entry must be an enumerable data property",
    );

    let mapGetterInvoked = false;
    const accessorMap = {};
    Object.defineProperty(accessorMap, "level-1", {
      enumerable: true,
      get() {
        mapGetterInvoked = true;
        return makeValidation();
      },
    });

    const mapResult = validateCurriculumV2([], accessorMap, {
      requireAllLevels: false,
    });
    expect(mapGetterInvoked).toBe(false);
    expect(mapResult.errors).toContain(
      "validation level-1: entry must be an enumerable data property",
    );
  });

  test("requires one unique referenced validation per level", () => {
    const levelTwoSharingValidation = makeLevel(2, {
      challenge: {
        ...makeLevel(2).challenge,
        validationId: "level-1",
      },
    });
    const shared = validateCurriculumV2(
      [makeLevel(1), levelTwoSharingValidation],
      [makeValidation(1)],
      { requireAllLevels: false },
    );
    expect(shared.errors).toContain(
      "validation level-1 is referenced by multiple levels: 1, 2",
    );

    const orphan = validateCurriculumV2(
      [makeLevel(1)],
      [makeValidation(1), makeValidation(2)],
      { requireAllLevels: false },
    );
    expect(orphan.errors).toContain("unreferenced validation level-2");

    const unique = validateCurriculumV2(
      [makeLevel(1), makeLevel(2)],
      [makeValidation(1), makeValidation(2)],
      { requireAllLevels: false },
    );
    expect(unique).toEqual({ ok: true, errors: [] });
  });

  test("allows orphan validations only for an explicitly justified isolated check", () => {
    const isolated = validateCurriculumV2(
      [makeLevel(1)],
      [makeValidation(1), makeValidation(2)],
      {
        requireAllLevels: false,
        allowOrphanValidations: "isolated validation contract probe",
      },
    );
    expect(isolated).toEqual({ ok: true, errors: [] });

    const unjustified = validateCurriculumV2(
      [makeLevel(1)],
      [makeValidation(1), makeValidation(2)],
      {
        requireAllLevels: false,
        allowOrphanValidations: true,
      },
    );
    expect(unjustified.errors).toContain(
      "allowOrphanValidations must be a non-empty justification",
    );
    expect(unjustified.errors).toContain("unreferenced validation level-2");

    const fullCatalogMode = validateCurriculumV2(
      [makeLevel(1)],
      [makeValidation(1), makeValidation(2)],
      {
        allowOrphanValidations: "must not weaken a full catalog check",
      },
    );
    expect(fullCatalogMode.errors).toContain(
      "allowOrphanValidations requires requireAllLevels: false",
    );
    expect(fullCatalogMode.errors).toContain("unreferenced validation level-2");
  });
});
