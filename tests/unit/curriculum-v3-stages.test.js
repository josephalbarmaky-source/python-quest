import { describe, expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";

describe("stage instructions match the graded work", () => {
  test("the sample shown to the learner is the first case that gets graded", () => {
    for (const level of levels) {
      for (const exercise of [level.practice, level.challenge]) {
        const visible = getValidation(exercise.validationId).cases.find(
          ({ visibility }) => visibility === "visible",
        );
        const output = visible.assertions.find((assertion) =>
          ["stdoutExact", "stdoutNumeric"].includes(assertion.type),
        );
        expect(exercise.sample.inputs, level.key).toEqual(visible.inputs);
        expect(exercise.sample.stdout, level.key).toBe(output.value);
      }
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
