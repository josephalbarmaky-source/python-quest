import { describe, expect, test } from "vitest";
import {
  concepts,
  conceptMilestones,
  profileFor,
  resetConceptProfilesForTests,
} from "../../src/curriculum/concepts.js";

const UNLOCK_LEVELS = [
  1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 16, 17, 18, 21, 22, 23, 24,
  26, 27, 28, 29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44,
];

const CONCEPT_IDS = [
  ["C_PRINT", 1],
  ["C_STRING_LITERAL", 1],
  ["C_INTEGER_LITERAL", 2],
  ["C_ARITHMETIC", 2],
  ["C_NAME", 3],
  ["C_ASSIGNMENT", 3],
  ["C_F_STRING", 4],
  ["C_INPUT", 6],
  ["C_INT_CONVERSION", 7],
  ["C_COMPARISON", 8],
  ["C_CONDITIONAL", 9],
  ["C_WHILE_LOOP", 11],
  ["C_NAME_AUG_ASSIGN", 11],
  ["C_FOR_LOOP", 12],
  ["C_RANGE_ONE_ARGUMENT", 12],
  ["C_RANGE_MULTI_ARGUMENT", 13],
  ["C_LIST_LITERAL", 16],
  ["C_LEN", 16],
  ["C_LIST_INDEX", 17],
  ["C_LIST_APPEND", 18],
  ["C_DICT_LITERAL", 21],
  ["C_DICT_LOOKUP", 21],
  ["C_DICT_UPDATE", 22],
  ["C_DICT_ITERATION", 22],
  ["C_TUPLE", 23],
  ["C_DICT_ITEMS", 23],
  ["C_SET_LITERAL", 24],
  ["C_MEMBERSHIP", 24],
  ["C_FUNCTION", 26],
  ["C_NO_ARGUMENT_CALL", 26],
  ["C_PASS", 26],
  ["C_FUNCTION_PARAMETERS", 27],
  ["C_POSITIONAL_ARGUMENTS", 27],
  ["C_RETURN", 28],
  ["C_DEFAULT_PARAMETERS", 29],
  ["C_TRY_EXCEPT", 31],
  ["C_ZERO_DIVISION_ERROR", 31],
  ["C_VALUE_ERROR", 32],
  ["C_WITH_OPEN_WRITE", 33],
  ["C_FILE_READ", 34],
  ["C_STRIP", 34],
  ["C_MATH_SQRT", 36],
  ["C_MATH_CEIL", 37],
  ["C_RANDOM", 38],
  ["C_STATISTICS_MEAN", 39],
  ["C_CLASS", 41],
  ["C_INIT", 42],
  ["C_SELF", 42],
  ["C_PUBLIC_ATTRIBUTE", 42],
  ["C_INSTANCE_METHOD", 43],
  ["C_ATTRIBUTE_AUG_ASSIGN", 44],
];

