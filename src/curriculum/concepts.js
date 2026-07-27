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

const CONCEPT_UNLOCKS = [
  {
    unlockLevel: 1,
    additions: {
      calls: ["print"],
      operators: [],
      assignments: [],
      statements: ["Expr"],
      methods: [],
      literals: ["Constant.Str", "Constant.String"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 2,
    additions: {
      calls: [],
      operators: ["Add", "Sub", "Mult", "Div", "USub", "UAdd", "Parenthesized"],
      assignments: ["Constant.Int"],
      statements: [],
      methods: [],
      literals: ["Constant.Int"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 3,
    additions: {
      calls: [],
      operators: ["Assign"],
      assignments: ["Name"],
      statements: [],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 4,
    additions: {
      calls: ["JoinedStr", "FormattedValue"],
      operators: [],
      assignments: [],
      statements: [],
      methods: [],
      literals: ["JoinedStr", "FormattedValue"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 6,
    additions: {
      calls: ["input"],
      operators: [],
      assignments: [],
      statements: [],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 7,
    additions: {
      calls: ["int"],
      operators: [],
      assignments: [],
      statements: [],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 8,
    additions: {
      calls: [],
      operators: ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE", "In", "NotIn"],
      assignments: [],
      statements: [],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 9,
    additions: {
      calls: [],
      operators: [],
      assignments: [],
      statements: ["If"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 11,
    additions: {
      calls: [],
      operators: ["While", "AugAssign"],
      assignments: [],
      statements: ["While"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 12,
    additions: {
      calls: ["range"],
      operators: [],
      assignments: [],
      statements: ["For"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [1],
    },
  },
  {
    unlockLevel: 13,
    additions: {
      calls: [],
      operators: ["Call"],
      assignments: [],
      statements: [],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [1, 2, 3],
    },
  },
  {
    unlockLevel: 16,
    additions: {
      calls: ["len"],
      operators: [],
      assignments: [],
      statements: ["Expr", "List"],
      methods: [],
      literals: ["Constant.List"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 17,
    additions: {
      calls: ["Index"],
      operators: [],
      assignments: ["Subscript", "Index"],
      statements: ["Subscript"],
      methods: [],
      literals: ["UnaryOp"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 18,
    additions: {
      calls: ["append"],
      operators: [],
      assignments: [],
      statements: ["Expr", "Attribute"],
      methods: ["append"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 21,
    additions: {
      calls: ["Subscript"],
      operators: [],
      assignments: ["Dict"],
      statements: [],
      methods: [],
      literals: ["Constant.Dict"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 22,
    additions: {
      calls: ["Dict", "keys"],
      operators: ["For"],
      assignments: ["Assign"],
      statements: ["For"],
      methods: ["keys"],
      literals: ["Constant.Dict"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 23,
    additions: {
      calls: [],
      operators: [],
      assignments: ["Tuple"],
      statements: ["Tuple"],
      methods: ["items"],
      literals: ["Constant.Tuple"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 24,
    additions: {
      calls: [],
      operators: ["In", "NotIn", "Set"],
      assignments: ["Set"],
      statements: ["Set"],
      methods: [],
      literals: ["Constant.Set"],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 26,
    additions: {
      calls: ["FunctionDef", "Call"],
      operators: [],
      assignments: ["FunctionDef"],
      statements: ["FunctionDef", "Pass"],
      methods: ["pass"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 27,
    additions: {
      calls: [],
      operators: [],
      assignments: ["arguments", "arg"],
      statements: ["arguments"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 28,
    additions: {
      calls: ["Return"],
      operators: [],
      assignments: [],
      statements: ["Return"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 29,
    additions: {
      calls: [],
      operators: [],
      assignments: ["defaults"],
      statements: ["arguments"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 31,
    additions: {
      calls: ["Try"],
      operators: [],
      assignments: [],
      statements: ["Try", "ExceptHandler"],
      methods: [],
      literals: [],
      exceptions: ["ZeroDivisionError"],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 32,
    additions: {
      calls: [],
      operators: [],
      assignments: [],
      statements: [],
      methods: [],
      literals: [],
      exceptions: ["ValueError"],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 33,
    additions: {
      calls: ["open"],
      operators: [],
      assignments: [],
      statements: ["With"],
      methods: ["write"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 34,
    additions: {
      calls: ["strip", "read"],
      operators: [],
      assignments: [],
      statements: ["For"],
      methods: [],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 36,
    additions: {
      calls: ["math", "sqrt"],
      operators: [],
      assignments: [],
      statements: ["Import", "ImportFrom"],
      methods: ["sqrt"],
      literals: [],
      exceptions: [],
      imports: { math: ["sqrt"] },
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 37,
    additions: {
      calls: ["ceil"],
      operators: [],
      assignments: [],
      statements: [],
      methods: ["ceil"],
      literals: [],
      exceptions: [],
      imports: { math: ["ceil", "sqrt"] },
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 38,
    additions: {
      calls: ["random", "seed", "randint"],
      operators: [],
      assignments: [],
      statements: ["Import", "ImportFrom", "Alias"],
      methods: ["seed", "randint"],
      literals: [],
      exceptions: [],
      imports: { random: ["seed", "randint"] },
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 39,
    additions: {
      calls: ["mean", "statistics"],
      operators: [],
      assignments: [],
      statements: ["ImportFrom"],
      methods: ["mean"],
      literals: [],
      exceptions: [],
      imports: { statistics: ["mean"] },
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 41,
    additions: {
      calls: ["ClassDef"],
      operators: [],
      assignments: ["ClassDef"],
      statements: ["ClassDef", "Pass"],
      methods: ["pass"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 42,
    additions: {
      calls: ["self", "__init__", "Attribute", "Set"],
      operators: [],
      assignments: ["Attribute"],
      statements: ["Attribute"],
      methods: ["__init__"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 43,
    additions: {
      calls: [],
      operators: [],
      assignments: [],
      statements: ["FunctionDef"],
      methods: ["MethodDef"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
  {
    unlockLevel: 44,
    additions: {
      calls: ["AugAssign"],
      operators: ["Add", "Sub", "Assign"],
      assignments: ["Attribute"],
      statements: ["Attribute", "Assign", "AugAssign"],
      methods: ["__setattr__"],
      literals: [],
      exceptions: [],
      imports: {},
      rangeArgCounts: [],
    },
  },
];

const EMPTY_LIST = Object.freeze([]);

function dedupe(list) {
  return [...new Set(list)];
}

function mergeProfile(profile, additions) {
  if (additions.calls?.length) {
    profile.calls = dedupe(profile.calls.concat(additions.calls));
  }
  if (additions.operators?.length) {
    profile.operators = dedupe(profile.operators.concat(additions.operators));
  }
  if (additions.assignments?.length) {
    profile.assignments = dedupe(profile.assignments.concat(additions.assignments));
  }
  if (additions.statements?.length) {
    profile.statements = dedupe(profile.statements.concat(additions.statements));
  }
  if (additions.methods?.length) {
    profile.methods = dedupe(profile.methods.concat(additions.methods));
  }
  if (additions.literals?.length) {
    profile.literals = dedupe(profile.literals.concat(additions.literals));
  }
  if (additions.exceptions?.length) {
    profile.exceptions = dedupe(profile.exceptions.concat(additions.exceptions));
  }
  if (additions.imports) {
    Object.entries(additions.imports).forEach(([moduleName, names]) => {
      const merged = dedupe((profile.imports[moduleName] || []).concat(names || []));
      profile.imports[moduleName] = merged;
    });
  }
  if (additions.rangeArgCounts) {
    profile.rangeArgCounts = additions.rangeArgCounts.slice();
  }
}

const PROFILE_CACHE = new Map();

export const conceptMilestones = CONCEPT_UNLOCKS.map((entry) => ({
  unlockLevel: entry.unlockLevel,
  additions: {
    calls: entry.additions.calls ? entry.additions.calls.slice() : EMPTY_LIST,
    operators: entry.additions.operators ? entry.additions.operators.slice() : EMPTY_LIST,
    assignments: entry.additions.assignments ? entry.additions.assignments.slice() : EMPTY_LIST,
    statements: entry.additions.statements ? entry.additions.statements.slice() : EMPTY_LIST,
    methods: entry.additions.methods ? entry.additions.methods.slice() : EMPTY_LIST,
    literals: entry.additions.literals ? entry.additions.literals.slice() : EMPTY_LIST,
    exceptions: entry.additions.exceptions ? entry.additions.exceptions.slice() : EMPTY_LIST,
    imports: entry.additions.imports ? { ...entry.additions.imports } : {},
    rangeArgCounts: entry.additions.rangeArgCounts ? entry.additions.rangeArgCounts.slice() : EMPTY_LIST,
  },
}));

export const concepts = Object.freeze([
  {
    id: "C_PRINT",
    unlockLevel: 1,
    label: "print()",
    coachingMessage: "Use print only from the unlocked concepts.",
  },
  {
    id: "C_STRING_LITERAL",
    unlockLevel: 1,
    label: "string literal",
    coachingMessage: "Use simple string data in print/output statements.",
  },
]);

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
    imports: {},
    rangeArgCounts: [],
    deniedNames: DENIED_NAMES.slice(),
  };

  CONCEPT_UNLOCKS.filter((entry) => entry.unlockLevel <= levelId)
    .forEach((entry) => {
      mergeProfile(profile, entry.additions);
    });

  return Object.freeze({
    levelId,
    calls: Object.freeze(profile.calls),
    operators: Object.freeze(profile.operators),
    assignments: Object.freeze(profile.assignments),
    statements: Object.freeze(profile.statements),
    methods: Object.freeze(profile.methods),
    literals: Object.freeze(profile.literals),
    exceptions: Object.freeze(profile.exceptions),
    imports: Object.freeze(
      Object.fromEntries(
        Object.entries(profile.imports).map(([moduleName, names]) => [
          moduleName,
          Object.freeze(names),
        ]),
      ),
    ),
    rangeArgCounts: Object.freeze(profile.rangeArgCounts),
    deniedNames: Object.freeze(profile.deniedNames),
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
