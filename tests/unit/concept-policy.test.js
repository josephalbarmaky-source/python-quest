import { describe, expect, test } from "vitest";
import {
  conceptMilestones,
  profileFor,
  resetConceptProfilesForTests,
} from "../../src/curriculum/concepts.js";

const UNLOCK_ROWS = [
  { level: 1, calls: ["print"], literals: ["Constant.String"], statements: ["Expr"] },
  { level: 2, literals: ["Constant.Int"], operators: ["Add", "Sub", "Mult", "Div", "USub", "UAdd", "Parenthesized"] },
  { level: 3, assignments: ["Name"] },
  { level: 4, calls: ["JoinedStr", "FormattedValue"], literals: ["JoinedStr", "FormattedValue"] },
  { level: 6, calls: ["input"] },
  { level: 7, calls: ["int"] },
  { level: 8, operators: ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE", "In", "NotIn"] },
  { level: 9, statements: ["If"] },
  { level: 11, operators: ["While", "AugAssign"], statements: ["While"] },
  { level: 12, calls: ["range"], statements: ["For"], rangeArgCounts: [1] },
  { level: 13, operators: ["Call"], rangeArgCounts: [1, 2, 3] },
  { level: 16, calls: ["len"], literals: ["Constant.List"] },
  { level: 17, assignments: ["Subscript"], literals: ["UnaryOp"] },
  { level: 18, methods: ["append"], calls: ["append"] },
  { level: 21, literals: ["Constant.Dict"], assignments: ["Dict"] },
  { level: 22, methods: [], calls: ["Subscript"] },
  { level: 23, methods: ["items"], assignments: ["Tuple"], literals: ["Constant.Tuple"] },
  { level: 24, literals: ["Constant.Set"], operators: ["In", "NotIn"] },
  { level: 26, statements: ["FunctionDef", "Pass"], calls: ["FunctionDef", "Call"] },
  { level: 27, assignments: ["arguments", "arg"], statements: ["arguments"] },
  { level: 28, statements: ["Return"], calls: ["Return"] },
  { level: 29, assignments: ["defaults"], statements: ["arguments"] },
  { level: 31, statements: ["Try", "ExceptHandler"], exceptions: ["ZeroDivisionError"] },
  { level: 32, exceptions: ["ValueError"] },
  { level: 33, statements: ["With"], calls: ["open"], methods: ["write"] },
  { level: 34, calls: ["strip", "read"], statements: ["For"] },
  { level: 36, imports: { math: ["sqrt"] } },
  { level: 37, imports: { math: ["sqrt", "ceil"] } },
  { level: 38, imports: { random: ["seed", "randint"] } },
  { level: 39, imports: { statistics: ["mean"] } },
  { level: 41, statements: ["ClassDef"], calls: ["ClassDef"] },
  { level: 42, methods: ["__init__"], assignments: ["Attribute"], calls: ["self"] },
  { level: 43, statements: ["FunctionDef"] },
  { level: 44, assignments: ["Attribute"], calls: ["AugAssign"], methods: ["__setattr__"] },
];

describe("concept policy profiles", () => {
  test.each(UNLOCK_ROWS)("level $level unlocks expected features", ({ level, ...expectations }) => {
    const profile = profileFor(level);

    if (expectations.calls) {
      for (const call of expectations.calls) {
        expect(profile.calls).toContain(call);
      }
    }

    if (expectations.operators) {
      for (const operator of expectations.operators) {
        expect(profile.operators).toContain(operator);
      }
    }

    if (expectations.assignments) {
      for (const assignment of expectations.assignments) {
        expect(profile.assignments).toContain(assignment);
      }
    }

    if (expectations.statements) {
      for (const statement of expectations.statements) {
        expect(profile.statements).toContain(statement);
      }
    }

    if (expectations.methods) {
      for (const method of expectations.methods) {
        expect(profile.methods).toContain(method);
      }
    }

    if (expectations.literals) {
      for (const literal of expectations.literals) {
        expect(profile.literals).toContain(literal);
      }
    }

    if (expectations.exceptions) {
      for (const exception of expectations.exceptions) {
        expect(profile.exceptions).toContain(exception);
      }
    }

    if (expectations.rangeArgCounts) {
      expect(profile.rangeArgCounts).toEqual(expectations.rangeArgCounts);
    }

    if (expectations.imports) {
      for (const [moduleName, names] of Object.entries(expectations.imports)) {
        for (const name of names) {
          expect(profile.imports[moduleName]).toContain(name);
        }
      }
    }
  });

  test("profiles level 1 contains print", () => {
    resetConceptProfilesForTests();
    const profile = profileFor(1);
    expect(profile.calls).toContain("print");
  });

  test("range arg counts are cumulative", () => {
    expect(profileFor(12).rangeArgCounts).toEqual([1]);
    expect(profileFor(13).rangeArgCounts).toEqual([1, 2, 3]);
  });

  test("items method unlock introduced at level 23", () => {
    expect(profileFor(22).methods).not.toContain("items");
    expect(profileFor(23).methods).toContain("items");
  });

  test("statistics import remains allowed at level 39", () => {
    expect(profileFor(39).imports.statistics).toContain("mean");
  });

  test("always-disallowed names remain denied", () => {
    expect(profileFor(50).deniedNames).toContain("eval");
  });

  test("milestones export includes all spec rows", () => {
    const levels = conceptMilestones.map((entry) => entry.unlockLevel);
    expect(levels).toEqual(
      expect.arrayContaining([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 16, 17, 18, 21, 22, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44]),
    );
    expect(levels.length).toBeGreaterThanOrEqual(30);
  });
});
