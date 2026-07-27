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
        { kind: "call", name: "print" },
        { kind: "call", name: "str" },
      ],
      forbid: [],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "stdoutExact", value: "Hello, Python!" },
          { type: "inputsConsumed", count: 0 },
        ],
      },
    ],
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
        { kind: "call", name: "print" },
        { kind: "operator", node: "Mult" },
        { kind: "operator", node: "Add" },
      ],
      forbid: [
        { kind: "call", name: "str" },
      ],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "stdoutExact", value: "17" },
          { type: "inputsConsumed", count: 0 },
        ],
      },
    ],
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
        { kind: "statement", node: "Assign" },
        { kind: "assignment", target: "Name" },
        { kind: "node", node: "Name" },
      ],
      forbid: [],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "stdoutExact", value: "north" },
          { type: "inputsConsumed", count: 0 },
        ],
      },
    ],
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
        { kind: "call", name: "JoinedStr" },
        { kind: "formattedValue" },
        { kind: "call", name: "print" },
      ],
      forbid: [
        { kind: "call", name: "str" },
      ],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "stdoutExact", value: "Mira is the navigator" },
          { type: "inputsConsumed", count: 0 },
        ],
      },
    ],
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
        { kind: "assignment", target: "level" },
        { kind: "assignment", target: "place" },
        { kind: "statement", node: "For" },
        { kind: "call", name: "Mult" },
      ],
      forbid: [],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "stdoutExact", value: "Hero: Nova\nLevel 6 at Base Camp" },
          { type: "inputsConsumed", count: 0 },
        ],
      },
    ],
  },
];
