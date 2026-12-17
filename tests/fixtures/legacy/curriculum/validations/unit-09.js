const stdoutCase = (id, visibility, stdout, assertions = []) => ({
  id,
  visibility,
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: stdout },
    { type: "inputsConsumed", count: 0 },
    ...assertions,
  ],
});

export const validations = [
  {
    id: "level-41",
    policy: {
      permittedThroughLevel: 41,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "class", name: "Beacon" },
        { kind: "call", name: "Beacon", argCount: 0, min: 1, max: 1 },
        { kind: "assignment", target: "beacon", valueNode: "Call" },
      ],
      forbid: [],
    },
    cases: [
      stdoutCase("visible", "visible", "Beacon ready", [
        {
          type: "classScenario",
          className: "Beacon",
          args: [],
          steps: [],
          returns: [],
          attributes: [],
        },
      ]),
    ],
  },
  {
    id: "level-42",
    policy: {
      permittedThroughLevel: 42,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "class", name: "Explorer", methods: ["__init__"] },
        {
          kind: "function",
          name: "__init__",
          parameters: ["self", "name"],
          defaults: [],
        },
        { kind: "assignment", target: "self.name" },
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
          { type: "stdoutExact", value: "Mira" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Mira"],
            steps: [
              { op: "inspectAttribute", attribute: "name", bind: "name" },
            ],
            returns: [{ actual: { ref: "name" }, value: "Mira" }],
            attributes: [],
          },
        ],
      },
      {
        id: "hidden-ada",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Ada"],
            steps: [
              { op: "inspectAttribute", attribute: "name", bind: "name" },
            ],
            returns: [{ actual: { ref: "name" }, value: "Ada" }],
            attributes: [],
          },
        ],
      },
      {
        id: "hidden-sol",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Sol"],
            steps: [
              { op: "inspectAttribute", attribute: "name", bind: "name" },
            ],
            returns: [{ actual: { ref: "name" }, value: "Sol" }],
            attributes: [],
          },
        ],
      },
    ],
  },
  {
    id: "level-43",
    policy: {
      permittedThroughLevel: 43,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "class", name: "Explorer", methods: ["__init__", "introduce"] },
        {
          kind: "function",
          name: "__init__",
          parameters: ["self", "name"],
          defaults: [],
        },
        {
          kind: "function",
          name: "introduce",
          parameters: ["self"],
          defaults: [],
        },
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
          { type: "stdoutExact", value: "I am Mira" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Mira"],
            steps: [
              { op: "call", method: "introduce", args: [], bind: "message" },
            ],
            returns: [{ actual: { ref: "message" }, value: "I am Mira" }],
            attributes: [],
          },
        ],
      },
      {
        id: "hidden-ada",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Ada"],
            steps: [
              { op: "call", method: "introduce", args: [], bind: "message" },
            ],
            returns: [{ actual: { ref: "message" }, value: "I am Ada" }],
            attributes: [],
          },
        ],
      },
      {
        id: "hidden-bo",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Explorer",
            args: ["Bo"],
            steps: [
              { op: "call", method: "introduce", args: [], bind: "message" },
            ],
            returns: [{ actual: { ref: "message" }, value: "I am Bo" }],
            attributes: [],
          },
        ],
      },
    ],
  },
  {
    id: "level-44",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "class",
          name: "Counter",
          methods: ["__init__", "add", "total"],
        },
        { kind: "operator", node: "AugAssign", operator: "Add" },
      ],
      forbid: [],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [
          { op: "construct", className: "Counter", args: [], bind: "counter" },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "add",
            args: [2],
            bind: "first",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "add",
            args: [3],
            bind: "second",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "total",
            args: [],
            bind: "visibleTotal",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "5" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "Counter",
            args: [],
            steps: [
              { op: "call", method: "add", args: [2], bind: "scenarioFirst" },
              { op: "call", method: "add", args: [3], bind: "scenarioSecond" },
              { op: "call", method: "total", args: [], bind: "scenarioTotal" },
            ],
            returns: [{ actual: { ref: "scenarioTotal" }, value: 5 }],
            attributes: [],
          },
          { type: "bindingValue", actual: { ref: "visibleTotal" }, value: 5 },
        ],
      },
      {
        id: "hidden-independent",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          { op: "construct", className: "Counter", args: [], bind: "left" },
          {
            op: "callMethod",
            target: { ref: "left" },
            method: "add",
            args: [1],
          },
          {
            op: "callMethod",
            target: { ref: "left" },
            method: "total",
            args: [],
            bind: "left_total",
          },
          { op: "construct", className: "Counter", args: [], bind: "right" },
          {
            op: "callMethod",
            target: { ref: "right" },
            method: "add",
            args: [4],
          },
          {
            op: "callMethod",
            target: { ref: "right" },
            method: "add",
            args: [6],
          },
          {
            op: "callMethod",
            target: { ref: "right" },
            method: "total",
            args: [],
            bind: "right_total",
          },
        ],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "left_total" }, value: 1 },
          { type: "bindingValue", actual: { ref: "right_total" }, value: 10 },
        ],
      },
    ],
  },
  {
    id: "level-45",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        {
          kind: "class",
          name: "QuestPack",
          methods: ["__init__", "add", "total"],
        },
        {
          kind: "relationship",
          type: "dictionaryIteration",
          dictionary: "self.inventory",
          mode: "keys",
          targets: ["item"],
          valueLookup: "self.inventory[item]",
          printTemplate: "item={self.inventory[item]}",
        },
      ],
      forbid: [
        {
          kind: "call",
          receiver: "self.inventory",
          name: "values",
          min: 0,
          max: 0,
          argCount: 0,
        },
        {
          kind: "assignment",
          target: "QuestPack.inventory",
          valueNode: "Dict",
        },
      ],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 2],
            bind: "first",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["rope", 1],
            bind: "second",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 3],
            bind: "third",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "total",
            args: [],
            bind: "total",
          },
          {
            op: "snapshot",
            target: { ref: "pack.inventory" },
            bind: "inventory",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "5\n6" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "classScenario",
            className: "QuestPack",
            args: [],
            steps: [
              {
                op: "call",
                method: "add",
                args: ["water", 2],
                bind: "scenarioFirst",
              },
              {
                op: "call",
                method: "add",
                args: ["rope", 1],
                bind: "scenarioSecond",
              },
              {
                op: "call",
                method: "add",
                args: ["water", 3],
                bind: "scenarioThird",
              },
              { op: "call", method: "total", args: [], bind: "scenarioTotal" },
              {
                op: "inspectAttribute",
                attribute: "inventory",
                bind: "inventoryFromScenario",
              },
            ],
            returns: [{ actual: { ref: "scenarioTotal" }, value: 6 }],
            attributes: [
              {
                actual: { ref: "inventoryFromScenario" },
                value: { water: 5, rope: 1 },
              },
            ],
          },
          {
            type: "bindingValue",
            actual: { ref: "inventory" },
            value: { water: 5, rope: 1 },
          },
        ],
      },
      {
        id: "hidden-duplicate",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 2],
            bind: "first",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 3],
            bind: "second",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "total",
            args: [],
            bind: "total",
          },
        ],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "total" }, value: 5 },
          {
            type: "namespaceValue",
            path: "pack.inventory",
            value: { water: 5 },
          },
        ],
      },
      {
        id: "hidden-independent",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          { op: "construct", className: "QuestPack", args: [], bind: "first" },
          {
            op: "callMethod",
            target: { ref: "first" },
            method: "add",
            args: ["water", 2],
            bind: "firstCall",
          },
          {
            op: "callMethod",
            target: { ref: "first" },
            method: "add",
            args: ["rope", 1],
            bind: "firstSecondCall",
          },
          {
            op: "callMethod",
            target: { ref: "first" },
            method: "total",
            args: [],
            bind: "firstTotal",
          },
          {
            op: "snapshot",
            target: { ref: "first.inventory" },
            bind: "firstInventory",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "second" },
          {
            op: "callMethod",
            target: { ref: "second" },
            method: "add",
            args: ["water", 3],
            bind: "secondCall",
          },
          {
            op: "callMethod",
            target: { ref: "second" },
            method: "total",
            args: [],
            bind: "secondTotal",
          },
          {
            op: "snapshot",
            target: { ref: "second.inventory" },
            bind: "secondInventory",
          },
        ],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "firstTotal" }, value: 3 },
          { type: "bindingValue", actual: { ref: "secondTotal" }, value: 3 },
          {
            type: "bindingValue",
            actual: { ref: "firstInventory" },
            value: { water: 2, rope: 1 },
          },
          {
            type: "bindingValue",
            actual: { ref: "secondInventory" },
            value: { water: 3 },
          },
        ],
      },
    ],
  },
];

export default validations;
