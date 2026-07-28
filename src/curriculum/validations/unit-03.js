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
    cases: [
      inputCase("visible", "visible", [], "2\n5\n8\n11"),
    ],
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
