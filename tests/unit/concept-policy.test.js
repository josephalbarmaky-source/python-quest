import { describe, expect, test } from "vitest";
import * as conceptPolicy from "../../tests/fixtures/legacy/curriculum/concepts.js";

const {
  concepts,
  conceptMilestones,
  profileFor,
  resetConceptProfilesForTests,
} = conceptPolicy;

const UNLOCK_LEVELS = [
  1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 16, 17, 18, 21, 22, 23, 24, 26, 27, 28,
  29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44,
];

const CONCEPT_IDS = [
  ["C_PRINT", 1],
  ["C_STRING_LITERAL", 1],
  ["C_INTEGER_LITERAL", 2],
  ["C_ARITHMETIC", 2],
  ["C_NAME", 3],
  ["C_ASSIGNMENT", 3],
  ["C_F_STRING", 4],
  ["C_INPUT", 6],
  ["C_INT_CONVERSION", 7],
  ["C_COMPARISON", 8],
  ["C_CONDITIONAL", 9],
  ["C_WHILE_LOOP", 11],
  ["C_NAME_AUG_ASSIGN", 11],
  ["C_FOR_LOOP", 12],
  ["C_RANGE_ONE_ARGUMENT", 12],
  ["C_RANGE_MULTI_ARGUMENT", 13],
  ["C_LIST_LITERAL", 16],
  ["C_LEN", 16],
  ["C_LIST_INDEX", 17],
  ["C_LIST_APPEND", 18],
  ["C_DICT_LITERAL", 21],
  ["C_DICT_LOOKUP", 21],
  ["C_DICT_UPDATE", 22],
  ["C_DICT_ITERATION", 22],
  ["C_TUPLE", 23],
  ["C_DICT_ITEMS", 23],
  ["C_SET_LITERAL", 24],
  ["C_MEMBERSHIP", 24],
  ["C_FUNCTION", 26],
  ["C_NO_ARGUMENT_CALL", 26],
  ["C_PASS", 26],
  ["C_FUNCTION_PARAMETERS", 27],
  ["C_POSITIONAL_ARGUMENTS", 27],
  ["C_RETURN", 28],
  ["C_DEFAULT_PARAMETERS", 29],
  ["C_TRY_EXCEPT", 31],
  ["C_ZERO_DIVISION_ERROR", 31],
  ["C_VALUE_ERROR", 32],
  ["C_WITH_OPEN_WRITE", 33],
  ["C_FILE_READ", 34],
  ["C_STRIP", 34],
  ["C_MATH_SQRT", 36],
  ["C_MATH_CEIL", 37],
  ["C_RANDOM", 38],
  ["C_STATISTICS_MEAN", 39],
  ["C_CLASS", 41],
  ["C_INIT", 42],
  ["C_SELF", 42],
  ["C_PUBLIC_ATTRIBUTE", 42],
  ["C_INSTANCE_METHOD", 43],
  ["C_ATTRIBUTE_AUG_ASSIGN", 44],
];

const ARRAY_FIELDS = [
  "calls",
  "operators",
  "assignments",
  "statements",
  "methods",
  "literals",
  "exceptions",
  "names",
];

function milestone(unlockLevel, additions = {}) {
  return {
    unlockLevel,
    additions: {
      calls: additions.calls ?? [],
      operators: additions.operators ?? [],
      assignments: additions.assignments ?? [],
      statements: additions.statements ?? [],
      methods: additions.methods ?? [],
      literals: additions.literals ?? [],
      exceptions: additions.exceptions ?? [],
      names: additions.names ?? [],
      imports: additions.imports ?? {},
      importForms: additions.importForms ?? [],
      callArgCounts: additions.callArgCounts ?? {},
      callRules: additions.callRules ?? [],
      augAssignRules: additions.augAssignRules ?? [],
      rangeArgCounts: additions.rangeArgCounts ?? [],
    },
  };
}

