const stdoutCase = (id, visibility, assertions = []) => ({
  id,
  visibility,
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [
    { type: "stdoutExact", value: "" },
    { type: "inputsConsumed", count: 0 },
    ...assertions,
  ],
});

const functionCallCase = (id, functionName, args, value) => ({
  id,
  visibility: "hidden",
  inputs: [],
  seedFiles: {},
  setup: [{ op: "callFunction", function: functionName, args, bind: "value" }],
  assertions: [
    { type: "stdoutExact", value: "" },
    { type: "inputsConsumed", count: 0 },
    { type: "bindingValue", actual: { ref: "value" }, value },
  ],
});

const STANDARD_REPORT = "Quest Pack\nwater: 5\nrope: 1\nTotal: 6\nDays: 2\n";

const PARSE_QUANTITY_REQUIREMENTS = [
  {
    kind: "function",
    name: "parse_quantity",
    parameters: ["text"],
    defaults: [],
  },
  {
    kind: "relationship",
    type: "targetedTryExcept",
    scope: "function",
    function: "parse_quantity",
    exception: "ValueError",
    protectedKind: "call",
    protectedCall: "int",
    protectedArgumentNames: ["text"],
    allowProtectedOutside: false,
    tryReturns: true,
    handlerReturns: true,
  },
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "parse_quantity",
    node: "Return",
    min: 1,
  },
];

const QUEST_PACK_REQUIREMENTS = [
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
];

const LOAD_ENTRIES_REQUIREMENTS = [
  {
    kind: "function",
    name: "load_entries",
    parameters: ["pack", "entries"],
    defaults: [],
  },
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "load_entries",
    node: "Call",
    name: "parse_quantity",
    min: 1,
  },
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "load_entries",
    node: "Call",
    name: "add",
    min: 1,
  },
];

const REPORT_REQUIREMENTS = [
  { kind: "import", module: "math" },
  {
    kind: "function",
    name: "save_report",
    parameters: ["pack", "filename"],
    defaults: ["pack_report.txt"],
  },
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "save_report",
    node: "Call",
    name: "open",
    min: 1,
  },
  { kind: "call", name: "ceil", min: 1 },
  {
    kind: "relationship",
    type: "dictionaryIteration",
    dictionary: "pack.inventory",
    mode: "items",
    targets: ["item", "quantity"],
    printTemplate: "{item}: {quantity}",
  },
  {
    kind: "relationship",
    type: "withOpen",
    scope: "function",
    function: "save_report",
    pathKind: "name",
    path: "filename",
    mode: "write",
    bodyOperation: "write",
  },
];

const NO_CONSTRUCTOR_PRINT = [
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "__init__",
    node: "Call",
    name: "print",
    min: 1,
  },
];

const NO_LOAD_ENTRIES_PRINT = [
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "load_entries",
    node: "Call",
    name: "print",
    min: 1,
  },
];

const NO_REPORT_PRINT = [
  {
    kind: "relationship",
    type: "scopedNode",
    scope: "function",
    function: "save_report",
    node: "Call",
    name: "print",
    min: 1,
  },
];

