import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  levels,
  validations,
} from "../../tests/fixtures/legacy/curriculum/v2/index.js";
import { validateCurriculumV2 } from "../../tests/fixtures/legacy/curriculum/v2/schema.js";
import unit04NearMisses from "../fixtures/v2/near-misses/unit-04.js";

describe("version two curriculum registry", () => {
  test("collects only its explicit unit arrays", () => {
    expect(levels).toHaveLength(validations.length);
    expect(levels.every((level) => level.challenge.validationId)).toBe(true);
  });

  test("Unit 1 First Commands contract", () => {
    expect(levels.slice(0, 6).map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(levels.slice(0, 6).map(({ title }) => title)).toEqual([
      "Show Your First Text",
      "Read a Small Script",
      "Print a Number",
      "Add and Subtract",
      "Multiply and Group",
      "Checkpoint: Camp Supply Sign",
    ]);
    expect(validations.slice(0, 6).map(({ id }) => id)).toEqual([
      "level-01",
      "level-02",
      "level-03",
      "level-04",
      "level-05",
      "level-06",
    ]);
  });

  test("Unit 2 Names and Messages contract", () => {
    expect(levels.slice(6, 12).map(({ id }) => id)).toEqual([
      7, 8, 9, 10, 11, 12,
    ]);
    expect(levels.slice(6, 12).map(({ title }) => title)).toEqual([
      "Name and Update a Value",
      "Inspect and Convert Values",
      "Place One Value in Text",
      "Change Letter Case",
      "Ask for Text",
      "Checkpoint: Welcome Card",
    ]);
    expect(levels[7].introducedConcepts).toEqual(["C_TYPE", "C_STR"]);
    expect(levels[9].introducedConcepts).toEqual(["C_UPPER", "C_LOWER"]);
    expect(validations[6].source.require).toContainEqual({
      kind: "assignment",
      target: "direction",
      min: 2,
      max: 2,
    });
    expect(validations[7].source.require).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ kind: "call", name: "type" }),
        expect.objectContaining({ kind: "call", name: "str" }),
      ]),
    );
    expect(validations[9].source.require).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ kind: "call", name: "upper" }),
        expect.objectContaining({ kind: "call", name: "lower" }),
      ]),
    );
  });

  test("has one ordered record and validation for all 100 Trailcraft levels", () => {
    expect(levels).toHaveLength(100);
    expect(validations).toHaveLength(100);
    expect(levels.map(({ id }) => id)).toEqual(
      Array.from({ length: 100 }, (_, index) => index + 1),
    );
  });

  test("adds an applied data and automation bridge without changing Levels 1-89", () => {
    expect(levels.slice(89).map(({ title }) => title)).toEqual([
      "Split a Delimited Record",
      "Clean Fields After Splitting",
      "Convert a Numeric Field Safely",
      "Skip Invalid Records",
      "Collect Clean Values",
      "Summarize Count and Total",
      "Calculate a Safe Average",
      "Build a Summary Record",
      "Format a Text Report",
      "Project: Automate a Data Report",
      "Final Checkpoint: Trail Report Automation",
    ]);
    expect(levels[89].introducedConcepts).toContain("C_SPLIT");
    expect(levels[89].lesson.what).toContain("split(separator)");
    expect(validations[89].source.require).toContainEqual(
      expect.objectContaining({ name: "split", argCount: 1 }),
    );
    expect(levels[99].kind).toBe("final");
    expect(levels.slice(0, 89).map(({ id }) => id)).toEqual(
      Array.from({ length: 89 }, (_, index) => index + 1),
    );
  });

  test("Unit 3 teaches number input and branching with authored starters", () => {
    expect(levels.slice(12, 18).map(({ title }) => title)).toEqual([
      "Turn Text into a Number",
      "Ask Whether Values Match",
      "Combine Comparisons",
      "Choose Between Two Paths",
      "Choose Among Three Paths",
      "Checkpoint: Trail Gate",
    ]);
    expect(levels[12].challenge.starter.code).toContain(
      'int(input("How many trail tokens? "))',
    );
    expect(levels[17].challenge.starter.code).toContain(
      'int(input("How old are you? "))',
    );
    expect(levels[17].challenge.allowedTools).toContain("if / elif / else");
    expect(levels[14].introducedConcepts).toEqual([
      "C_ORDERING",
      "C_BOOLEAN_AND",
      "C_BOOLEAN_OR",
    ]);
    expect(validations[14].source.require).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ kind: "operator", operator: "And" }),
        expect.objectContaining({ kind: "operator", operator: "Or" }),
      ]),
    );
  });

  test("teaches list replacement before the list-loop checkpoint", () => {
    expect(levels[27]).toMatchObject({
      id: 28,
      title: "Change and Add List Items",
      introducedConcepts: ["C_LIST_UPDATE", "C_LIST_APPEND"],
    });
    expect(validations[27].source.require).toEqual(
      expect.arrayContaining([
        { kind: "assignment", target: "supplies[0]" },
        expect.objectContaining({ kind: "call", name: "append" }),
      ]),
    );
  });

  test("uses the supplied curriculum title for Level 13", () => {
    expect(levels[12].title).toBe("Turn Text into a Number");
  });

  test("teaches one-value range before two-value range before accumulation", () => {
    expect(levels.slice(20, 23).map(({ title }) => title)).toEqual([
      "Visit a Number Sequence",
      "Choose Where a Range Starts and Stops",
      "Keep a Running Total",
    ]);
    expect(validations[20].source.require).toContainEqual(
      expect.objectContaining({ name: "range", argCount: 1 }),
    );
    expect(validations[21]).toMatchObject({
      id: "level-22",
      source: {
        require: [expect.objectContaining({ name: "range", argCount: 2 })],
      },
      cases: [
        expect.objectContaining({
          assertions: [{ type: "stdoutExact", value: "2\n3\n4\n5" }],
        }),
      ],
    });
    expect(levels[22].challenge.successCriteria).toContain(
      "Use a `for` loop with `range(1, 5)`.",
    );
    expect(
      readFileSync(
        fileURLToPath(
          new URL(
            "../fixtures/v2/reference-solutions/level-22.py",
            import.meta.url,
          ),
        ),
        "utf8",
      ).trim(),
    ).toBe("for marker in range(2, 6):\n    print(marker)");
    expect(unit04NearMisses[22]).toEqual([
      "for marker in range(4):\n    print(marker + 2)",
      "for marker in range(2, 6, 1):\n    print(marker)",
    ]);
  });

  test("keeps the supplied broken-code example and its error output for Level 49", () => {
    expect(levels[48].lesson.example).toMatchObject({
      code: 'number = "4"\nprint(number + 1)',
      stderr: 'TypeError: can only concatenate str (not "int") to str',
    });
  });

  test("keeps Level 59's visible double-line output aligned with its unstripped source example", () => {
    expect(levels[58].lesson.example).toMatchObject({
      code: expect.stringContaining("print(line)"),
      stdout: "north\n\neast\n",
    });
    expect(validations[58].cases[0].assertions).toContainEqual({
      type: "stdoutExact",
      value: "rope\n\nmap\n",
    });
  });

  test("requires the named ValueError handler for Level 51", () => {
    expect(validations[50].source.require).toContainEqual({
      kind: "relationship",
      type: "targetedTryExcept",
      scope: "module",
      exception: "ValueError",
      protectedKind: "call",
      protectedCall: "int",
      protectedArgumentNames: ["text"],
      allowProtectedOutside: false,
    });
  });

  test("permits the source-authored report files in the final two projects", () => {
    expect(validations[87].policy.fileAccess).toBe(true);
    expect(validations[88].policy.fileAccess).toBe(true);
  });

  test("accepts the authored Unit 1 records with the strict v2 contract", () => {
    expect(
      validateCurriculumV2(levels, validations, {
        requireAllLevels: false,
        requireContiguous: true,
      }),
    ).toEqual({ ok: true, errors: [] });
  });

  test("keeps one locally reviewable reference program for every authored level", () => {
    for (const level of levels) {
      const filename = `../fixtures/v2/reference-solutions/level-${String(
        level.id,
      ).padStart(2, "0")}.py`;
      expect(
        existsSync(fileURLToPath(new URL(filename, import.meta.url))),
      ).toBe(true);
    }
  });

  test("replaces the later-unit scaffold with level-specific content and cases", async () => {
    for (const level of levels.slice(12)) {
      expect(level.lesson.what).not.toBe(level.objective);
      expect(level.lesson.example.code).not.toContain("Trail example");
      expect(level.challenge.starter.code).not.toContain('print("change me")');
      expect(level.challenge.successCriteria.length).toBeGreaterThan(0);
      expect(level.challenge.hints).toHaveLength(3);
      const validation = validations.find(
        ({ id }) => id === level.challenge.validationId,
      );
      expect(validation?.cases.length).toBeGreaterThan(0);
    }

    const units = await Promise.all(
      Array.from(
        { length: 14 },
        (_, index) =>
          import(
            `../fixtures/v2/near-misses/unit-${String(index + 3).padStart(2, "0")}.js`
          ),
      ),
    );
    expect(
      units.every(({ default: misses }) => Object.keys(misses).length > 0),
    ).toBe(true);
  });
});
