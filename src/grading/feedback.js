import { levels } from "../curriculum/index.js";

export const GENERIC_ERROR_FEEDBACK = Object.freeze({
  SyntaxError:
    "Python could not read this line. Check punctuation, quotes, and colons.",
  IndentationError:
    "Python uses indentation to group code. Align this block with four spaces.",
  NameError:
    "Python does not know that name yet. Check spelling and whether you assigned it first.",
  TypeError:
    "These values cannot be used together. You may need int() or float() to turn text into a number.",
  ValueError:
    "Python cannot use this value. For example, int() cannot read a decimal or a word.",
  IndexError:
    "That list position does not exist. Remember that the first position is 0.",
  KeyError:
    "That dictionary does not contain the requested key. Check its exact spelling.",
  ZeroDivisionError: "A number cannot be divided by zero.",
  EOFError:
    "Your program asked for more input than there is. Count your input() calls.",
});

export const VALIDATOR_FEEDBACK = Object.freeze({
  source_too_large:
    "Your code is longer than this mission can run. Keep it under 20 KiB.",
  unsafe_capability:
    "Trailcraft blocks this tool to keep the page safe. Try solving the task another way.",
  syntax_error: GENERIC_ERROR_FEEDBACK.SyntaxError,
  future_concept:
    "That tool appears later on the trail. Solve this mission with the ideas unlocked so far.",
  missing_requirement:
    "This run did not pass yet. Compare your output with the expected output.",
  forbidden_requirement:
    "This mission asks for a different structure. Remove the disallowed shortcut and try again.",
  hidden_mismatch:
    "It works with the sample input, but not with another input.",
});

const authoredFeedback = Object.freeze(
  Object.fromEntries(
    levels.map((level) => [
      level.id,
      Object.freeze({ ...level.challenge.feedback }),
    ]),
  ),
);

export function resolveFeedback({
  levelId,
  feedbackKey,
  failureCode,
  errorType,
} = {}) {
  const authored = authoredFeedback[levelId]?.[feedbackKey];
  if (authored) {
    return authored;
  }
  if (GENERIC_ERROR_FEEDBACK[errorType]) {
    return GENERIC_ERROR_FEEDBACK[errorType];
  }
  if (VALIDATOR_FEEDBACK[feedbackKey]) {
    return VALIDATOR_FEEDBACK[feedbackKey];
  }
  if (VALIDATOR_FEEDBACK[failureCode]) {
    return VALIDATOR_FEEDBACK[failureCode];
  }
  return VALIDATOR_FEEDBACK.missing_requirement;
}

export function allFeedbackMessages() {
  return [
    ...Object.values(GENERIC_ERROR_FEEDBACK),
    ...Object.values(VALIDATOR_FEEDBACK),
    ...Object.values(authoredFeedback).flatMap(Object.values),
  ];
}
