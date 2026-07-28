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

const literal = (value) => ({ kind: "literal", value });
const name = (identifier) => ({ kind: "name", name: identifier });

export const validations = [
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
              key: literal("name"),
              value: literal("Mira"),
            },
            {
              key: literal("coins"),
              value: literal(4),
            },
          ],
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", [], "Mira\n4"),
    ],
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
              key: literal("name"),
              value: literal("Mira"),
            },
            {
              key: literal("coins"),
              value: literal(4),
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
      inputCase("visible", "visible", ["3"], "name=Mira\ncoins=7"),
      inputCase("hidden-zero", "hidden", ["0"], "name=Mira\ncoins=4"),
      inputCase("hidden-six", "hidden", ["6"], "name=Mira\ncoins=10"),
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
          elements: [name("first"), name("second")],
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
      inputCase("visible", "visible", ["3", "8"], "11"),
      inputCase("hidden-zero-five", "hidden", ["0", "5"], "5"),
      inputCase("hidden-negative", "hidden", ["-2", "7"], "5"),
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
          elements: [name("first"), name("second"), name("third")],
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        { kind: "operator", node: "Compare", operator: "In" },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase(
        "visible",
        "visible",
        ["blue", "red", "blue"],
        "2\nTrue",
      ),
      inputCase(
        "hidden-no-blue",
        "hidden",
        ["red", "green", "red"],
        "2\nFalse",
      ),
      inputCase(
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
              key: literal("name"),
              value: name("name"),
            },
            {
              key: literal("visits"),
              value: literal(1),
            },
          ],
        },
        { kind: "assignment", target: "position", valueNode: "Tuple" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "position",
          collection: "Tuple",
          elements: [literal(3), literal(4)],
        },
        { kind: "assignment", target: "roles", valueNode: "Set" },
        {
          kind: "relationship",
          type: "literalCollectionAssignment",
          target: "roles",
          collection: "Set",
          elements: [
            literal("guide"),
            name("first_role"),
            name("second_role"),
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
      inputCase(
        "visible",
        "visible",
        ["Mira", "guide", "scout"],
        "name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      ),
      inputCase(
        "hidden-duplicate-cook",
        "hidden",
        ["Ari", "cook", "cook"],
        "name: Ari\nvisits: 2\nCoordinate total: 7\nUnique roles: 2",
      ),
      inputCase(
        "hidden-all-guide",
        "hidden",
        ["Bo", "guide", "guide"],
        "name: Bo\nvisits: 2\nCoordinate total: 7\nUnique roles: 1",
      ),
    ],
  },
];
