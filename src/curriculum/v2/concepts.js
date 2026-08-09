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
  "sourceFeatures",
];

const FUTURE_CONCEPT_MESSAGE =
  "That tool appears later on the trail. Solve this mission with the ideas unlocked so far.";

const CONCEPT_DEFINITIONS = [
  ["C_PRINT", 1, "print(value)", [{ node: "Call", callee: "print" }]],
  [
    "C_STRING_LITERAL",
    1,
    "String literals",
    [{ node: "Constant", valueType: "string" }],
  ],
  ["C_COMMENT", 2, "Comments", [{ sourceFeature: "comment" }]],
  [
    "C_INTEGER_LITERAL",
    3,
    "Integer literals",
    [{ node: "Constant", valueType: "integer" }],
  ],
  [
    "C_ADD_SUB",
    4,
    "Addition and subtraction",
    [{ node: "BinOp", operators: ["Add", "Sub"] }],
  ],
  [
    "C_MULT_DIV_GROUP",
    5,
    "Multiplication, division, and grouping",
    [
      { node: "BinOp", operators: ["Mult", "Div"] },
      { sourceFeature: "groupingParentheses" },
    ],
  ],
  ["C_NAME", 7, "Simple names", [{ node: "Name", role: "learnerDefined" }]],
  [
    "C_ASSIGNMENT",
    7,
    "name = value assignment",
    [{ node: "Assign", target: "Name" }],
  ],
  ["C_TYPE", 8, "type(value)", [{ node: "Call", callee: "type" }]],
  ["C_STR", 8, "str(value)", [{ node: "Call", callee: "str" }]],
  ["C_F_STRING", 9, "F-strings", [{ node: "JoinedStr" }]],
  [
    "C_UPPER",
    10,
    "str.upper()",
    [{ node: "Call", receiverType: "str", callee: "upper" }],
  ],
  [
    "C_LOWER",
    10,
    "str.lower()",
    [{ node: "Call", receiverType: "str", callee: "lower" }],
  ],
  ["C_INPUT", 11, "input()", [{ node: "Call", callee: "input" }]],
  ["C_INT_CONVERSION", 13, "int(value)", [{ node: "Call", callee: "int" }]],
  [
    "C_EQUALITY",
    14,
    "Equality comparisons",
    [{ node: "Compare", operators: ["Eq", "NotEq"] }],
  ],
  [
    "C_ORDERING",
    15,
    "Ordering comparisons",
    [{ node: "Compare", operators: ["Lt", "LtE", "Gt", "GtE"] }],
  ],
  ["C_BOOLEAN_AND", 15, "and", [{ node: "BoolOp", operators: ["And"] }]],
  ["C_BOOLEAN_OR", 15, "or", [{ node: "BoolOp", operators: ["Or"] }]],
  ["C_IF_ELSE", 16, "if and else", [{ node: "If", form: "ifElse" }]],
  ["C_ELIF", 17, "elif chains", [{ sourceFeature: "elif" }]],
  [
    "C_NAME_AUG_ASSIGN",
    19,
    "Name += and -=",
    [{ node: "AugAssign", target: "Name", operators: ["Add", "Sub"] }],
  ],
  ["C_WHILE_LOOP", 20, "while loops", [{ node: "While" }]],
  ["C_FOR_LOOP", 21, "for loops", [{ node: "For" }]],
  [
    "C_RANGE_ONE_ARGUMENT",
    21,
    "range(stop)",
    [{ node: "Call", callee: "range", argCounts: [1] }],
  ],
  [
    "C_RANGE_MULTI_ARGUMENT",
    22,
    "range(start, stop)",
    [{ node: "Call", callee: "range", argCounts: [2] }],
  ],
  ["C_LIST_LITERAL", 25, "List literals", [{ node: "List", role: "literal" }]],
  ["C_LEN", 26, "len(value)", [{ node: "Call", callee: "len" }]],
  [
    "C_LIST_INDEX",
    27,
    "Integer list subscripts",
    [{ node: "Subscript", receiverType: "list" }],
  ],
  [
    "C_LIST_UPDATE",
    28,
    "Replace a list item by index",
    [{ node: "Assign", target: "Subscript", receiverType: "list" }],
  ],
  [
    "C_LIST_APPEND",
    28,
    "list.append(value)",
    [{ node: "Call", receiverType: "list", callee: "append" }],
  ],
  [
    "C_DICT_LITERAL",
    31,
    "Dictionary literals",
    [{ node: "Dict", role: "literal" }],
  ],
  [
    "C_DICT_LOOKUP",
    32,
    "Dictionary key lookup",
    [{ node: "Subscript", receiverType: "dict", role: "read" }],
  ],
  [
    "C_DICT_UPDATE",
    33,
    "Dictionary key update",
    [{ node: "Assign", target: "Subscript", receiverType: "dict" }],
  ],
  [
    "C_DICT_ITERATION",
    34,
    "Direct dictionary iteration",
    [{ node: "For", iterableType: "dict" }],
  ],
  [
    "C_TUPLE_UNPACK",
    35,
    "Tuple unpacking targets",
    [{ node: "Tuple", role: "unpacking" }],
  ],
  [
    "C_DICT_ITEMS",
    35,
    "dict.items()",
    [{ node: "Call", receiverType: "dict", callee: "items" }],
  ],
  [
    "C_TUPLE_LITERAL",
    37,
    "Tuple literals",
    [{ node: "Tuple", role: "literal" }],
  ],
  ["C_SET_LITERAL", 38, "Set literals", [{ node: "Set", role: "literal" }]],
  [
    "C_MEMBERSHIP",
    39,
    "in and not in",
    [{ node: "Compare", operators: ["In", "NotIn"] }],
  ],
  ["C_FUNCTION", 43, "Function definitions", [{ node: "FunctionDef" }]],
  [
    "C_NO_ARGUMENT_CALL",
    43,
    "No-argument learner function calls",
    [{ node: "Call", targetKind: "learnerFunction", argCounts: [0] }],
  ],
  [
    "C_FUNCTION_PARAMETERS",
    44,
    "Function parameters",
    [{ node: "arguments", parameters: "positional" }],
  ],
  [
    "C_POSITIONAL_ARGUMENTS",
    45,
    "Positional function arguments",
    [{ node: "Call", targetKind: "learnerFunction", arguments: "positional" }],
  ],
  ["C_RETURN", 46, "return", [{ node: "Return" }]],
  [
    "C_DEFAULT_PARAMETERS",
    47,
    "Default parameter values",
    [{ node: "arguments", defaults: "allowed" }],
  ],
  ["C_TRY_EXCEPT", 50, "try and except", [{ node: "Try" }]],
  [
    "C_ZERO_DIVISION_ERROR",
    50,
    "ZeroDivisionError",
    [{ node: "Name", id: "ZeroDivisionError" }],
  ],
  ["C_VALUE_ERROR", 51, "ValueError", [{ node: "Name", id: "ValueError" }]],
  [
    "C_WITH_OPEN",
    55,
    "Safe with open",
    [{ node: "With", contextManager: "open" }],
  ],
  [
    "C_FILE_WRITE",
    56,
    "text-file write",
    [{ node: "Call", receiverType: "textFile", callee: "write" }],
  ],
  [
    "C_NEWLINE_ESCAPE",
    57,
    "Newline escape",
    [{ sourceFeature: "newlineEscape" }],
  ],
  [
    "C_FILE_READ",
    58,
    "text-file read",
    [{ node: "Call", receiverType: "textFile", callee: "read" }],
  ],
  [
    "C_FILE_ITERATION",
    59,
    "Text-file line iteration",
    [{ node: "For", iterableType: "textFile" }],
  ],
  [
    "C_STRIP",
    60,
    "str.strip()",
    [{ node: "Call", receiverType: "str", callee: "strip" }],
  ],
  ["C_IMPORT_MODULE", 62, "import math", [{ node: "Import", module: "math" }]],
  [
    "C_MATH_SQRT",
    63,
    "math.sqrt",
    [{ node: "Call", module: "math", callee: "sqrt" }],
  ],
  [
    "C_MATH_CEIL",
    64,
    "math.ceil",
    [{ node: "Call", module: "math", callee: "ceil" }],
  ],
  [
    "C_RANDOM_SEED",
    65,
    "random.seed",
    [
      { node: "Import", module: "random" },
      { node: "Call", module: "random", callee: "seed" },
    ],
  ],
  [
    "C_RANDOM_RANDINT",
    66,
    "random.randint",
    [{ node: "Call", module: "random", callee: "randint" }],
  ],
  [
    "C_IMPORT_FROM_MEAN",
    68,
    "from statistics import mean",
    [{ node: "ImportFrom", module: "statistics", name: "mean", alias: false }],
  ],
  [
    "C_IMPORT_ALIAS",
    69,
    "Imported-name aliases",
    [{ node: "ImportFrom", module: "statistics", name: "mean", alias: true }],
  ],
  ["C_CLASS_DEF", 73, "Class definitions", [{ node: "ClassDef" }]],
  [
    "C_CLASS_INSTANTIATION",
    74,
    "Class instantiation",
    [{ node: "Call", targetKind: "learnerClass" }],
  ],
  [
    "C_INIT",
    75,
    "__init__",
    [{ node: "FunctionDef", name: "__init__", role: "instanceMethod" }],
  ],
  ["C_SELF", 75, "self", [{ node: "Name", id: "self" }]],
  [
    "C_PUBLIC_ATTRIBUTE",
    76,
    "Public instance attribute writes",
    [{ node: "Attribute", visibility: "public", role: "assignment" }],
  ],
  [
    "C_INSTANCE_METHOD",
    79,
    "Instance methods",
    [
      { node: "FunctionDef", role: "instanceMethod", excludeName: "__init__" },
      { node: "Call", targetKind: "instanceMethod" },
    ],
  ],
  [
    "C_ATTRIBUTE_AUG_ASSIGN",
    82,
    "Public attribute augmented assignment",
    [{ node: "AugAssign", target: "Attribute", operators: ["Add", "Sub"] }],
  ],
  [
    "C_SPLIT",
    90,
    "str.split(separator)",
    [{ node: "Call", receiverType: "str", callee: "split" }],
  ],
];