describe("concept policy profiles", () => {
  test("milestones match every and only spec unlock row", () => {
    expect(conceptMilestones.map(({ unlockLevel }) => unlockLevel)).toEqual(UNLOCK_LEVELS);
  });

  test("the concept registry is complete, unique, and aligned to unlock rows", () => {
    expect(concepts.map(({ id, unlockLevel }) => [id, unlockLevel])).toEqual(CONCEPT_IDS);
    expect(new Set(concepts.map(({ id }) => id)).size).toBe(CONCEPT_IDS.length);
    expect(concepts.every(({ unlockLevel }) => UNLOCK_LEVELS.includes(unlockLevel))).toBe(true);
  });

  test("comparison and membership unlock at their exact boundaries", () => {
    expect(profileFor(7).operators).toEqual([
      "UAdd", "USub", "Add", "Sub", "Mult", "Div", "Parenthesized",
    ]);
    expect(profileFor(8).operators).toEqual([
      "UAdd", "USub", "Add", "Sub", "Mult", "Div", "Parenthesized",
      "Eq", "NotEq", "Lt", "LtE", "Gt", "GtE",
    ]);
    expect(profileFor(23).operators).toEqual([
      "UAdd", "USub", "Add", "Sub", "Mult", "Div", "Parenthesized",
      "Eq", "NotEq", "Lt", "LtE", "Gt", "GtE",
    ]);
    expect(profileFor(24).operators).toEqual([
      "UAdd", "USub", "Add", "Sub", "Mult", "Div", "Parenthesized",
      "Eq", "NotEq", "Lt", "LtE", "Gt", "GtE", "In", "NotIn",
    ]);
  });

  test("range arity expands at level 13 without unlocking a generic call operator", () => {
    expect(profileFor(12).rangeArgCounts).toEqual([1]);
    expect(profileFor(13).rangeArgCounts).toEqual([1, 2, 3]);
    expect(profileFor(13).calls).toEqual(["print", "input", "int", "range"]);
    expect(profileFor(13).operators).not.toContain("Call");
  });

  test("append does not broadly unlock attributes and dictionary iteration does not unlock keys()", () => {
    expect(profileFor(17).methods).toEqual([]);
    expect(profileFor(18).methods).toEqual(["append"]);
    expect(profileFor(18).statements).toEqual([
      "Expr", "Assign", "If", "While", "AugAssign", "For", "Subscript",
    ]);
    expect(profileFor(22).methods).toEqual(["append"]);
    expect(profileFor(22).calls).toEqual(["print", "input", "int", "range", "len"]);
    expect(profileFor(23).methods).toEqual(["append", "items"]);
  });

  test("imports preserve exact forms and qualified call names", () => {
    expect(profileFor(35).importForms).toEqual([]);
    expect(profileFor(36).importForms).toEqual([
      { kind: "import", module: "math", names: [], alias: false },
    ]);
    expect(profileFor(36).calls).toEqual([
      "print", "input", "int", "range", "len", "Call", "open", "math.sqrt",
    ]);
    expect(profileFor(38).importForms).toEqual([
      { kind: "import", module: "math", names: [], alias: false },
      { kind: "import", module: "random", names: [], alias: false },
    ]);
    expect(profileFor(38).statements).not.toContain("ImportFrom");
    expect(profileFor(39).importForms).toEqual([
      { kind: "import", module: "math", names: [], alias: false },
      { kind: "import", module: "random", names: [], alias: false },
      {
        kind: "from",
        module: "statistics",
        names: ["mean"],
        alias: true,
      },
    ]);
    expect(profileFor(39).statements).toContain("ImportFrom");
  });

  test("call arity data is cumulative and exact for named calls and methods", () => {
    expect(profileFor(1).callArgCounts).toEqual({ print: [1] });
    expect(profileFor(12).callArgCounts).toEqual({
      print: [1],
      input: [0],
      int: [1],
      range: [1],
    });
    expect(profileFor(13).callArgCounts.range).toEqual([1, 2, 3]);
    expect(profileFor(39).callArgCounts).toEqual({
      print: [1],
      input: [0],
      int: [1],
      range: [1, 2, 3],
      len: [1],
      append: [1],
      items: [0],
      open: [1, 2],
      write: [1],
      read: [0],
      strip: [0],
      "math.sqrt": [1],
      "math.ceil": [1],
      "random.seed": [1],
      "random.randint": [2],
      mean: [1],
    });
  });

  test("public attributes unlock only for classes and never authorize __setattr__", () => {
    expect(profileFor(41).assignments).not.toContain("Attribute");
    expect(profileFor(42).assignments).toEqual([
      "Name", "Subscript", "Tuple", "arguments", "arg", "defaults", "Attribute",
    ]);
    expect(profileFor(42).names).toEqual([
      "ZeroDivisionError", "ValueError", "self",
    ]);
    expect(profileFor(44).methods).toEqual([
      "append", "items", "write", "read", "strip", "sqrt", "ceil",
      "seed", "randint", "__init__", "InstanceMethod",
    ]);
    expect(profileFor(44).methods).not.toContain("__setattr__");
  });

  test("profiles remain closed, cumulative, frozen, and resettable", () => {
    resetConceptProfilesForTests();
    const profile = profileFor(50);

    expect(profile.deniedNames).toEqual([
      "js", "pyodide", "micropip", "os", "sys", "pathlib", "subprocess",
      "socket", "urllib", "requests", "webbrowser", "__import__", "eval",
      "exec", "compile", "globals", "locals", "vars", "getattr", "setattr",
      "delattr", "breakpoint", "help",
    ]);
    expect(Object.isFrozen(profile)).toBe(true);
    expect(Object.isFrozen(profile.calls)).toBe(true);
    expect(Object.isFrozen(profile.importForms)).toBe(true);
    expect(Object.isFrozen(profile.callArgCounts.range)).toBe(true);
  });
});