const EXPECTED_MILESTONES = [
  milestone(1, {
    calls: ["print"],
    statements: ["Expr"],
    literals: ["Constant.String"],
    callArgCounts: { print: [1] },
    callRules: [
      {
        id: "builtin:print",
        targetKind: "builtin",
        name: "print",
        argCounts: [1],
      },
    ],
  }),
  milestone(2, {
    operators: ["UAdd", "USub", "Add", "Sub", "Mult", "Div", "Parenthesized"],
    literals: ["Constant.Int"],
  }),
  milestone(3, {
    assignments: ["Name"],
    statements: ["Assign"],
  }),
  milestone(4, {
    literals: ["JoinedStr", "FormattedValue"],
  }),
  milestone(6, {
    calls: ["input"],
    callArgCounts: { input: [0] },
    callRules: [
      {
        id: "builtin:input",
        targetKind: "builtin",
        name: "input",
        argCounts: [0],
      },
    ],
  }),
  milestone(7, {
    calls: ["int"],
    callArgCounts: { int: [1] },
    callRules: [
      {
        id: "builtin:int",
        targetKind: "builtin",
        name: "int",
        argCounts: [1],
      },
    ],
  }),
  milestone(8, {
    operators: ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE"],
  }),
  milestone(9, {
    statements: ["If"],
  }),
  milestone(11, {
    statements: ["While", "AugAssign"],
    augAssignRules: [
      {
        id: "target:name",
        targetKind: "name",
        operators: ["Add", "Sub"],
      },
    ],
  }),
  milestone(12, {
    calls: ["range"],
    statements: ["For"],
    callArgCounts: { range: [1] },
    callRules: [
      {
        id: "builtin:range",
        targetKind: "builtin",
        name: "range",
        argCounts: [1],
      },
    ],
    rangeArgCounts: [1],
  }),
  milestone(13, {
    callArgCounts: { range: [1, 2, 3] },
    callRules: [
      {
        id: "builtin:range",
        targetKind: "builtin",
        name: "range",
        argCounts: [1, 2, 3],
      },
    ],
    rangeArgCounts: [1, 2, 3],
  }),
  milestone(16, {
    calls: ["len"],
    literals: ["List"],
    callArgCounts: { len: [1] },
    callRules: [
      {
        id: "builtin:len",
        targetKind: "builtin",
        name: "len",
        argCounts: [1],
      },
    ],
  }),
  milestone(17, {
    statements: ["Subscript"],
    literals: ["Subscript.Integer", "Subscript.NegativeInteger"],
  }),
  milestone(18, {
    methods: ["append"],
    callArgCounts: { append: [1] },
    callRules: [
      {
        id: "method:list.append",
        targetKind: "method",
        receiverType: "list",
        name: "append",
        argCounts: [1],
      },
    ],
  }),
  milestone(21, {
    literals: ["Dict", "Subscript.DictionaryKey"],
  }),
  milestone(22, {
    assignments: ["Subscript"],
    augAssignRules: [
      {
        id: "target:subscript",
        targetKind: "subscript",
        receiverType: "dict",
        operators: ["Add", "Sub"],
      },
    ],
  }),
  milestone(23, {
    assignments: ["Tuple"],
    methods: ["items"],
    literals: ["Tuple"],
    callArgCounts: { items: [0] },
    callRules: [
      {
        id: "method:dict.items",
        targetKind: "method",
        receiverType: "dict",
        name: "items",
        argCounts: [0],
      },
    ],
  }),
  milestone(24, {
    operators: ["In", "NotIn"],
    literals: ["Set"],
  }),
  milestone(26, {
    statements: ["FunctionDef", "Pass"],
    callRules: [
      {
        id: "learner:function",
        targetKind: "learnerFunction",
        arity: "zero",
      },
    ],
  }),
  milestone(27, {
    assignments: ["arguments", "arg"],
    statements: ["arguments", "arg"],
    callRules: [
      {
        id: "learner:function",
        targetKind: "learnerFunction",
        arity: "declaredPositional",
      },
    ],
  }),
  milestone(28, {
    statements: ["Return"],
  }),
  milestone(29, {
    assignments: ["defaults"],
  }),
  milestone(31, {
    statements: ["Try", "ExceptHandler"],
    exceptions: ["ZeroDivisionError"],
    names: ["ZeroDivisionError"],
  }),
  milestone(32, {
    exceptions: ["ValueError"],
    names: ["ValueError"],
  }),
  milestone(33, {
    calls: ["open"],
    statements: ["With"],
    methods: ["write"],
    callArgCounts: { open: [1, 2], write: [1] },
    callRules: [
      {
        id: "builtin:open",
        targetKind: "builtin",
        name: "open",
        argCounts: [1, 2],
      },
      {
        id: "method:textFile.write",
        targetKind: "method",
        receiverType: "textFile",
        name: "write",
        argCounts: [1],
      },
    ],
  }),
  milestone(34, {
    methods: ["read", "strip"],
    callArgCounts: { read: [0], strip: [0] },
    callRules: [
      {
        id: "method:textFile.read",
        targetKind: "method",
        receiverType: "textFile",
        name: "read",
        argCounts: [0],
      },
      {
        id: "method:str.strip",
        targetKind: "method",
        receiverType: "str",
        name: "strip",
        argCounts: [0],
      },
    ],
  }),
  milestone(36, {
    calls: ["math.sqrt"],
    statements: ["Import"],
    methods: ["sqrt"],
    imports: { math: ["sqrt"] },
    importForms: [{ kind: "import", module: "math", names: [], alias: false }],
    callArgCounts: { "math.sqrt": [1] },
    callRules: [
      {
        id: "module:math.sqrt",
        targetKind: "moduleAttribute",
        module: "math",
        name: "sqrt",
        argCounts: [1],
      },
    ],
  }),
  milestone(37, {
    calls: ["math.ceil"],
    methods: ["ceil"],
    imports: { math: ["ceil"] },
    callArgCounts: { "math.ceil": [1] },
    callRules: [
      {
        id: "module:math.ceil",
        targetKind: "moduleAttribute",
        module: "math",
        name: "ceil",
        argCounts: [1],
      },
    ],
  }),
  milestone(38, {
    calls: ["random.seed", "random.randint"],
    statements: ["Import"],
    methods: ["seed", "randint"],
    imports: { random: ["seed", "randint"] },
    importForms: [
      { kind: "import", module: "random", names: [], alias: false },
    ],
    callArgCounts: {
      "random.seed": [1],
      "random.randint": [2],
    },
    callRules: [
      {
        id: "module:random.seed",
        targetKind: "moduleAttribute",
        module: "random",
        name: "seed",
        argCounts: [1],
      },
      {
        id: "module:random.randint",
        targetKind: "moduleAttribute",
        module: "random",
        name: "randint",
        argCounts: [2],
      },
    ],
  }),
  milestone(39, {
    calls: ["mean"],
    statements: ["ImportFrom"],
    imports: { statistics: ["mean"] },
    importForms: [
      {
        kind: "from",
        module: "statistics",
        names: ["mean"],
        alias: true,
      },
    ],
    callArgCounts: { mean: [1] },
    callRules: [
      {
        id: "imported:statistics.mean",
        targetKind: "importedName",
        module: "statistics",
        name: "mean",
        alias: true,
        argCounts: [1],
      },
    ],
  }),
  milestone(41, {
    statements: ["ClassDef"],
    callRules: [
      {
        id: "learner:class",
        targetKind: "learnerClass",
        arity: "constructorSignature",
      },
    ],
  }),
  milestone(42, {
    assignments: ["Attribute"],
    statements: ["Attribute"],
    methods: ["__init__"],
    names: ["self"],
  }),
  milestone(43, {
    statements: ["FunctionDef"],
    methods: ["InstanceMethod"],
    callRules: [
      {
        id: "learner:instanceMethod",
        targetKind: "instanceMethod",
        arity: "declaredPositionalExcludingSelf",
      },
    ],
  }),
  milestone(44, {
    statements: ["AugAssign"],
    augAssignRules: [
      {
        id: "target:publicAttribute",
        targetKind: "publicAttribute",
        operators: ["Add", "Sub"],
      },
    ],
  }),
];