const CONCEPT_ADDITIONS = new Map([
  [
    1,
    {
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
    },
  ],
  [3, { literals: ["Constant.Int"] }],
  [4, { operators: ["UAdd", "USub", "Add", "Sub"] }],
  [5, { operators: ["Mult", "Div", "Parenthesized"] }],
  [7, { assignments: ["Name"], statements: ["Assign"] }],
  [
    8,
    {
      calls: ["type", "str"],
      callArgCounts: { type: [1], str: [1] },
      callRules: [
        {
          id: "builtin:type",
          targetKind: "builtin",
          name: "type",
          argCounts: [1],
        },
        {
          id: "builtin:str",
          targetKind: "builtin",
          name: "str",
          argCounts: [1],
        },
      ],
    },
  ],
  [9, { literals: ["JoinedStr", "FormattedValue"] }],
  [
    10,
    {
      methods: ["upper", "lower"],
      callArgCounts: { upper: [0], lower: [0] },
      callRules: [
        {
          id: "method:str.upper",
          targetKind: "method",
          receiverType: "str",
          name: "upper",
          argCounts: [0],
        },
        {
          id: "method:str.lower",
          targetKind: "method",
          receiverType: "str",
          name: "lower",
          argCounts: [0],
        },
      ],
    },
  ],
  [
    11,
    {
      calls: ["input"],
      callArgCounts: { input: [0, 1] },
      callRules: [
        {
          id: "builtin:input",
          targetKind: "builtin",
          name: "input",
          argCounts: [0, 1],
        },
      ],
    },
  ],
  [
    13,
    {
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
    },
  ],
  [14, { operators: ["Eq", "NotEq"] }],
  [15, { operators: ["Lt", "LtE", "Gt", "GtE", "And", "Or"] }],
  [16, { statements: ["If"] }],
  [
    19,
    {
      statements: ["AugAssign"],
      augAssignRules: [
        {
          id: "target:name",
          targetKind: "name",
          operators: ["Add", "Sub"],
        },
      ],
    },
  ],
  [20, { statements: ["While"] }],
  [
    21,
    {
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
    },
  ],
  [
    22,
    {
      callArgCounts: { range: [1, 2] },
      callRules: [
        {
          id: "builtin:range",
          targetKind: "builtin",
          name: "range",
          argCounts: [1, 2],
        },
      ],
      rangeArgCounts: [1, 2],
    },
  ],
  [25, { literals: ["List"] }],
  [
    26,
    {
      calls: ["len"],
      callArgCounts: { len: [1] },
      callRules: [
        {
          id: "builtin:len",
          targetKind: "builtin",
          name: "len",
          argCounts: [1],
        },
      ],
    },
  ],
  [
    27,
    {
      statements: ["Subscript"],
      literals: ["Subscript.Integer", "Subscript.NegativeInteger"],
    },
  ],
  [
    28,
    {
      assignments: ["Subscript"],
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
    },
  ],
  [31, { literals: ["Dict"] }],
  [32, { literals: ["Subscript.DictionaryKey"], statements: ["Subscript"] }],
  [
    33,
    {
      assignments: ["Subscript"],
      statements: ["AugAssign"],
      augAssignRules: [
        {
          id: "target:subscript",
          targetKind: "subscript",
          receiverType: "dict",
          operators: ["Add", "Sub"],
        },
      ],
    },
  ],
  [
    35,
    {
      assignments: ["Tuple"],
      methods: ["items"],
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
    },
  ],
  [37, { literals: ["Tuple"] }],
  [38, { literals: ["Set"] }],
  [39, { operators: ["In", "NotIn"] }],
  [
    43,
    {
      statements: ["FunctionDef"],
      callRules: [
        {
          id: "learner:function",
          targetKind: "learnerFunction",
          arity: "zero",
        },
      ],
    },
  ],
  [44, { assignments: ["arguments", "arg"], statements: ["arguments", "arg"] }],
  [
    45,
    {
      callRules: [
        {
          id: "learner:function",
          targetKind: "learnerFunction",
          arity: "declaredPositional",
        },
      ],
    },
  ],
  [46, { statements: ["Return"] }],
  [47, { assignments: ["defaults"] }],
  [
    50,
    {
      statements: ["Try", "ExceptHandler"],
      exceptions: ["ZeroDivisionError"],
      names: ["ZeroDivisionError"],
    },
  ],
  [51, { exceptions: ["ValueError"], names: ["ValueError"] }],
  [
    55,
    {
      calls: ["open"],
      statements: ["With"],
      callArgCounts: { open: [2] },
      callRules: [
        {
          id: "builtin:open",
          targetKind: "builtin",
          name: "open",
          argCounts: [2],
        },
      ],
    },
  ],
  [
    56,
    {
      methods: ["write"],
      callArgCounts: { write: [1] },
      callRules: [
        {
          id: "method:textFile.write",
          targetKind: "method",
          receiverType: "textFile",
          name: "write",
          argCounts: [1],
        },
      ],
    },
  ],
  [
    58,
    {
      methods: ["read"],
      callArgCounts: { open: [1, 2], read: [0] },
      callRules: [
        {
          id: "builtin:open",
          targetKind: "builtin",
          name: "open",
          argCounts: [1, 2],
        },
        {
          id: "method:textFile.read",
          targetKind: "method",
          receiverType: "textFile",
          name: "read",
          argCounts: [0],
        },
      ],
    },
  ],
  [
    60,
    {
      methods: ["strip"],
      callArgCounts: { strip: [0] },
      callRules: [
        {
          id: "method:str.strip",
          targetKind: "method",
          receiverType: "str",
          name: "strip",
          argCounts: [0],
        },
      ],
    },
  ],
  [
    62,
    {
      statements: ["Import"],
      imports: { math: [] },
      importForms: [
        { kind: "import", module: "math", names: [], alias: false },
      ],
    },
  ],
  [
    63,
    {
      calls: ["math.sqrt"],
      methods: ["sqrt"],
      imports: { math: ["sqrt"] },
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
    },
  ],
  [
    64,
    {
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
    },
  ],
  [
    65,
    {
      calls: ["random.seed"],
      statements: ["Import"],
      methods: ["seed"],
      imports: { random: ["seed"] },
      importForms: [
        { kind: "import", module: "random", names: [], alias: false },
      ],
      callArgCounts: { "random.seed": [1] },
      callRules: [
        {
          id: "module:random.seed",
          targetKind: "moduleAttribute",
          module: "random",
          name: "seed",
          argCounts: [1],
        },
      ],
    },
  ],
  [
    66,
    {
      calls: ["random.randint"],
      methods: ["randint"],
      imports: { random: ["randint"] },
      callArgCounts: { "random.randint": [2] },
      callRules: [
        {
          id: "module:random.randint",
          targetKind: "moduleAttribute",
          module: "random",
          name: "randint",
          argCounts: [2],
        },
      ],
    },
  ],
  [
    68,
    {
      calls: ["mean"],
      statements: ["ImportFrom"],
      imports: { statistics: ["mean"] },
      importForms: [
        {
          kind: "from",
          module: "statistics",
          names: ["mean"],
          alias: false,
        },
      ],
      callArgCounts: { mean: [1] },
      callRules: [
        {
          id: "imported:statistics.mean",
          targetKind: "importedName",
          module: "statistics",
          name: "mean",
          alias: false,
          argCounts: [1],
        },
      ],
    },
  ],
  [
    69,
    {
      importForms: [
        {
          kind: "from",
          module: "statistics",
          names: ["mean"],
          alias: true,
        },
      ],
      callRules: [
        {
          id: "imported:statistics.mean:alias",
          targetKind: "importedName",
          module: "statistics",
          name: "mean",
          alias: true,
          argCounts: [1],
        },
      ],
    },
  ],
  [73, { statements: ["ClassDef"] }],
  [
    74,
    {
      callRules: [
        {
          id: "learner:class",
          targetKind: "learnerClass",
          arity: "zero",
        },
      ],
    },
  ],
  [75, { methods: ["__init__"], names: ["self"] }],
  [76, { assignments: ["Attribute"], statements: ["Attribute"] }],
  [
    79,
    {
      methods: ["InstanceMethod"],
      callRules: [
        {
          id: "learner:instanceMethod",
          targetKind: "instanceMethod",
          arity: "zero",
        },
      ],
    },
  ],
  [
    80,
    {
      callRules: [
        {
          id: "learner:instanceMethod",
          targetKind: "instanceMethod",
          arity: "declaredPositionalExcludingSelf",
        },
      ],
    },
  ],
  [
    82,
    {
      statements: ["AugAssign"],
      augAssignRules: [
        {
          id: "target:publicAttribute",
          targetKind: "publicAttribute",
          operators: ["Add", "Sub"],
        },
      ],
    },
  ],
  [
    90,
    {
      methods: ["split"],
      callArgCounts: { split: [1] },
      callRules: [
        {
          id: "method:str.split",
          targetKind: "method",
          receiverType: "str",
          name: "split",
          argCounts: [1],
        },
      ],
    },
  ],
]);

