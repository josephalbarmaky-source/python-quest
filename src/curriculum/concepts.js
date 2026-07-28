const DENIED_NAMES = Object.freeze([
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
]);

const ARRAY_PROFILE_FIELDS = [
  "calls",
  "operators",
  "assignments",
  "statements",
  "methods",
  "literals",
  "exceptions",
  "names",
];

const CONCEPT_UNLOCKS = [
  {
    unlockLevel: 1,
    additions: {
      calls: ["print"],
      statements: ["Expr"],
      literals: ["Constant.String"],
      callArgCounts: { print: [1] },
    },
  },
  {
    unlockLevel: 2,
    additions: {
      operators: [
        "UAdd",
        "USub",
        "Add",
        "Sub",
        "Mult",
        "Div",
        "Parenthesized",
      ],
      literals: ["Constant.Int"],
    },
  },
  {
    unlockLevel: 3,
    additions: {
      assignments: ["Name"],
      statements: ["Assign"],
    },
  },
  {
    unlockLevel: 4,
    additions: {
      literals: ["JoinedStr", "FormattedValue"],
    },
  },
  {
    unlockLevel: 6,
    additions: {
      calls: ["input"],
      callArgCounts: { input: [0] },
    },
  },
  {
    unlockLevel: 7,
    additions: {
      calls: ["int"],
      callArgCounts: { int: [1] },
    },
  },
  {
    unlockLevel: 8,
    additions: {
      operators: ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE"],
    },
  },
  {
    unlockLevel: 9,
    additions: {
      statements: ["If"],
    },
  },
  {
    unlockLevel: 11,
    additions: {
      statements: ["While", "AugAssign"],
    },
  },
  {
    unlockLevel: 12,
    additions: {
      calls: ["range"],
      statements: ["For"],
      rangeArgCounts: [1],
      callArgCounts: { range: [1] },
    },
  },
  {
    unlockLevel: 13,
    additions: {
      rangeArgCounts: [1, 2, 3],
      callArgCounts: { range: [1, 2, 3] },
    },
  },
  {
    unlockLevel: 16,
    additions: {
      calls: ["len"],
      literals: ["List"],
      callArgCounts: { len: [1] },
    },
  },
  {
    unlockLevel: 17,
    additions: {
      statements: ["Subscript"],
      literals: ["Subscript.Integer", "Subscript.NegativeInteger"],
    },
  },
  {
    unlockLevel: 18,
    additions: {
      methods: ["append"],
      callArgCounts: { append: [1] },
    },
  },
  {
    unlockLevel: 21,
    additions: {
      literals: ["Dict", "Subscript.DictionaryKey"],
    },
  },
  {
    unlockLevel: 22,
    additions: {
      assignments: ["Subscript"],
    },
  },
  {
    unlockLevel: 23,
    additions: {
      assignments: ["Tuple"],
      methods: ["items"],
      literals: ["Tuple"],
      callArgCounts: { items: [0] },
    },
  },
  {
    unlockLevel: 24,
    additions: {
      operators: ["In", "NotIn"],
      literals: ["Set"],
    },
  },
  {
    unlockLevel: 26,
    additions: {
      calls: ["Call"],
      statements: ["FunctionDef", "Pass"],
    },
  },
  {
    unlockLevel: 27,
    additions: {
      assignments: ["arguments", "arg"],
      statements: ["arguments", "arg"],
    },
  },
  {
    unlockLevel: 28,
    additions: {
      statements: ["Return"],
    },
  },
  {
    unlockLevel: 29,
    additions: {
      assignments: ["defaults"],
    },
  },
  {
    unlockLevel: 31,
    additions: {
      statements: ["Try", "ExceptHandler"],
      exceptions: ["ZeroDivisionError"],
      names: ["ZeroDivisionError"],
    },
  },
  {
    unlockLevel: 32,
    additions: {
      exceptions: ["ValueError"],
      names: ["ValueError"],
    },
  },
  {
    unlockLevel: 33,
    additions: {
      calls: ["open"],
      statements: ["With"],
      methods: ["write"],
      callArgCounts: { open: [1, 2], write: [1] },
    },
  },
  {
    unlockLevel: 34,
    additions: {
      methods: ["read", "strip"],
      callArgCounts: { read: [0], strip: [0] },
    },
  },
  {
    unlockLevel: 36,
    additions: {
      calls: ["math.sqrt"],
      statements: ["Import"],
      methods: ["sqrt"],
      imports: { math: ["sqrt"] },
      importForms: [
        { kind: "import", module: "math", names: [], alias: false },
      ],
      callArgCounts: { "math.sqrt": [1] },
    },
  },
  {
    unlockLevel: 37,
    additions: {
      calls: ["math.ceil"],
      methods: ["ceil"],
      imports: { math: ["ceil"] },
      callArgCounts: { "math.ceil": [1] },
    },
  },
  {
    unlockLevel: 38,
    additions: {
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
    },
  },
  {
    unlockLevel: 39,
    additions: {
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
    },
  },
  {
    unlockLevel: 41,
    additions: {
      calls: ["ClassInstantiation"],
      statements: ["ClassDef"],
    },
  },
  {
    unlockLevel: 42,
    additions: {
      assignments: ["Attribute"],
      statements: ["Attribute"],
      methods: ["__init__"],
      names: ["self"],
    },
  },
  {
    unlockLevel: 43,
    additions: {
      statements: ["FunctionDef"],
      methods: ["InstanceMethod"],
    },
  },
  {
    unlockLevel: 44,
    additions: {
      statements: ["AugAssign"],
    },
  },
];

