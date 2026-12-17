import { permittedThroughLevelFor } from "../concepts.js";

const visible = (value) => ({
  id: "visible",
  visibility: "visible",
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: [{ type: "stdoutExact", value }],
});

export const validations = [
  {
    id: "level-01",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(1),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "call", name: "print", min: 1, max: 1, argCount: 1 }],
      forbid: [],
    },
    cases: [visible("Hello, Python!")],
  },
  {
    id: "level-02",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(2),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "sourceFeature", feature: "comment", min: 1 }],
      forbid: [],
    },
    cases: [visible("Ready")],
  },
  {
    id: "level-03",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(3),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "call", name: "print", min: 1, max: 1, argCount: 1 }],
      forbid: [],
    },
    cases: [visible("12")],
  },
  {
    id: "level-04",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(4),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [
        { kind: "operator", node: "BinOp", operator: "Add" },
        { kind: "operator", node: "BinOp", operator: "Sub" },
      ],
      forbid: [],
    },
    cases: [visible("10")],
  },
  {
    id: "level-05",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(5),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "operator", node: "BinOp", operator: "Mult" }],
      forbid: [],
    },
    cases: [visible("18")],
  },
  {
    id: "level-06",
    policy: {
      permittedThroughLevel: permittedThroughLevelFor(6),
      allowedImports: [],
      fileAccess: false,
    },
    source: {
      require: [{ kind: "call", name: "print", min: 2, max: 2, argCount: 1 }],
      forbid: [],
    },
    cases: [visible("Camp Supplies\n14")],
  },
];
