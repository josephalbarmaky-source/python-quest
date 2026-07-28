import { levels } from "../curriculum/index.js";

export const GENERIC_ERROR_FEEDBACK = Object.freeze({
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
});

export const VALIDATOR_FEEDBACK = Object.freeze({
  source_too_large:
    "Your code is longer than this mission can run. Keep it under 20 KiB.",
  unsafe_capability:
    "That capability is unavailable in Python Quest. Use only the tools introduced on the trail.",
  syntax_error: GENERIC_ERROR_FEEDBACK.SyntaxError,
  future_concept:
    "That tool appears later on the trail. Solve this mission with the ideas unlocked so far.",
  missing_requirement:
    "Your code is missing one structure requested by this mission. Re-read the challenge constraints.",
  forbidden_requirement:
    "This mission asks for a different structure. Remove the disallowed shortcut and try again.",
  hidden_mismatch:
    "Your example works, but another allowed input found a gap. Re-read the mission and avoid hard-coded values.",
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