const APPLICATION_FEATURES = new Map([
  [29, ["F_LIST_ITERATION"]],
  [77, ["F_ATTRIBUTE_READ"]],
  [80, ["F_INSTANCE_METHOD_PARAMETERS"]],
  [81, ["F_INSTANCE_METHOD_RETURN"]],
]);

function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach((nested) => freezeDeep(nested));
    Object.freeze(value);
  }
  return value;
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

function dedupe(values) {
  return [...new Set(values)];
}

function normalizedAdditions(additions = {}) {
  return {
    calls: [...(additions.calls ?? [])],
    operators: [...(additions.operators ?? [])],
    assignments: [...(additions.assignments ?? [])],
    statements: [...(additions.statements ?? [])],
    methods: [...(additions.methods ?? [])],
    literals: [...(additions.literals ?? [])],
    exceptions: [...(additions.exceptions ?? [])],
    names: [...(additions.names ?? [])],
    sourceFeatures: [...(additions.sourceFeatures ?? [])],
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
    callRules: (additions.callRules ?? []).map(cloneJson),
    augAssignRules: (additions.augAssignRules ?? []).map(cloneJson),
    rangeArgCounts: [...(additions.rangeArgCounts ?? [])],
  };
}

const IDS_BY_LEVEL = new Map();
CONCEPT_DEFINITIONS.forEach(([id, unlockLevel]) => {
  const ids = IDS_BY_LEVEL.get(unlockLevel) ?? [];
  ids.push(id);
  IDS_BY_LEVEL.set(unlockLevel, ids);
});

