import { describe, expect, test } from "vitest";

import { levels } from "../../src/curriculum/index.js";
import {
  GENERIC_ERROR_FEEDBACK,
  VALIDATOR_FEEDBACK,
  allFeedbackMessages,
  resolveFeedback,
} from "../../src/grading/feedback.js";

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
  EOFError:
    "The program asked for more input than this mission provides.",
};

describe("Task 21 feedback catalog", () => {
  test("maps generic Python errors to the exact locked learner copy", () => {
    expect(GENERIC_ERROR_FEEDBACK).toEqual(EXACT_GENERIC_ERRORS);
    for (const [errorType, message] of Object.entries(
      EXACT_GENERIC_ERRORS,
    )) {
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