const DENIED_NAMES = [
  "js",
  "pyodide",
  "micropip",
  "os",
  "sys",
  "pathlib",
  "subprocess",
  "socket",
  "urllib",
  "requests",
  "webbrowser",
  "__import__",
  "eval",
  "exec",
  "compile",
  "globals",
  "locals",
  "vars",
  "getattr",
  "setattr",
  "delattr",
  "breakpoint",
  "help",
];

function appendUnique(current, additions) {
  return [...new Set(current.concat(additions))];
}

function mergeRules(current, additions) {
  const merged = current.map((rule) => structuredClone(rule));
  for (const addition of additions) {
    const index = merged.findIndex(({ id }) => id === addition.id);
    if (index === -1) {
      merged.push(structuredClone(addition));
    } else {
      merged[index] = structuredClone(addition);
    }
  }
  return merged;
}

function expectedProfileFor(levelId) {
  const profile = {
    calls: [],
    operators: [],
    assignments: [],
    statements: [],
    methods: [],
    literals: [],
    exceptions: [],
    names: [],
    imports: {},
    importForms: [],
    callArgCounts: {},
    callRules: [],
    augAssignRules: [],
    rangeArgCounts: [],
  };

  for (const { unlockLevel, additions } of EXPECTED_MILESTONES) {
    if (unlockLevel > levelId) {
      continue;
    }
    for (const field of ARRAY_FIELDS) {
      profile[field] = appendUnique(profile[field], additions[field]);
    }
    for (const [moduleName, names] of Object.entries(additions.imports)) {
      profile.imports[moduleName] = appendUnique(
        profile.imports[moduleName] ?? [],
        names,
      );
    }
    profile.importForms = profile.importForms.concat(
      structuredClone(additions.importForms),
    );
    for (const [target, counts] of Object.entries(additions.callArgCounts)) {
      profile.callArgCounts[target] = [...counts];
    }
    profile.callRules = mergeRules(profile.callRules, additions.callRules);
    profile.augAssignRules = mergeRules(
      profile.augAssignRules,
      additions.augAssignRules,
    );
    if (additions.rangeArgCounts.length > 0) {
      profile.rangeArgCounts = [...additions.rangeArgCounts];
    }
  }

  return {
    levelId,
    ...profile,
    deniedNames: DENIED_NAMES,
  };
}