const CONCEPT_DEFINITIONS = [
  ["C_PRINT", 1, "print(value)"],
  ["C_STRING_LITERAL", 1, "String constants"],
  ["C_INTEGER_LITERAL", 2, "Integer constants"],
  ["C_ARITHMETIC", 2, "Arithmetic operators and parentheses"],
  ["C_NAME", 3, "Simple names"],
  ["C_ASSIGNMENT", 3, "name = value assignment"],
  ["C_F_STRING", 4, "F-strings"],
  ["C_INPUT", 6, "input()"],
  ["C_INT_CONVERSION", 7, "int(value)"],
  ["C_COMPARISON", 8, "Comparison operators"],
  ["C_CONDITIONAL", 9, "if/elif/else"],
  ["C_WHILE_LOOP", 11, "while"],
  ["C_NAME_AUG_ASSIGN", 11, "Name += and -="],
  ["C_FOR_LOOP", 12, "for"],
  ["C_RANGE_ONE_ARGUMENT", 12, "range(stop)"],
  ["C_RANGE_MULTI_ARGUMENT", 13, "range(start, stop, step)"],
  ["C_LIST_LITERAL", 16, "List literals"],
  ["C_LEN", 16, "len(value)"],
  ["C_LIST_INDEX", 17, "Integer list subscripts"],
  ["C_LIST_APPEND", 18, "list.append(value)"],
  ["C_DICT_LITERAL", 21, "Dictionary literals"],
  ["C_DICT_LOOKUP", 21, "Dictionary key lookup"],
  ["C_DICT_UPDATE", 22, "Dictionary key assignment"],
  ["C_DICT_ITERATION", 22, "Direct dictionary iteration"],
  ["C_TUPLE", 23, "Tuple literals and unpacking"],
  ["C_DICT_ITEMS", 23, "dict.items()"],
  ["C_SET_LITERAL", 24, "Set literals"],
  ["C_MEMBERSHIP", 24, "in and not in"],
  ["C_FUNCTION", 26, "def"],
  ["C_NO_ARGUMENT_CALL", 26, "No-argument learner function calls"],
  ["C_PASS", 26, "pass scaffold"],
  ["C_FUNCTION_PARAMETERS", 27, "Function parameters"],
  ["C_POSITIONAL_ARGUMENTS", 27, "Positional arguments"],
  ["C_RETURN", 28, "return"],
  ["C_DEFAULT_PARAMETERS", 29, "Default parameter values"],
  ["C_TRY_EXCEPT", 31, "try/except"],
  ["C_ZERO_DIVISION_ERROR", 31, "ZeroDivisionError"],
  ["C_VALUE_ERROR", 32, "ValueError"],
  ["C_WITH_OPEN_WRITE", 33, "with, open, and text write"],
  ["C_FILE_READ", 34, "Text-file read and line iteration"],
  ["C_STRIP", 34, "str.strip()"],
  ["C_MATH_SQRT", 36, "import math and math.sqrt"],
  ["C_MATH_CEIL", 37, "math.ceil"],
  ["C_RANDOM", 38, "import random, seed, and randint"],
  ["C_STATISTICS_MEAN", 39, "from statistics import mean"],
  ["C_CLASS", 41, "class and class instantiation"],
  ["C_INIT", 42, "__init__"],
  ["C_SELF", 42, "self"],
  ["C_PUBLIC_ATTRIBUTE", 42, "Public instance attributes"],
  ["C_INSTANCE_METHOD", 43, "Instance methods"],
  ["C_ATTRIBUTE_AUG_ASSIGN", 44, "Public attribute augmented assignment"],
];

