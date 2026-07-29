import { describe, expect, test } from "vitest";

import { levels } from "../../src/curriculum/index.js";
import {
  GENERIC_ERROR_FEEDBACK,
  VALIDATOR_FEEDBACK,
  allFeedbackMessages,
  resolveFeedback,
} from "../../src/grading/feedback.js";
import {
  RESULT_CATEGORIES,
  normalizeResult,
} from "../../src/grading/result-normalizer.js";

const EXACT_GENERIC_ERRORS = {
  SyntaxError:
    "Python could not read this line. Check punctuation, quotes, and colons.",
  IndentationError:
    "Python uses indentation to group code. Align this block with four spaces.",
  NameError:
    "Python does not know that name yet. Check spelling and whether you assigned it first.",
  TypeError:
    "These values cannot be used together in that way. Check whether text needs conversion.",
  ValueError:
    "The value has the right general type, but Python cannot convert or use its contents.",
  IndexError:
    "That list position does not exist. Remember that the first position is 0.",
  KeyError:
    "That dictionary does not contain the requested key. Check its exact spelling.",
  ZeroDivisionError: "A number cannot be divided by zero.",
  EOFError: "The program asked for more input than this mission provides.",
};

describe("Task 21 feedback catalog", () => {
  test("maps generic Python errors to the exact locked learner copy", () => {
    expect(GENERIC_ERROR_FEEDBACK).toEqual(EXACT_GENERIC_ERRORS);
    for (const [errorType, message] of Object.entries(EXACT_GENERIC_ERRORS)) {
      expect(resolveFeedback({ errorType })).toBe(message);
    }
  });

  test("resolves every authored level feedback key without rewriting copy", () => {
    for (const level of levels) {
      for (const [feedbackKey, message] of Object.entries(
        level.challenge.feedback,
      )) {
        expect(
          resolveFeedback({ levelId: level.id, feedbackKey }),
          `level ${level.id}: ${feedbackKey}`,
        ).toBe(message);
      }
    }
  });

  test("maps every stable source validator code", () => {
    for (const code of [
      "source_too_large",
      "unsafe_capability",
      "syntax_error",
      "future_concept",
      "missing_requirement",
      "forbidden_requirement",
      "hidden_mismatch",
    ]) {
      expect(VALIDATOR_FEEDBACK[code]).toEqual(expect.any(String));
      expect(resolveFeedback({ failureCode: code })).toBe(
        VALIDATOR_FEEDBACK[code],
      );
    }
    expect(VALIDATOR_FEEDBACK.future_concept).toBe(
      "That tool appears later on the trail. Solve this mission with the ideas unlocked so far.",
    );
    expect(VALIDATOR_FEEDBACK.hidden_mismatch).toBe(
      "Your example works, but another allowed input found a gap. Re-read the mission and avoid hard-coded values.",
    );
  });

  test("contains no shame language and fails closed for unknown keys", () => {
    const shame = /\b(?:easy|obvious|stupid|dumb|trivial)\b/i;
    expect(allFeedbackMessages()).not.toEqual([]);
    for (const message of allFeedbackMessages()) {
      expect(message).not.toMatch(shame);
    }
    expect(
      resolveFeedback({
        levelId: 1,
        feedbackKey: "not-authored",
        failureCode: "not-known",
      }),
    ).toBe(VALIDATOR_FEEDBACK.missing_requirement);
  });
});

function runnerResult({
  status = "failed",
  failureCode = "visible_mismatch",
  feedbackKey = null,
  sourcePassed = true,
  visiblePassed = false,
  hiddenPassed = false,
  error = null,
} = {}) {
  return {
    requestId: "task-23-result",
    status,
    visible: {
      stdout: "actual",
      stderr: "",
      inputs: [],
      error,
      durationMs: 1,
      truncated: false,
    },
    grading: {
      sourcePassed,
      visiblePassed,
      hiddenPassed,
      failureCode,
      feedbackKey,
    },
  };
}

describe("Task 23 result normalization", () => {
  test("maps an oversized UTF-8 source protocol rejection to stable learner feedback", () => {
    const normalized = normalizeResult({
      levelId: 1,
      runtimeStatus: "ready",
      error: {
        name: "RuntimeProtocolError",
        code: "INVALID_PROTOCOL",
        path: "message.code",
        message: "message.code: source exceeds the 20 KiB limit",
      },
    });

    expect(normalized).toMatchObject({
      status: "failed",
      category: "unsafe",
      failureCode: "source_too_large",
      message: VALIDATOR_FEEDBACK.source_too_large,
    });
  });

  test("applies the locked feedback priority before selecting learner copy", () => {
    const syntaxError = {
      type: "SyntaxError",
      message: "raw parser detail",
      traceback: "Line 1, column 1",
    };
    const runtimeError = {
      type: "NameError",
      message: "raw runtime detail",
      traceback: "technical",
    };
    const cases = [
      {
        expected: "unavailable",
        input: {
          runtimeStatus: "failed",
          result: runnerResult({ failureCode: "unsafe_capability" }),
        },
      },
      {
        expected: "unsafe",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "unsafe_capability",
            error: syntaxError,
            sourcePassed: false,
          }),
        },
      },
      {
        expected: "syntax",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "future_concept",
            error: syntaxError,
            sourcePassed: false,
          }),
        },
      },
      {
        expected: "future-concept",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "future_concept",
            sourcePassed: false,
          }),
        },
      },
      {
        expected: "missing-requirement",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "missing_requirement",
            sourcePassed: false,
          }),
        },
      },
      {
        expected: "runtime-exception",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "visible_mismatch",
            error: runtimeError,
          }),
        },
      },
      {
        expected: "visible-mismatch",
        input: {
          runtimeStatus: "ready",
          result: runnerResult(),
        },
      },
      {
        expected: "hidden-mismatch",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            failureCode: "hidden_mismatch",
            visiblePassed: true,
          }),
        },
      },
      {
        expected: "pass",
        input: {
          runtimeStatus: "ready",
          result: runnerResult({
            status: "passed",
            failureCode: null,
            sourcePassed: true,
            visiblePassed: true,
            hiddenPassed: true,
          }),
        },
      },
    ];

    expect(RESULT_CATEGORIES).toEqual(cases.map(({ expected }) => expected));
    for (const { expected, input } of cases) {
      expect(normalizeResult({ levelId: 1, ...input }).category, expected).toBe(
        expected,
      );
    }
  });

  test("keeps hidden data private and exposes safe visible comparison details", () => {
    const validation = {
      cases: [
        {
          id: "visible",
          visibility: "visible",
          assertions: [
            { type: "stdoutExact", value: "expected" },
            { type: "inputsConsumed", count: 0 },
          ],
        },
        {
          id: "hidden",
          visibility: "hidden",
          assertions: [{ type: "stdoutExact", value: "secret" }],
        },
      ],
    };
    const visible = normalizeResult({
      levelId: 1,
      runtimeStatus: "ready",
      validation,
      result: runnerResult(),
    });
    const hidden = normalizeResult({
      levelId: 1,
      runtimeStatus: "ready",
      validation,
      result: runnerResult({
        failureCode: "hidden_mismatch",
        visiblePassed: true,
      }),
    });

    expect(visible).toMatchObject({
      status: "failed",
      expected: "expected",
      actual: "actual",
    });
    expect(hidden).toMatchObject({
      status: "failed",
      expected: null,
      actual: null,
      message:
        "Your example works, but another allowed input found a gap. Re-read the mission and avoid hard-coded values.",
    });
    expect(JSON.stringify(hidden)).not.toContain("secret");
  });
});
