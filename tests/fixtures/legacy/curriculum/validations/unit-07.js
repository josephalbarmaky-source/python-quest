const inputCase = (id, visibility, input, stdout) => ({
  id,
  visibility,
  inputs: [input],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 1 },
  ],
});

const fileStdoutCase = (
  id,
  visibility,
  seedFiles,
  stdout,
  assertions = [],
) => ({
  id,
  visibility,
  inputs: [],
  seedFiles,
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
    ...assertions,
  ],
});

export const validations = [
  {
    id: "level-31",
    policy: {
      permittedThroughLevel: 31,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "module",
          exception: "ZeroDivisionError",
          protectedKind: "operator",
          protectedNode: "BinOp",
          protectedOperator: "Div",
          allowProtectedOutside: false,
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", "0", "Cannot divide"),
      inputCase("hidden-normal-two", "hidden", "2", "5.0"),
      inputCase("hidden-normal-five", "hidden", "5", "2.0"),
    ],
  },
  {
    id: "level-32",
    policy: {
      permittedThroughLevel: 32,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "to_number",
          parameters: ["text"],
          defaults: [],
        },
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "function",
          function: "to_number",
          exception: "ValueError",
          protectedKind: "call",
          protectedCall: "int",
          protectedArgumentNames: ["text"],
          allowProtectedOutside: false,
          tryReturns: true,
          handlerReturns: true,
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase("visible", "visible", {}, "12\n-1"),
      {
        id: "hidden-seven",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "callReturn", function: "to_number", args: ["7"], value: 7 },
        ],
      },
      {
        id: "hidden-oops",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "callReturn",
            function: "to_number",
            args: ["oops"],
            value: -1,
          },
        ],
      },
      {
        id: "hidden-negative",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          {
            type: "callReturn",
            function: "to_number",
            args: ["-3"],
            value: -3,
          },
        ],
      },
    ],
  },
  {
    id: "level-33",
    policy: {
      permittedThroughLevel: 33,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "withOpen",
          scope: "module",
          pathKind: "literal",
          path: "route.txt",
          mode: "write",
          bodyOperation: "write",
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase("visible", "visible", {}, "saved", [
        { type: "fileExact", path: "route.txt", value: "north\neast\ncamp\n" },
        { type: "fileCountAtMost", count: 1 },
      ]),
    ],
  },
  {
    id: "level-34",
    policy: {
      permittedThroughLevel: 34,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "relationship",
          type: "withOpenLineAccumulator",
          scope: "module",
          pathKind: "literal",
          path: "scores.txt",
          lineTarget: "line",
          stripMethod: "strip",
          convertCall: "int",
          accumulator: "total",
          operator: "Add",
          printAfter: true,
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase("visible", "visible", { "scores.txt": "4\n7\n" }, "11"),
      fileStdoutCase(
        "hidden-three-lines",
        "hidden",
        { "scores.txt": "1\n2\n3\n" },
        "6",
      ),
      fileStdoutCase(
        "hidden-one-line",
        "hidden",
        { "scores.txt": "10\n" },
        "10",
      ),
    ],
  },
  {
    id: "level-35",
    policy: {
      permittedThroughLevel: 34,
      allowedImports: [],
      fileAccess: true,
    },
    source: {
      require: [
        {
          kind: "function",
          name: "store_score",
          parameters: ["text", "filename"],
          defaults: ["score.txt"],
        },
        {
          kind: "relationship",
          type: "targetedTryExcept",
          scope: "function",
          function: "store_score",
          exception: "ValueError",
          protectedKind: "call",
          protectedCall: "int",
          protectedArgumentNames: ["text"],
          allowProtectedOutside: false,
          handlerReturns: true,
        },
        {
          kind: "relationship",
          type: "guardedReturnBeforeWithOpen",
          function: "store_score",
          name: "score",
          operator: "Lt",
          value: 0,
          returnValue: "invalid",
          pathName: "filename",
          beforeModes: ["write", "read"],
        },
        {
          kind: "relationship",
          type: "withOpen",
          scope: "function",
          function: "store_score",
          pathKind: "name",
          path: "filename",
          mode: "write",
          bodyOperation: "write",
        },
        {
          kind: "relationship",
          type: "withOpenReadReturn",
          scope: "function",
          function: "store_score",
          pathKind: "name",
          path: "filename",
          method: "read",
          template: "saved: {content}",
        },
      ],
      forbid: [],
    },
    cases: [
      fileStdoutCase("visible", "visible", {}, "saved: 12", [
        { type: "fileExact", path: "score.txt", value: "12" },
      ]),
      {
        id: "hidden-seven",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["7"],
            bind: "result",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "result" },
            value: "saved: 7",
          },
          { type: "fileExact", path: "score.txt", value: "7" },
        ],
      },
      {
        id: "hidden-oops",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["oops"],
            bind: "defaultResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["oops", "invalid-score.txt"],
            bind: "customResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "defaultResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "customResult" },
            value: "invalid",
          },
          { type: "fileExact", path: "score.txt", value: "12" },
          { type: "fileAbsent", path: "invalid-score.txt" },
        ],
      },
      {
        id: "hidden-negative",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["-1"],
            bind: "defaultResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["-1", "negative-score.txt"],
            bind: "customResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "defaultResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "customResult" },
            value: "invalid",
          },
          { type: "fileExact", path: "score.txt", value: "12" },
          { type: "fileAbsent", path: "negative-score.txt" },
        ],
      },
      {
        id: "hidden-negative-two-eight",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["-2", "negative-two.txt"],
            bind: "negativeTwoResult",
          },
          {
            op: "callFunction",
            function: "store_score",
            args: ["-8", "negative-eight.txt"],
            bind: "negativeEightResult",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "negativeTwoResult" },
            value: "invalid",
          },
          {
            type: "bindingValue",
            actual: { ref: "negativeEightResult" },
            value: "invalid",
          },
          { type: "fileAbsent", path: "negative-two.txt" },
          { type: "fileAbsent", path: "negative-eight.txt" },
        ],
      },
      {
        id: "hidden-custom-file",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "store_score",
            args: ["9", "camp-score.txt"],
            bind: "result",
          },
        ],
        assertions: [
          {
            type: "bindingValue",
            actual: { ref: "result" },
            value: "saved: 9",
          },
          { type: "fileExact", path: "camp-score.txt", value: "9" },
        ],
      },
    ],
  },
];
