import { describe, expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";

describe("stage instructions match the graded work", () => {
  test("practice samples show the practice data and target output", () => {
    for (const level of levels) {
      const sample = getValidation(level.practice.validationId).cases[0];
      expect(level.practice.example.inputs, level.key).toEqual(sample.inputs);
      expect(level.practice.example.stdout, level.key).toBe(
        sample.assertions.find((assertion) =>
          ["stdoutExact", "stdoutNumeric"].includes(assertion.type),
        ).value,
      );
    }
  });
  test("teaches visible syntax and gives learner-facing tool names", () => {
    for (const level of levels) {
      expect(level.lesson.symbols.length, level.key).toBeGreaterThan(0);
      expect(
        level.challenge.allowedTools.some((name) =>
          /^[CF]_[A-Z_]+$/.test(name),
        ),
        level.key,
      ).toBe(false);
      expect(level.lesson.example.explanation, level.key).not.toBe(
        level.lesson.what,
      );
    }
  });
  test("preserves the cumulative final project after its first step", () => {
    expect(levels[152].challenge.starter.kind).toBe("inline");
    for (const level of levels.slice(153)) {
      expect(level.challenge.starter.kind).toBe("carry-forward");
      expect(level.challenge.starter.fromLevelId).toBe(level.id - 1);
      expect(level.challenge.starter.append.length).toBeGreaterThan(20);
    }
  });
});

test("task samples find their output assertion even when interface assertions come first", () => {
  for (const level of levels) {
    const validation = getValidation(level.challenge.validationId);
    const visible = validation.cases.find(
      (sample) => sample.visibility === "visible",
    );
    const output = visible.assertions.find((assertion) =>
      ["stdoutExact", "stdoutNumeric"].includes(assertion.type),
    );
    expect(level.challenge.samples[0].stdout, level.key).toBe(output.value);
  }
});

test("all mission DTOs remain plain JSON without undefined values", () => {
  for (const level of levels) {
    expect(JSON.parse(JSON.stringify(level)), level.key).toEqual(level);
    for (const id of [
      level.lesson.validationId,
      level.practice.validationId,
      level.challenge.validationId,
    ]) {
      const validation = getValidation(id);
      expect(JSON.parse(JSON.stringify(validation)), id).toEqual(validation);
    }
  }
});

test("syntax reminders never advertise tools outside the mission's taught set", () => {
  for (const level of levels) {
    for (const symbol of level.lesson.symbols) {
      expect(level.challenge.allowedTools, level.key).toContain(symbol.code);
    }
  }
});
