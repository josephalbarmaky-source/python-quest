import { authoredValidation as validation } from "../authoring.js";

export const validations = [
  validation(7, "north\nsouth", [
    { kind: "assignment", target: "direction", min: 2, max: 2 },
  ]),
  validation(8, "<class 'int'>\n7", [
    { kind: "call", name: "type", min: 1, max: 1, argCount: 1 },
    { kind: "call", name: "str", min: 1, max: 1, argCount: 1 },
  ]),
  validation(9, "Guide: Mira", [{ kind: "node", node: "JoinedStr", min: 1 }]),
  validation(10, "TRAIL READY\ntrail ready", [
    {
      kind: "call",
      name: "upper",
      receiver: "signal",
      min: 1,
      max: 1,
      argCount: 0,
    },
    {
      kind: "call",
      name: "lower",
      receiver: "signal",
      min: 1,
      max: 1,
      argCount: 0,
    },
  ]),
  validation(
    11,
    "Hello, Mira",
    [{ kind: "call", name: "input", min: 1, max: 1, argCount: 1 }],
    ["Mira"],
  ),
  validation(
    12,
    "Mira is the navigator at Pine",
    [
      { kind: "call", name: "input", min: 1, max: 1, argCount: 1 },
      { kind: "node", node: "JoinedStr", min: 1 },
    ],
    ["Mira"],
  ),
];