export const concepts = freezeDeep(
  CONCEPT_DEFINITIONS.map(([id, unlockLevel, label, astMatchers]) => ({
    id,
    unlockLevel,
    label,
    astMatchers: cloneJson(astMatchers),
    coachingMessage: FUTURE_CONCEPT_MESSAGE,
  })),
);

export const conceptMilestones = freezeDeep(
  [...IDS_BY_LEVEL].map(([unlockLevel, conceptIds]) => {
    const additions = CONCEPT_ADDITIONS.get(unlockLevel) ?? {};
    return {
      unlockLevel,
      additions: normalizedAdditions({
        ...additions,
        sourceFeatures: conceptIds,
      }),
    };
  }),
);

export const knownConceptIds = Object.freeze(
  new Set(concepts.map(({ id }) => id)),
);

function assertLevelId(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > 100) {
    throw new Error("levelId must be between 1 and 100");
  }
}

export function introducedConceptsForLevel(levelId) {
  assertLevelId(levelId);
  return freezeDeep([...(IDS_BY_LEVEL.get(levelId) ?? [])]);
}

export function permittedThroughLevelFor(levelId) {
  assertLevelId(levelId);
  return [...IDS_BY_LEVEL.keys()]
    .filter((unlockLevel) => unlockLevel <= levelId)
    .at(-1);
}

