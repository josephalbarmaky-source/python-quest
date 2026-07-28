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

export const validations = [
  {
    id: "level-01",
    policy: {
      permittedThroughLevel: 1,
      allowedImports: [],
      fileAccess: false,
    },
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
    policy: {
      permittedThroughLevel: 2,
      allowedImports: [],
      fileAccess: false,
    },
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
      ],
      forbid: [],
    },
    cases: [visibleCase("17")],
  },
  {
    id: "level-03",
    policy: {
      permittedThroughLevel: 3,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "direction" },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
        { kind: "relationship", type: "printUsesName", name: "direction" },
      ],
      forbid: [],
    },
    cases: [visibleCase("north")],
  },
  {
    id: "level-04",
    policy: {
      permittedThroughLevel: 4,
      allowedImports: [],
      fileAccess: false,
    },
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
          type: "joinedStrContainsNames",
          call: "print",
          names: ["name", "role"],
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("Mira is the navigator")],
  },
  {
    id: "level-05",
    policy: {
      permittedThroughLevel: 5,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "hero" },
        { kind: "assignment", target: "level", valueNode: "BinOp" },
        { kind: "assignment", target: "place" },
        {
          kind: "relationship",
          type: "assignmentUsesOperator",
          target: "level",
          node: "BinOp",
          operator: "Mult",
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
          type: "joinedStrContainsNames",
          call: "print",
          names: ["hero", "level", "place"],
        },
      ],
      forbid: [],
    },
    cases: [visibleCase("Hero: Nova\nLevel 6 at Base Camp")],
  },
];