const FUTURE_CONCEPT_MESSAGE =
  "That tool appears later on the trail. Solve this mission with the ideas unlocked so far.";

function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach((nested) => freezeDeep(nested));
    Object.freeze(value);
  }
  return value;
}

function dedupe(values) {
  return [...new Set(values)];
}

function normalizedAdditions(additions) {
  return {
    calls: [...(additions.calls ?? [])],
    operators: [...(additions.operators ?? [])],
    assignments: [...(additions.assignments ?? [])],
    statements: [...(additions.statements ?? [])],
    methods: [...(additions.methods ?? [])],
    literals: [...(additions.literals ?? [])],
    exceptions: [...(additions.exceptions ?? [])],
    names: [...(additions.names ?? [])],
    imports: Object.fromEntries(
      Object.entries(additions.imports ?? {}).map(([moduleName, names]) => [
        moduleName,
        [...names],
      ]),
    ),
    importForms: (additions.importForms ?? []).map((form) => ({
      ...form,
      names: [...form.names],
    })),
    callArgCounts: Object.fromEntries(
      Object.entries(additions.callArgCounts ?? {}).map(([name, counts]) => [
        name,
        [...counts],
      ]),
    ),
    rangeArgCounts: [...(additions.rangeArgCounts ?? [])],
  };
}

export const conceptMilestones = freezeDeep(
  CONCEPT_UNLOCKS.map(({ unlockLevel, additions }) => ({
    unlockLevel,
    additions: normalizedAdditions(additions),
  })),
);

export const concepts = freezeDeep(
  CONCEPT_DEFINITIONS.map(([id, unlockLevel, label]) => ({
    id,
    unlockLevel,
    label,
    coachingMessage: FUTURE_CONCEPT_MESSAGE,
  })),
);

function mergeProfile(profile, additions) {
  ARRAY_PROFILE_FIELDS.forEach((field) => {
    if (additions[field]?.length) {
      profile[field] = dedupe(profile[field].concat(additions[field]));
    }
  });

  Object.entries(additions.imports ?? {}).forEach(([moduleName, names]) => {
    profile.imports[moduleName] = dedupe(
      (profile.imports[moduleName] ?? []).concat(names),
    );
  });

  (additions.importForms ?? []).forEach((form) => {
    const key = JSON.stringify(form);
    if (!profile.importFormKeys.has(key)) {
      profile.importFormKeys.add(key);
      profile.importForms.push({
        ...form,
        names: [...form.names],
      });
    }
  });

  Object.entries(additions.callArgCounts ?? {}).forEach(([name, counts]) => {
    profile.callArgCounts[name] = [...counts];
  });

  if (Object.hasOwn(additions, "rangeArgCounts")) {
    profile.rangeArgCounts = [...additions.rangeArgCounts];
  }
}

const PROFILE_CACHE = new Map();

function buildProfile(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > 50) {
    throw new Error("levelId must be between 1 and 50");
  }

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
    importFormKeys: new Set(),
    callArgCounts: {},
    rangeArgCounts: [],
  };

  CONCEPT_UNLOCKS
    .filter(({ unlockLevel }) => unlockLevel <= levelId)
    .forEach(({ additions }) => mergeProfile(profile, additions));

  return freezeDeep({
    levelId,
    calls: profile.calls,
    operators: profile.operators,
    assignments: profile.assignments,
    statements: profile.statements,
    methods: profile.methods,
    literals: profile.literals,
    exceptions: profile.exceptions,
    names: profile.names,
    imports: profile.imports,
    importForms: profile.importForms,
    callArgCounts: profile.callArgCounts,
    rangeArgCounts: profile.rangeArgCounts,
    deniedNames: [...DENIED_NAMES],
  });
}

export function profileFor(levelId) {
  if (!PROFILE_CACHE.has(levelId)) {
    PROFILE_CACHE.set(levelId, buildProfile(levelId));
  }
  return PROFILE_CACHE.get(levelId);
}

export function resetConceptProfilesForTests() {
  PROFILE_CACHE.clear();
}

export default {
  concepts,
  conceptMilestones,
  profileFor,
  resetConceptProfilesForTests,
};
