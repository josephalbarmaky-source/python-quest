import { permittedThroughLevelFor } from "../concepts.js";

const exact = (id, inputs, value, visibility = "visible") => ({
  id,
  visibility,
  inputs,
  seedFiles: {},
  setup: [],
  assertions: [{ type: "stdoutExact", value }],
});
const validation = (level, require, cases) => ({
  id: `level-${String(level).padStart(2, "0")}`,
  policy: {
    permittedThroughLevel: permittedThroughLevelFor(level),
    allowedImports: [],
    fileAccess: false,
  },
  source: { require, forbid: [] },
  cases,
});

export const validations = [
  validation(
    13,
    [
      { kind: "call", name: "input", min: 1, max: 1, argCount: 1 },
      { kind: "call", name: "int", min: 1, max: 1, argCount: 1 },
    ],
    [exact("visible", ["7"], "8"), exact("hidden-two", ["2"], "3", "hidden")],
  ),
  validation(
    14,
    [
      { kind: "call", name: "input", min: 1, max: 1, argCount: 1 },
      { kind: "operator", node: "Compare", operator: "Eq" },
    ],
    [
      exact("visible", ["map"], "True"),
      exact("hidden-miss", ["lamp"], "False", "hidden"),
    ],
  ),
  validation(
    15,
    [
      { kind: "call", name: "input", min: 2, max: 2, argCount: 1 },
      { kind: "operator", node: "Compare", operator: "GtE" },
      { kind: "operator", node: "BoolOp", operator: "And" },
      { kind: "operator", node: "BoolOp", operator: "Or" },
    ],
    [
      exact("visible", ["20", "yes"], "True\nFalse"),
      exact("hidden-young", ["17", "yes"], "False\nTrue", "hidden"),
      exact("hidden-no-pass", ["20", "no"], "False\nTrue", "hidden"),
    ],
  ),
  validation(
    16,
    [
      { kind: "call", name: "input", min: 1, max: 1, argCount: 1 },
      { kind: "node", node: "If", min: 1 },
    ],
    [
      exact("visible", ["yes"], "Open"),
      exact("hidden-no", ["no"], "Closed", "hidden"),
    ],
  ),
  validation(
    17,
    [
      { kind: "call", name: "input", min: 1, max: 1, argCount: 1 },
      { kind: "node", node: "If", min: 1 },
      { kind: "relationship", type: "ifElifElseChain" },
    ],
    [
      exact("visible", ["7"], "middle"),
      exact("hidden-low", ["4"], "low", "hidden"),
      exact("hidden-high", ["10"], "high", "hidden"),
    ],
  ),
  validation(
    18,
    [
      { kind: "call", name: "input", min: 2, max: 2, argCount: 1 },
      { kind: "relationship", type: "ifElifElseChain" },
      { kind: "node", node: "JoinedStr", min: 1 },
    ],
    [
      exact("visible", ["Mia", "9"], "Mia: apprentice"),
      exact("hidden-scout", ["Ari", "13"], "Ari: scout", "hidden"),
      exact("hidden-explorer", ["Noa", "18"], "Noa: explorer", "hidden"),
    ],
  ),
];
