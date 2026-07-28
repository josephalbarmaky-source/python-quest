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

export const validations = [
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
