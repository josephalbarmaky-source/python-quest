import { authoredValidation as validation } from "../authoring.js";

export const validations = [
  validation(7, "north", [{ kind: "assignment", target: "direction" }]),
  validation(8, "Pine\nRiver", [{ kind: "assignment", target: "camp" }]),
  validation(9, "Guide: Mira", [{ kind: "node", node: "JoinedStr", min: 1 }]),
  validation(10, "Mira is the navigator at Pine", [
    { kind: "node", node: "JoinedStr", min: 1 },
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
