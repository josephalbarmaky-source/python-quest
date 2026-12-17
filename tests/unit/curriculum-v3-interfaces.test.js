import { expect, test } from "vitest";
import { getLevel, getValidation } from "../../src/curriculum/index.js";

test("the final project verifies reusable interfaces and changed source data", () => {
  const validation = getValidation(getLevel(160).challenge.validationId);
  expect(validation.cases.length).toBeGreaterThan(1);
  expect(validation.cases[1].seedFiles["expenses.txt"]).not.toBe(
    validation.cases[0].seedFiles["expenses.txt"],
  );
  expect(
    validation.cases[0].assertions.some(
      (a) => a.type === "callReturn" && a.function === "make_report",
    ),
  ).toBe(true);
  expect(
    validation.cases[0].assertions.some(
      (a) => a.type === "classScenario" && a.className === "Journal",
    ),
  ).toBe(true);
});

test("named functions are checked with a real additional call", () => {
  const validation = getValidation(getLevel(75).challenge.validationId);
  expect(validation.cases[0].assertions).toContainEqual({
    type: "callStdout",
    function: "signal",
    args: [],
    value: "Trail ready",
  });
});
