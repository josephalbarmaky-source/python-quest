import { describe, expect, test } from "vitest";

const inputRequestsModule =
  await import("../../src/editor/input-requests.js").catch(() => ({}));
const describeInputRequests = inputRequestsModule.describeInputRequests;

describe("Python input request metadata", () => {
  test("derives ordered labels from simple and converted assignments", () => {
    const code = [
      'name = input("What is your name? ")',
      'age = int(input("How old are you? "))',
    ].join("\n");

    expect(describeInputRequests?.(code, 2)).toEqual([
      { label: "Name", prompt: "What is your name? " },
      { label: "Age", prompt: "How old are you? " },
    ]);
  });

  test("humanizes three safe variable names in program order", () => {
    const code = [
      'first_name = input("First name? ")',
      'pack_count = int(input("Pack count? "))',
      'route_code = str(input("Route code? "))',
    ].join("\n");

    expect(describeInputRequests?.(code, 3)).toEqual([
      { label: "First name", prompt: "First name? " },
      { label: "Pack count", prompt: "Pack count? " },
      { label: "Route code", prompt: "Route code? " },
    ]);
  });

  test("uses prompt text when an input has no safe assignment target", () => {
    const code = [
      'input("Choose a route: ")',
      'profile["name"] = input("Call sign? ")',
      'left, right = input("Coordinates? ")',
    ].join("\n");

    expect(describeInputRequests?.(code, 3)).toEqual([
      { label: "Choose a route", prompt: "Choose a route: " },
      { label: "Call sign", prompt: "Call sign? " },
      { label: "Coordinates", prompt: "Coordinates? " },
    ]);
  });

  test("uses generic labels only when neither a safe name nor prompt exists", () => {
    expect(describeInputRequests?.("input()\ninput()", 3)).toEqual([
      { label: "Answer 1", prompt: "" },
      { label: "Answer 2", prompt: "" },
      { label: "Answer 3", prompt: "" },
    ]);
  });

  test("reads single-quoted prompt text without evaluating learner code", () => {
    expect(
      describeInputRequests?.(
        String.raw`trail_name = input('Trail\'s name? ')`,
        1,
      ),
    ).toEqual([{ label: "Trail name", prompt: "Trail's name? " }]);
  });
});