describe("concept policy profiles", () => {
  test("every milestone has the complete exact additions record", () => {
    expect(conceptMilestones).toEqual(EXPECTED_MILESTONES);
    expect(conceptMilestones.map(({ unlockLevel }) => unlockLevel)).toEqual(
      UNLOCK_LEVELS,
    );
  });

  test.each(Array.from({ length: 50 }, (_, index) => index + 1))(
    "level %i has the exact cumulative profile in every field",
    (levelId) => {
      expect(profileFor(levelId)).toEqual(expectedProfileFor(levelId));
    },
  );

  test("no-new-syntax levels change only the profile level id", () => {
    for (let levelId = 2; levelId <= 50; levelId += 1) {
      if (UNLOCK_LEVELS.includes(levelId)) {
        continue;
      }
      const previous = expectedProfileFor(levelId - 1);
      const current = expectedProfileFor(levelId);
      expect({ ...current, levelId: previous.levelId }).toEqual(previous);
    }
  });

  test("permitted boundaries are derived from exact unlock rows", () => {
    for (let levelId = 1; levelId <= 50; levelId += 1) {
      const expected = UNLOCK_LEVELS.filter(
        (unlockLevel) => unlockLevel <= levelId,
      ).at(-1);
      expect(conceptPolicy.permittedThroughLevelFor(levelId)).toBe(expected);
    }
  });

  test("every concept record is complete, frozen, and unlock-aligned", () => {
    expect(concepts.map(({ id, unlockLevel }) => [id, unlockLevel])).toEqual(
      CONCEPT_IDS,
    );
    expect(new Set(concepts.map(({ id }) => id)).size).toBe(CONCEPT_IDS.length);
    for (const concept of concepts) {
      expect(Object.keys(concept)).toEqual([
        "id",
        "unlockLevel",
        "label",
        "astMatchers",
        "coachingMessage",
      ]);
      expect(concept.astMatchers.length).toBeGreaterThan(0);
      expect(JSON.parse(JSON.stringify(concept.astMatchers))).toEqual(
        concept.astMatchers,
      );
      expect(Object.isFrozen(concept)).toBe(true);
      expect(Object.isFrozen(concept.astMatchers)).toBe(true);
    }
  });

  test("call and augmented-assignment policies never expose generic targets", () => {
    expect(profileFor(50).calls).not.toContain("Call");
    expect(profileFor(50).calls).not.toContain("ClassInstantiation");
    expect(profileFor(25).callRules.map(({ id }) => id)).not.toContain(
      "learner:function",
    );
    expect(
      profileFor(26).callRules.find(({ id }) => id === "learner:function"),
    ).toEqual({
      id: "learner:function",
      targetKind: "learnerFunction",
      arity: "zero",
    });
    expect(
      profileFor(27).callRules.find(({ id }) => id === "learner:function"),
    ).toEqual({
      id: "learner:function",
      targetKind: "learnerFunction",
      arity: "declaredPositional",
    });
    const subscriptRules = profileFor(22).augAssignRules.filter(
      ({ targetKind }) => targetKind === "subscript",
    );
    expect(subscriptRules).toEqual([
      {
        id: "target:subscript",
        targetKind: "subscript",
        receiverType: "dict",
        operators: ["Add", "Sub"],
      },
    ]);
    expect(
      subscriptRules.some(
        ({ receiverType }) =>
          receiverType === undefined || receiverType === "list",
      ),
    ).toBe(false);
    expect(profileFor(43).augAssignRules).toEqual([
      {
        id: "target:name",
        targetKind: "name",
        operators: ["Add", "Sub"],
      },
      {
        id: "target:subscript",
        targetKind: "subscript",
        receiverType: "dict",
        operators: ["Add", "Sub"],
      },
    ]);
    expect(profileFor(44).augAssignRules).toEqual([
      {
        id: "target:name",
        targetKind: "name",
        operators: ["Add", "Sub"],
      },
      {
        id: "target:subscript",
        targetKind: "subscript",
        receiverType: "dict",
        operators: ["Add", "Sub"],
      },
      {
        id: "target:publicAttribute",
        targetKind: "publicAttribute",
        operators: ["Add", "Sub"],
      },
    ]);
  });

  test("profiles remain closed, deeply frozen, and resettable", () => {
    resetConceptProfilesForTests();
    const profile = profileFor(50);

    expect(profile.deniedNames).toEqual(DENIED_NAMES);
    expect(Object.isFrozen(profile)).toBe(true);
    expect(Object.isFrozen(profile.callRules)).toBe(true);
    expect(Object.isFrozen(profile.callRules[0])).toBe(true);
    expect(Object.isFrozen(profile.augAssignRules[0].operators)).toBe(true);
  });
});

describe("curriculum index concept policy accessor", () => {
  test("getConceptProfile exposes the same taught concepts as the live validator", async () => {
    const { getConceptProfile, getValidation, levels } =
      await import("../../src/curriculum/index.js");
    for (const level of levels) {
      expect(getConceptProfile(level.id)).toMatchObject({
        levelId: level.id,
        sourceFeatures: getValidation(level.challenge.validationId).policy
          .sourceFeatures,
      });
    }
  });

  test("getConceptProfile rejects out-of-range level ids", async () => {
    const { getConceptProfile, levels } =
      await import("../../src/curriculum/index.js");

    expect(() => getConceptProfile(0)).toThrow();
    expect(() => getConceptProfile(levels.at(-1).id + 1)).toThrow();
    expect(() => getConceptProfile(2.5)).toThrow();
  });
});