export const validations = [
  {
    id: "level-46",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: PARSE_QUANTITY_REQUIREMENTS,
      forbid: [],
    },
    cases: [
      {
        ...stdoutCase("visible", "visible", [
          { type: "bindingValue", actual: { ref: "parsedThree" }, value: 3 },
          { type: "bindingValue", actual: { ref: "parsedBad" }, value: 0 },
        ]),
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["3"],
            bind: "parsedThree",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["bad"],
            bind: "parsedBad",
          },
        ],
      },
      functionCallCase("hidden-one", "parse_quantity", ["1"], 1),
      functionCallCase("hidden-twelve", "parse_quantity", ["12"], 12),
      functionCallCase("hidden-zero", "parse_quantity", ["0"], 0),
      functionCallCase("hidden-negative", "parse_quantity", ["-4"], 0),
      functionCallCase("hidden-two", "parse_quantity", ["two"], 0),
    ],
  },
  {
    id: "level-47",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [...PARSE_QUANTITY_REQUIREMENTS, ...QUEST_PACK_REQUIREMENTS],
      forbid: NO_CONSTRUCTOR_PRINT,
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["3"],
            bind: "parsedThree",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["bad"],
            bind: "parsedBad",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 2],
            bind: "addWater",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["rope", 1],
            bind: "addRope",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 3],
            bind: "addWaterThree",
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
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedThree" }, value: 3 },
          { type: "bindingValue", actual: { ref: "parsedBad" }, value: 0 },
          { type: "bindingValue", actual: { ref: "total" }, value: 6 },
          {
            type: "namespaceValue",
            path: "pack.inventory",
            value: { water: 5, rope: 1 },
          },
          {
            type: "bindingValue",
            actual: { ref: "inventory" },
            value: { water: 5, rope: 1 },
          },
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
        ],
      },
      {
        id: "hidden-duplicate",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["1"],
            bind: "parsedOne",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["12"],
            bind: "parsedTwelve",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 2],
            bind: "firstAdd",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "add",
            args: ["water", 3],
            bind: "secondAdd",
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
          { type: "bindingValue", actual: { ref: "parsedOne" }, value: 1 },
          { type: "bindingValue", actual: { ref: "parsedTwelve" }, value: 12 },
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
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["0"],
            bind: "parsedZero",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["-4"],
            bind: "parsedNegative",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["two"],
            bind: "parsedTwo",
          },
          {
            op: "construct",
            className: "QuestPack",
            args: [],
            bind: "firstPack",
          },
          {
            op: "construct",
            className: "QuestPack",
            args: [],
            bind: "secondPack",
          },
          {
            op: "callMethod",
            target: { ref: "firstPack" },
            method: "add",
            args: ["water", 2],
            bind: "firstAdd",
          },
          {
            op: "callMethod",
            target: { ref: "firstPack" },
            method: "add",
            args: ["rope", 1],
            bind: "firstAddSecond",
          },
          {
            op: "callMethod",
            target: { ref: "firstPack" },
            method: "total",
            args: [],
            bind: "firstTotal",
          },
          {
            op: "snapshot",
            target: { ref: "firstPack.inventory" },
            bind: "firstInventory",
          },
          {
            op: "callMethod",
            target: { ref: "secondPack" },
            method: "add",
            args: ["water", 3],
            bind: "secondAdd",
          },
          {
            op: "callMethod",
            target: { ref: "secondPack" },
            method: "total",
            args: [],
            bind: "secondTotal",
          },
          {
            op: "snapshot",
            target: { ref: "secondPack.inventory" },
            bind: "secondInventory",
          },
        ],
        assertions: [
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedZero" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedNegative" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedTwo" }, value: 0 },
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
  {
    id: "level-48",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        ...PARSE_QUANTITY_REQUIREMENTS,
        ...QUEST_PACK_REQUIREMENTS,
        ...LOAD_ENTRIES_REQUIREMENTS,
      ],
      forbid: [...NO_CONSTRUCTOR_PRINT, ...NO_LOAD_ENTRIES_PRINT],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["3"],
            bind: "parsedThree",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["bad"],
            bind: "parsedBad",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["rope", "1"],
              ["water", "3"],
            ],
            bind: "entries",
          },
          { op: "snapshot", target: { ref: "entries" }, bind: "entriesBefore" },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "result",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "total",
            args: [],
            bind: "total",
          },
          { op: "snapshot", target: { ref: "entries" }, bind: "entriesAfter" },
          {
            op: "snapshot",
            target: { ref: "pack.inventory" },
            bind: "inventory",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedThree" }, value: 3 },
          { type: "bindingValue", actual: { ref: "parsedBad" }, value: 0 },
          {
            type: "sameIdentity",
            left: { ref: "result" },
            right: { ref: "pack" },
          },
          { type: "bindingValue", actual: { ref: "total" }, value: 6 },
          {
            type: "namespaceValue",
            path: "pack.inventory",
            value: { water: 5, rope: 1 },
          },
          {
            type: "bindingValue",
            actual: { ref: "inventory" },
            value: { water: 5, rope: 1 },
          },
          {
            type: "notMutated",
            actual: { ref: "entriesAfter" },
            before: { ref: "entriesBefore" },
          },
        ],
      },
      {
        id: "hidden-invalid-rows",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["1"],
            bind: "parsedOne",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["12"],
            bind: "parsedTwelve",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["berries", "bad"],
              ["rope", "0"],
              ["water", "-4"],
              ["rope", "3"],
              ["berries", "two"],
            ],
            bind: "entries",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "result",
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
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedOne" }, value: 1 },
          { type: "bindingValue", actual: { ref: "parsedTwelve" }, value: 12 },
          {
            type: "sameIdentity",
            left: { ref: "result" },
            right: { ref: "pack" },
          },
          { type: "bindingValue", actual: { ref: "total" }, value: 5 },
          {
            type: "namespaceValue",
            path: "pack.inventory",
            value: { water: 2, rope: 3 },
          },
        ],
      },
      {
        id: "hidden-independent-calls",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["0"],
            bind: "parsedZero",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["-4"],
            bind: "parsedNegative",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["two"],
            bind: "parsedTwo",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["water", "1"],
            ],
            bind: "entries",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "resultOne",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "total",
            args: [],
            bind: "totalOne",
          },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, [["water", "3"]]],
            bind: "resultTwo",
          },
          {
            op: "callMethod",
            target: { ref: "pack" },
            method: "total",
            args: [],
            bind: "totalTwo",
          },
          {
            op: "snapshot",
            target: { ref: "pack.inventory" },
            bind: "inventory",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedZero" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedNegative" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedTwo" }, value: 0 },
          {
            type: "sameIdentity",
            left: { ref: "resultOne" },
            right: { ref: "pack" },
          },
          {
            type: "sameIdentity",
            left: { ref: "resultTwo" },
            right: { ref: "pack" },
          },
          { type: "bindingValue", actual: { ref: "totalOne" }, value: 3 },
          { type: "bindingValue", actual: { ref: "totalTwo" }, value: 6 },
          {
            type: "namespaceValue",
            path: "pack.inventory",
            value: { water: 6 },
          },
          {
            type: "bindingValue",
            actual: { ref: "inventory" },
            value: { water: 6 },
          },
        ],
      },
    ],
  },
  {
    id: "level-49",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: ["math"],
      fileAccess: true,
    },
    source: {
      require: [
        ...PARSE_QUANTITY_REQUIREMENTS,
        ...QUEST_PACK_REQUIREMENTS,
        ...LOAD_ENTRIES_REQUIREMENTS,
        ...REPORT_REQUIREMENTS,
      ],
      forbid: [
        ...NO_CONSTRUCTOR_PRINT,
        ...NO_LOAD_ENTRIES_PRINT,
        ...NO_REPORT_PRINT,
      ],
    },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["3"],
            bind: "parsedThree",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["bad"],
            bind: "parsedBad",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["rope", "1"],
              ["water", "3"],
            ],
            bind: "entries",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "loaded",
          },
          {
            op: "snapshot",
            target: { ref: "pack.inventory" },
            bind: "beforeInventory",
          },
          {
            op: "callFunction",
            function: "save_report",
            args: [{ ref: "pack" }, "pack_report.txt"],
            bind: "saved",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedThree" }, value: 3 },
          { type: "bindingValue", actual: { ref: "parsedBad" }, value: 0 },
          {
            type: "sameIdentity",
            left: { ref: "loaded" },
            right: { ref: "pack" },
          },
          {
            type: "fileExact",
            path: "pack_report.txt",
            value: STANDARD_REPORT,
          },
          {
            type: "notMutated",
            actual: { ref: "beforeInventory" },
            before: { ref: "beforeInventory" },
          },
        ],
      },
      {
        id: "hidden-empty-pack",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["1"],
            bind: "parsedOne",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["12"],
            bind: "parsedTwelve",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "save_report",
            args: [{ ref: "pack" }, "empty-report.txt"],
            bind: "saved",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedOne" }, value: 1 },
          { type: "bindingValue", actual: { ref: "parsedTwelve" }, value: 12 },
          {
            type: "fileExact",
            path: "empty-report.txt",
            value: "Quest Pack\nTotal: 0\nDays: 0\n",
          },
        ],
      },
      {
        id: "hidden-custom-filename",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["0"],
            bind: "parsedZero",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["-4"],
            bind: "parsedNegative",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["two"],
            bind: "parsedTwo",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["water", "3"],
            ],
            bind: "entries",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "loaded",
          },
          {
            op: "callFunction",
            function: "save_report",
            args: [{ ref: "pack" }, "custom-report.txt"],
            bind: "saved",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedZero" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedNegative" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedTwo" }, value: 0 },
          {
            type: "fileExact",
            path: "custom-report.txt",
            value: "Quest Pack\nwater: 5\nTotal: 5\nDays: 2\n",
          },
          {
            type: "sameIdentity",
            left: { ref: "loaded" },
            right: { ref: "pack" },
          },
        ],
      },
      {
        id: "hidden-days-rounding",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "bindValue",
            value: [
              ["water", "4"],
              ["berries", "3"],
            ],
            bind: "entries",
          },
          { op: "construct", className: "QuestPack", args: [], bind: "pack" },
          {
            op: "callFunction",
            function: "load_entries",
            args: [{ ref: "pack" }, { ref: "entries" }],
            bind: "loaded",
          },
          {
            op: "callFunction",
            function: "save_report",
            args: [{ ref: "pack" }, "rounding.txt"],
            bind: "saved",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "fileExact",
            path: "rounding.txt",
            value: "Quest Pack\nwater: 4\nberries: 3\nTotal: 7\nDays: 3\n",
          },
        ],
      },
    ],
  },
  {
    id: "level-50",
    policy: {
      permittedThroughLevel: 44,
      allowedImports: ["math"],
      fileAccess: true,
    },
    source: {
      require: [
        ...PARSE_QUANTITY_REQUIREMENTS,
        ...QUEST_PACK_REQUIREMENTS,
        ...LOAD_ENTRIES_REQUIREMENTS,
        ...REPORT_REQUIREMENTS,
        {
          kind: "function",
          name: "main",
          parameters: ["entries", "filename"],
          defaults: ["pack_report.txt"],
        },
        {
          kind: "relationship",
          type: "callBeforeCall",
          before: "load_entries",
          after: "save_report",
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "main",
          node: "Call",
          name: "QuestPack",
          min: 1,
          max: 1,
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "main",
          node: "Call",
          name: "load_entries",
          min: 1,
        },
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "main",
          node: "Call",
          name: "save_report",
          min: 1,
        },
        {
          kind: "relationship",
          type: "withOpenReadReturn",
          scope: "function",
          function: "main",
          pathKind: "name",
          path: "filename",
          method: "read",
          template: "{content}",
        },
      ],
      forbid: [
        ...NO_CONSTRUCTOR_PRINT,
        ...NO_LOAD_ENTRIES_PRINT,
        ...NO_REPORT_PRINT,
        {
          kind: "relationship",
          type: "scopedNode",
          scope: "function",
          function: "main",
          node: "Call",
          name: "print",
          min: 1,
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
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["3"],
            bind: "parsedThree",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["bad"],
            bind: "parsedBad",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["berries", "bad"],
              ["rope", "1"],
              ["water", "3"],
            ],
            bind: "entries",
          },
          {
            op: "instrumentFunctions",
            names: ["load_entries", "save_report"],
            bind: "trace",
          },
          {
            op: "callFunction",
            function: "main",
            args: [{ ref: "entries" }, "pack_report.txt"],
            bind: "report",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: STANDARD_REPORT.replace(/\n$/, "") },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedThree" }, value: 3 },
          { type: "bindingValue", actual: { ref: "parsedBad" }, value: 0 },
          {
            type: "bindingValue",
            actual: { ref: "report" },
            value: STANDARD_REPORT.replace(/\n$/, ""),
          },
          {
            type: "fileExact",
            path: "pack_report.txt",
            value: STANDARD_REPORT,
          },
          {
            type: "callOrder",
            trace: { ref: "trace" },
            names: ["load_entries", "save_report"],
          },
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
            function: "parse_quantity",
            args: ["1"],
            bind: "parsedOne",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["12"],
            bind: "parsedTwelve",
          },
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["rope", "1"],
            ],
            bind: "entries",
          },
          {
            op: "callFunction",
            function: "main",
            args: [{ ref: "entries" }, "custom.txt"],
            bind: "report",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedOne" }, value: 1 },
          { type: "bindingValue", actual: { ref: "parsedTwelve" }, value: 12 },
          {
            type: "bindingValue",
            actual: { ref: "report" },
            value: "Quest Pack\nwater: 2\nrope: 1\nTotal: 3\nDays: 1",
          },
          {
            type: "fileExact",
            path: "custom.txt",
            value: "Quest Pack\nwater: 2\nrope: 1\nTotal: 3\nDays: 1\n",
          },
        ],
      },
      {
        id: "hidden-empty-entries",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["0"],
            bind: "parsedZero",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["-4"],
            bind: "parsedNegative",
          },
          {
            op: "callFunction",
            function: "parse_quantity",
            args: ["two"],
            bind: "parsedTwo",
          },
          { op: "bindValue", value: [], bind: "entries" },
          {
            op: "callFunction",
            function: "main",
            args: [{ ref: "entries" }, "empty.txt"],
            bind: "report",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          { type: "bindingValue", actual: { ref: "parsedZero" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedNegative" }, value: 0 },
          { type: "bindingValue", actual: { ref: "parsedTwo" }, value: 0 },
          {
            type: "bindingValue",
            actual: { ref: "report" },
            value: "Quest Pack\nTotal: 0\nDays: 0",
          },
          {
            type: "fileExact",
            path: "empty.txt",
            value: "Quest Pack\nTotal: 0\nDays: 0\n",
          },
        ],
      },
      {
        id: "hidden-repeated-calls",
        visibility: "hidden",
        inputs: [],
        seedFiles: {},
        setup: [
          {
            op: "bindValue",
            value: [
              ["water", "2"],
              ["water", "3"],
            ],
            bind: "entries",
          },
          {
            op: "callFunction",
            function: "main",
            args: [{ ref: "entries" }, "first.txt"],
            bind: "first",
          },
          {
            op: "callFunction",
            function: "main",
            args: [{ ref: "entries" }, "second.txt"],
            bind: "second",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "bindingValue",
            actual: { ref: "first" },
            value: "Quest Pack\nwater: 5\nTotal: 5\nDays: 2",
          },
          {
            type: "bindingValue",
            actual: { ref: "second" },
            value: "Quest Pack\nwater: 5\nTotal: 5\nDays: 2",
          },
          {
            type: "fileExact",
            path: "first.txt",
            value: "Quest Pack\nwater: 5\nTotal: 5\nDays: 2\n",
          },
          {
            type: "fileExact",
            path: "second.txt",
            value: "Quest Pack\nwater: 5\nTotal: 5\nDays: 2\n",
          },
        ],
      },
    ],
  },
];

export default validations;
