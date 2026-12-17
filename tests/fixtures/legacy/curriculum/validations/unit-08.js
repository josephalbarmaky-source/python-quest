const stdoutCase = (id, visibility, stdout) => ({
  id,
  visibility,
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
  ],
});

const referenceCallCase = (id, functionName, args, reference) => ({
  id,
  visibility: "hidden",
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    {
      type: "callReturn",
      function: functionName,
      args,
      reference,
    },
  ],
});

const callCase = (id, functionName, args, value) => ({
  id,
  visibility: "hidden",
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [{ type: "callReturn", function: functionName, args, value }],
});

export const validations = [
  {
    id: "level-36",
    policy: {
      permittedThroughLevel: 36,
      allowedImports: ["math"],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "import", module: "math" },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "module",
          receiver: "math",
          name: "sqrt",
          arguments: [{ kind: "literal", value: 81 }],
          destination: "print",
        },
      ],
      forbid: [],
    },
    cases: [stdoutCase("visible", "visible", "9.0")],
  },
  {
    id: "level-37",
    policy: {
      permittedThroughLevel: 37,
      allowedImports: ["math"],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "import",
          module: "math",
        },
        {
          kind: "function",
          name: "tiles_needed",
          parameters: ["area", "per_box"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "function",
          function: "tiles_needed",
          receiver: "math",
          name: "ceil",
          arguments: [
            {
              kind: "binOp",
              operator: "Div",
              left: { kind: "name", name: "area" },
              right: { kind: "name", name: "per_box" },
            },
          ],
          destination: "return",
        },
      ],
      forbid: [],
    },
    cases: [
      stdoutCase("visible", "visible", "3"),
      callCase("hidden-exact", "tiles_needed", [8, 4], 2),
      callCase("hidden-small", "tiles_needed", [1, 6], 1),
      callCase("hidden-remainder", "tiles_needed", [13, 5], 3),
    ],
  },
  {
    id: "level-38",
    policy: {
      permittedThroughLevel: 38,
      allowedImports: ["random"],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "import", module: "random" },
        {
          kind: "function",
          name: "roll",
          parameters: ["seed_value"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "function",
          function: "roll",
          receiver: "random",
          name: "randint",
          arguments: [
            { kind: "literal", value: 1 },
            { kind: "literal", value: 6 },
          ],
          destination: "return",
        },
        {
          kind: "relationship",
          type: "orderedQualifiedCalls",
          function: "roll",
          before: {
            receiver: "random",
            name: "seed",
            arguments: [{ kind: "name", name: "seed_value" }],
          },
          after: {
            receiver: "random",
            name: "randint",
            arguments: [
              { kind: "literal", value: 1 },
              { kind: "literal", value: 6 },
            ],
          },
        },
      ],
      forbid: [],
    },
    cases: [
      stdoutCase("visible", "visible", "2"),
      referenceCallCase("hidden-seed-one", "roll", [1], "seededRandint"),
      referenceCallCase("hidden-seed-nine", "roll", [9], "seededRandint"),
    ],
  },
  {
    id: "level-39",
    policy: {
      permittedThroughLevel: 39,
      allowedImports: ["statistics"],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "import",
          module: "statistics",
          name: "mean",
          alias: "average",
        },
        {
          kind: "function",
          name: "average_score",
          parameters: ["values"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "function",
          function: "average_score",
          receiver: null,
          name: "average",
          arguments: [{ kind: "name", name: "values" }],
          destination: "return",
        },
      ],
      forbid: [],
    },
    cases: [
      stdoutCase("visible", "visible", "6"),
      callCase("hidden-pair", "average_score", [[2, 4]], 3),
      callCase("hidden-single", "average_score", [[10]], 10),
      callCase("hidden-three", "average_score", [[1, 2, 6]], 3),
    ],
  },
  {
    id: "level-40",
    policy: {
      permittedThroughLevel: 39,
      allowedImports: ["math", "random", "statistics"],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "import", module: "math" },
        { kind: "import", module: "random" },
        { kind: "import", module: "statistics", name: "mean" },
        {
          kind: "function",
          name: "forecast",
          parameters: ["values", "seed"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "function",
          function: "forecast",
          receiver: "math",
          name: "ceil",
          arguments: [
            {
              kind: "call",
              receiver: null,
              name: "mean",
              arguments: [{ kind: "name", name: "values" }],
            },
          ],
          destination: "assignment",
          target: "rounded_average",
        },
        {
          kind: "relationship",
          type: "qualifiedCallDestination",
          scope: "function",
          function: "forecast",
          receiver: "random",
          name: "randint",
          arguments: [
            { kind: "literal", value: 0 },
            {
              kind: "binOp",
              operator: "Sub",
              left: { kind: "len", name: "values" },
              right: { kind: "literal", value: 1 },
            },
          ],
          destination: "assignment",
          target: "index",
        },
        {
          kind: "relationship",
          type: "orderedQualifiedCalls",
          function: "forecast",
          before: {
            receiver: "random",
            name: "seed",
            arguments: [{ kind: "name", name: "seed" }],
          },
          after: {
            receiver: "random",
            name: "randint",
            arguments: [
              { kind: "literal", value: 0 },
              {
                kind: "binOp",
                operator: "Sub",
                left: { kind: "len", name: "values" },
                right: { kind: "literal", value: 1 },
              },
            ],
          },
        },
        {
          kind: "relationship",
          type: "indexedTupleReturn",
          function: "forecast",
          collection: "values",
          index: "index",
          selected: "chosen_value",
          elements: ["rounded_average", "chosen_value"],
        },
      ],
      forbid: [],
    },
    cases: [
      stdoutCase("visible", "visible", "6\n2"),
      referenceCallCase(
        "hidden-first-forecast",
        "forecast",
        [[1, 1, 8], 2],
        "ceilMeanAndSeededIndex",
      ),
      referenceCallCase(
        "hidden-second-forecast",
        "forecast",
        [[4, 6], 9],
        "ceilMeanAndSeededIndex",
      ),
    ],
  },
];

export default validations;