function mergeRuleRecords(current, additions) {
  additions.forEach((addition) => {
    const index = current.findIndex(({ id }) => id === addition.id);
    if (index === -1) {
      current.push(cloneJson(addition));
    } else {
      current[index] = cloneJson(addition);
    }
  });
}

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
      profile.importForms.push(cloneJson(form));
    }
  });
  Object.entries(additions.callArgCounts ?? {}).forEach(([name, counts]) => {
    profile.callArgCounts[name] = [...counts];
  });
  mergeRuleRecords(profile.callRules, additions.callRules ?? []);
  mergeRuleRecords(profile.augAssignRules, additions.augAssignRules ?? []);
  if (additions.rangeArgCounts?.length) {
    profile.rangeArgCounts = [...additions.rangeArgCounts];
  }
}

const PROFILE_CACHE = new Map();

function buildProfile(levelId) {
  assertLevelId(levelId);
  const profile = {
    calls: [],
    operators: [],
    assignments: [],
    statements: [],
    methods: [],
    literals: [],
    exceptions: [],
    names: [],
    sourceFeatures: [],
    imports: {},
    importForms: [],
    importFormKeys: new Set(),
    callArgCounts: {},
    callRules: [],
    augAssignRules: [],
    rangeArgCounts: [],
  };

  conceptMilestones
    .filter(({ unlockLevel }) => unlockLevel <= levelId)
    .forEach(({ additions }) => mergeProfile(profile, additions));
  [...APPLICATION_FEATURES]
    .filter(([unlockLevel]) => unlockLevel <= levelId)
    .forEach(([, features]) =>
      mergeProfile(profile, { sourceFeatures: features }),
    );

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
    callRules: profile.callRules,
    augAssignRules: profile.augAssignRules,
    rangeArgCounts: profile.rangeArgCounts,
    sourceFeatures: profile.sourceFeatures,
    deniedNames: [...DENIED_NAMES],
  });
}

export function profileFor(levelId) {
  assertLevelId(levelId);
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
  introducedConceptsForLevel,
  knownConceptIds,
  permittedThroughLevelFor,
  profileFor,
  resetConceptProfilesForTests,
};
