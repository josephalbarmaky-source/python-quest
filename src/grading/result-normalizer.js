import { getLevel } from "../curriculum/index.js";
import { TOTAL_LEVELS } from "../persistence/defaults.js";
import { GENERIC_ERROR_FEEDBACK, resolveFeedback } from "./feedback.js";

export const RESULT_CATEGORIES = Object.freeze([
  "unavailable",
  "unsafe",
  "syntax",
  "future-concept",
  "missing-requirement",
  "runtime-exception",
  "visible-mismatch",
  "hidden-mismatch",
  "pass",
]);

const AVAILABLE_RUNTIME_STATES = new Set(["ready", "running"]);
const UNSAFE_FAILURES = new Set(["source_too_large", "unsafe_capability"]);
const MISSING_FAILURES = new Set([
  "missing_requirement",
  "forbidden_requirement",
]);
const RUNTIME_FAILURES = new Set([
  "runtime_exception",
  "output_limit",
  "harness_error",
]);

const UNAVAILABLE_MESSAGE = "Python engine is unavailable. Retry Python.";
const VISIBLE_MISMATCH_MESSAGE =
  "Your code runs, but the output is not right yet.";

function protocolFailureCode(error) {
  return error?.code === "INVALID_PROTOCOL" &&
    error?.path === "message.code" &&
    /20 KiB limit/i.test(error?.message ?? "")
    ? "source_too_large"
    : null;
}

function categoryFor({ runtimeStatus, result, error }) {
  if (
    !AVAILABLE_RUNTIME_STATES.has(runtimeStatus) ||
    result?.status === "timeout" ||
    result?.status === "stopped"
  ) {
    return "unavailable";
  }

  const failureCode =
    result?.grading?.failureCode ?? protocolFailureCode(error);
  const errorType = result?.visible?.error?.type;
  if (UNSAFE_FAILURES.has(failureCode)) {
    return "unsafe";
  }
  if (
    failureCode === "syntax_error" ||
    errorType === "SyntaxError" ||
    errorType === "IndentationError"
  ) {
    return "syntax";
  }
  if (failureCode === "future_concept") {
    return "future-concept";
  }
  if (MISSING_FAILURES.has(failureCode)) {
    return "missing-requirement";
  }
  if (RUNTIME_FAILURES.has(failureCode) || result?.visible?.error) {
    return "runtime-exception";
  }
  if (
    failureCode === "visible_mismatch" ||
    result?.grading?.visiblePassed === false
  ) {
    return "visible-mismatch";
  }
  if (
    failureCode === "hidden_mismatch" ||
    result?.grading?.hiddenPassed === false
  ) {
    return "hidden-mismatch";
  }
  if (
    result?.status === "passed" &&
    result.grading?.sourcePassed === true &&
    result.grading?.visiblePassed === true &&
    result.grading?.hiddenPassed === true
  ) {
    return "pass";
  }
  return "runtime-exception";
}

function visibleExpected(validation) {
  const visibleCase = validation?.cases?.find(
    (testCase) => testCase.visibility === "visible",
  );
  const assertion = visibleCase?.assertions?.find(
    (candidate) => candidate.type === "stdoutExact",
  );
  return typeof assertion?.value === "string" ? assertion.value : null;
}

function messageFor({ category, level, levelId, result, error, failureCode }) {
  const errorType = result?.visible?.error?.type;
  if (category === "unavailable") {
    return typeof error?.message === "string" && error.message
      ? error.message
      : UNAVAILABLE_MESSAGE;
  }
  if (category === "pass") {
    return level?.challenge?.success ?? "All checks passed.";
  }
  if (category === "visible-mismatch") {
    if (!result?.check?.path) return VISIBLE_MISMATCH_MESSAGE;
    return result.check.actual === null
      ? `Your code runs, but it did not create ${result.check.path}.`
      : `Your code runs, but ${result.check.path} is not right yet.`;
  }
  if (category === "runtime-exception") {
    return (
      // The harness words this one for the limit that was actually reached.
      (errorType === "ImportError" ? result.visible.error.message : null) ??
      GENERIC_ERROR_FEEDBACK[errorType] ??
      result?.visible?.error?.message ??
      error?.message ??
      "Python stopped before this run could finish."
    );
  }
  if (category === "unsafe" && result?.visible?.error?.message)
    return result.visible.error.message;
  return resolveFeedback({ levelId, failureCode, errorType });
}

// The input, expected output and actual output of the test that failed.
function failedCheck(result) {
  const check = result?.check;
  if (!check) return null;
  return {
    ...check,
    message: check.error
      ? (GENERIC_ERROR_FEEDBACK[check.error.type] ?? check.error.message)
      : null,
  };
}

function authoredDiagnostic(levelId, result, message) {
  const feedbackKey = result?.grading?.feedbackKey;
  if (!feedbackKey) {
    return null;
  }
  const diagnostic = resolveFeedback({ levelId, feedbackKey });
  return diagnostic === message ? null : diagnostic;
}

export function normalizeResult({
  level: suppliedLevel = null,
  levelId: suppliedLevelId = suppliedLevel?.id,
  validation = null,
  runtimeStatus = "ready",
  result = null,
  error = null,
} = {}) {
  const levelId = suppliedLevelId;
  const level =
    suppliedLevel ??
    (Number.isInteger(levelId) && levelId >= 1 && levelId <= TOTAL_LEVELS
      ? getLevel(levelId)
      : null);
  const failureCode =
    result?.grading?.failureCode ?? protocolFailureCode(error);
  const category = categoryFor({ runtimeStatus, result, error });
  const message = messageFor({
    category,
    level,
    levelId,
    result,
    error,
    failureCode,
  });
  const visibleMismatch = category === "visible-mismatch" && !result?.previewed;

  return {
    status:
      category === "pass"
        ? "passed"
        : category === "unavailable"
          ? "unavailable"
          : "failed",
    category,
    message,
    diagnostic: authoredDiagnostic(levelId, result, message),
    expected: visibleMismatch ? visibleExpected(validation) : null,
    actual: visibleMismatch ? (result?.visible?.stdout ?? "") : null,
    failureCode,
    check: failedCheck(result),
    previewed: result?.previewed === true,
    visible: {
      stdout: result?.visible?.stdout ?? "",
      stderr: result?.visible?.stderr ?? "",
      inputs: Array.isArray(result?.visible?.inputs)
        ? result.visible.inputs
        : [],
      error: result?.visible?.error ?? null,
      durationMs: result?.visible?.durationMs ?? 0,
      truncated: result?.visible?.truncated === true,
    },
    verified: category === "pass",
  };
}
