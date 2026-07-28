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
    id: "level-16",
    policy: {
      permittedThroughLevel: 16,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        { kind: "node", node: "List", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water", "map"],
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
        {
          kind: "relationship",
          type: "callArgumentIsName",
          call: "print",
          argumentIndex: 0,
          name: "supplies",
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase(
        "visible",
        "visible",
        [],
        "3\n['rope', 'water', 'map']",
      ),
    ],
  },
  {
    id: "level-17",
    policy: {
      permittedThroughLevel: 17,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "stops", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "stops",
          values: ["gate", "river", "summit"],
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "stops",
          indices: [0, -1],
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", [], "gate\nsummit"),
    ],
  },
  {
    id: "level-18",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water"],
        },
        { kind: "assignment", target: "new_item", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        {
          kind: "call",
          name: "append",
          receiver: "supplies",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "listAppendFromName",
          list: "supplies",
          argument: "new_item",
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "node", node: "Subscript", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "supplies",
          indices: [-1],
        },
        { kind: "call", name: "print", min: 2, max: 2, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", ["torch"], "3\ntorch"),
      inputCase("hidden-compass", "hidden", ["compass"], "3\ncompass"),
      inputCase("hidden-map", "hidden", ["map"], "3\nmap"),
    ],
  },
  {
    id: "level-19",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "stops", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "stops",
          values: ["north", "east", "camp"],
        },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesList",
          iterable: "stops",
          target: "stop",
          printTemplate: "{stop}",
        },
        { kind: "call", name: "print", min: 1, max: 1, argCount: 1 },
      ],
      forbid: [],
    },
    cases: [
      inputCase("visible", "visible", [], "north\neast\ncamp"),
    ],
  },
  {
    id: "level-20",
    policy: {
      permittedThroughLevel: 18,
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "assignment", target: "supplies", valueNode: "List" },
        {
          kind: "relationship",
          type: "assignmentListLiteral",
          target: "supplies",
          values: ["rope", "water"],
        },
        { kind: "assignment", target: "new_item", valueNode: "Call" },
        { kind: "call", name: "input", min: 1, max: 1, argCount: 0 },
        {
          kind: "call",
          name: "append",
          receiver: "supplies",
          min: 1,
          max: 1,
          argCount: 1,
        },
        {
          kind: "relationship",
          type: "listAppendFromName",
          list: "supplies",
          argument: "new_item",
        },
        { kind: "call", name: "len", min: 1, max: 1, argCount: 1 },
        {
          kind: "relationship",
          type: "callUsesListLength",
          call: "print",
          list: "supplies",
        },
        { kind: "node", node: "Subscript", min: 2, max: 2 },
        {
          kind: "relationship",
          type: "callsUseListSubscripts",
          call: "print",
          list: "supplies",
          indices: [0, -1],
        },
        { kind: "node", node: "For", min: 1, max: 1 },
        {
          kind: "relationship",
          type: "forIteratesList",
          iterable: "supplies",
          target: "item",
          printTemplate: "- {item}",
        },
        { kind: "call", name: "print", min: 4, max: 4, argCount: 1 },
        { kind: "node", node: "JoinedStr", min: 4, max: 4 },
        {
          kind: "relationship",
          type: "callsMatchJoinedStrTemplates",
          call: "print",
          templates: [
            "First: {supplies[0]}",
            "Last: {supplies[-1]}",
            "Count: {len(supplies)}",
            "- {item}",
          ],
        },
      ],
      forbid: [],
    },
    cases: [
      inputCase(
        "visible",
        "visible",
        ["map"],
        "First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map",
      ),
      inputCase(
        "hidden-torch",
        "hidden",
        ["torch"],
        "First: rope\nLast: torch\nCount: 3\n- rope\n- water\n- torch",
      ),
      inputCase(
        "hidden-compass",
        "hidden",
        ["compass"],
        "First: rope\nLast: compass\nCount: 3\n- rope\n- water\n- compass",
      ),
    ],
  },
];
