import { IN_CLAUDE } from "../app/edition.js";
export const MAX_SOURCE_BYTES = 20 * 1024;
export const MAX_INPUT_VALUES = 16;
// The first visit on claude.ai downloads Python over the network.
export const STARTUP_TIMEOUT_MS = IN_CLAUDE ? 180_000 : 30_000;
export const REGULAR_TIMEOUT_MS = 3_000;
export const EXTENDED_TIMEOUT_MS = 5_000;
export const HARD_TIMEOUT_GRACE_MS = 1_000;

export const RUNTIME_STATES = Object.freeze([
  "idle",
  "loading",
  "ready",
  "running",
  "stopping",
  "restarting",
  "failed",
]);

const WORKER_STATUS_TYPES = new Set(["loading", "ready", "running"]);
const RESULT_STATUS_TYPES = new Set([
  "passed",
  "failed",
  "error",
  "timeout",
  "stopped",
]);
const EXTENDED_LEVEL_KINDS = new Set(["checkpoint", "project", "final"]);
const textEncoder = new TextEncoder();

export class RuntimeProtocolError extends TypeError {
  constructor(message, path = "message") {
    super(`${path}: ${message}`);
    this.name = "RuntimeProtocolError";
    this.code = "INVALID_PROTOCOL";
    this.path = path;
  }
}

function fail(message, path) {
  throw new RuntimeProtocolError(message, path);
}

function isPlainRecord(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

function assertPlainRecord(value, path) {
  if (!isPlainRecord(value)) {
    fail("must be a plain object", path);
  }
}

function assertExactKeys(value, required, optional, path) {
  const allowed = new Set([...required, ...optional]);
  for (const key of Reflect.ownKeys(value)) {
    if (typeof key !== "string" || !allowed.has(key)) {
      fail(`unknown key ${String(key)}`, path);
    }
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (!descriptor?.enumerable || !("value" in descriptor)) {
      fail(`key ${key} must be an enumerable data property`, path);
    }
  }
  for (const key of required) {
    if (!Object.prototype.hasOwnProperty.call(value, key)) {
      fail(`missing key ${key}`, path);
    }
  }
}

function assertString(value, path, { empty = true } = {}) {
  if (typeof value !== "string" || (!empty && value.length === 0)) {
    fail(empty ? "must be a string" : "must be a non-empty string", path);
  }
}

function assertOptionalString(value, path) {
  if (value !== null && typeof value !== "string") {
    fail("must be a string or null", path);
  }
}

function assertBoolean(value, path) {
  if (typeof value !== "boolean") {
    fail("must be a boolean", path);
  }
}

function assertNonNegativeNumber(value, path) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    fail("must be a finite non-negative number", path);
  }
}

function assertPositiveInteger(value, path) {
  if (!Number.isInteger(value) || value <= 0) {
    fail("must be a positive integer", path);
  }
}

function assertRequestId(value, path = "message.requestId") {
  assertString(value, path, { empty: false });
}

function assertPlainData(value, path, seen = new Set()) {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      fail("plain data numbers must be finite", path);
    }
    return;
  }
  if (typeof value !== "object") {
    fail("must contain only plain data", path);
  }
  if (seen.has(value)) {
    fail("plain data cannot be cyclic", path);
  }
  seen.add(value);
  if (Array.isArray(value)) {
    const keys = Reflect.ownKeys(value);
    const expected = new Set([
      ...Array.from({ length: value.length }, (_, index) => String(index)),
      "length",
    ]);
    if (
      keys.length !== expected.size ||
      keys.some((key) => typeof key !== "string" || !expected.has(key))
    ) {
      fail("arrays cannot have holes or custom properties", path);
    }
    value.forEach((item, index) =>
      assertPlainData(item, `${path}[${index}]`, seen),
    );
  } else {
    assertPlainRecord(value, path);
    for (const key of Reflect.ownKeys(value)) {
      if (typeof key !== "string") {
        fail("plain data cannot contain symbol keys", path);
      }
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (!descriptor?.enumerable || !("value" in descriptor)) {
        fail(`key ${key} must be an enumerable data property`, path);
      }
      assertPlainData(descriptor.value, `${path}.${key}`, seen);
    }
  }
  seen.delete(value);
}

function assertSharedArrayBuffer(value, path) {
  if (
    typeof SharedArrayBuffer === "undefined" ||
    !(value instanceof SharedArrayBuffer)
  ) {
    fail("must be a SharedArrayBuffer", path);
  }
  if (value.byteLength < Int32Array.BYTES_PER_ELEMENT) {
    fail("must hold at least one interrupt signal", path);
  }
}

function assertInitMessage(message) {
  assertExactKeys(
    message,
    ["type", "requestId", "indexURL"],
    ["interruptBuffer"],
    "message",
  );
  assertRequestId(message.requestId);
  assertString(message.indexURL, "message.indexURL", { empty: false });
  if (Object.prototype.hasOwnProperty.call(message, "interruptBuffer")) {
    assertSharedArrayBuffer(message.interruptBuffer, "message.interruptBuffer");
  }
}

function assertRunMessage(message) {
  assertExactKeys(
    message,
    ["type", "requestId", "level", "validation", "code"],
    ["previewInputs"],
    "message",
  );
  assertRequestId(message.requestId);
  assertPlainData(message.level, "message.level");
  assertPlainRecord(message.level, "message.level");
  assertPlainData(message.validation, "message.validation");
  assertPlainRecord(message.validation, "message.validation");
  assertString(message.code, "message.code");
  if (textEncoder.encode(message.code).byteLength > MAX_SOURCE_BYTES) {
    fail("source exceeds the 20 KiB limit", "message.code");
  }
  if (Object.prototype.hasOwnProperty.call(message, "previewInputs")) {
    if (
      !Array.isArray(message.previewInputs) ||
      message.previewInputs.length > MAX_INPUT_VALUES ||
      message.previewInputs.some((value) => typeof value !== "string")
    ) {
      fail(
        "must be an array of at most sixteen strings",
        "message.previewInputs",
      );
    }
  }
}

export function assertMainToWorkerMessage(message) {
  assertPlainRecord(message, "message");
  if (message.type === "init") {
    assertInitMessage(message);
    return message;
  }
  if (message.type === "run") {
    assertRunMessage(message);
    return message;
  }
  fail(`unknown message type ${String(message.type)}`, "message.type");
}

function assertStatusMessage(message) {
  assertExactKeys(message, ["type", "status"], ["requestId"], "message");
  if (Object.prototype.hasOwnProperty.call(message, "requestId")) {
    assertRequestId(message.requestId);
  }
  if (!WORKER_STATUS_TYPES.has(message.status)) {
    fail(`unknown Worker status ${String(message.status)}`, "message.status");
  }
}

function assertProgressMessage(message) {
  assertExactKeys(
    message,
    ["type", "requestId", "stage", "completedCases", "totalCases"],
    [],
    "message",
  );
  assertRequestId(message.requestId);
  if (message.stage !== "hidden-checking") {
    fail(`unknown progress stage ${String(message.stage)}`, "message.stage");
  }
  assertPositiveInteger(message.completedCases, "message.completedCases");
  assertPositiveInteger(message.totalCases, "message.totalCases");
  if (message.completedCases >= message.totalCases) {
    fail(
      "completedCases must be less than totalCases",
      "message.completedCases",
    );
  }
}

function assertVisibleError(error, path) {
  if (error === null) {
    return;
  }
  assertPlainRecord(error, path);
  assertExactKeys(error, ["type", "message", "traceback"], [], path);
  assertString(error.type, `${path}.type`, { empty: false });
  assertString(error.message, `${path}.message`);
  assertString(error.traceback, `${path}.traceback`);
}

function assertInputs(inputs, path) {
  if (!Array.isArray(inputs)) {
    fail("must be an array", path);
  }
  inputs.forEach((entry, index) => {
    const entryPath = `${path}[${index}]`;
    assertPlainRecord(entry, entryPath);
    assertExactKeys(entry, ["prompt", "answer"], [], entryPath);
    assertString(entry.prompt, `${entryPath}.prompt`);
    assertString(entry.answer, `${entryPath}.answer`);
  });
}

function assertVisibleResult(visible, path) {
  assertPlainRecord(visible, path);
  assertExactKeys(
    visible,
    ["stdout", "stderr", "inputs", "error", "durationMs", "truncated"],
    [],
    path,
  );
  assertString(visible.stdout, `${path}.stdout`);
  assertString(visible.stderr, `${path}.stderr`);
  assertInputs(visible.inputs, `${path}.inputs`);
  assertVisibleError(visible.error, `${path}.error`);
  assertNonNegativeNumber(visible.durationMs, `${path}.durationMs`);
  assertBoolean(visible.truncated, `${path}.truncated`);
}

function assertGradingResult(grading, path) {
  assertPlainRecord(grading, path);
  assertExactKeys(
    grading,
    [
      "sourcePassed",
      "visiblePassed",
      "hiddenPassed",
      "failureCode",
      "feedbackKey",
    ],
    [],
    path,
  );
  assertBoolean(grading.sourcePassed, `${path}.sourcePassed`);
  assertBoolean(grading.visiblePassed, `${path}.visiblePassed`);
  assertBoolean(grading.hiddenPassed, `${path}.hiddenPassed`);
  assertOptionalString(grading.failureCode, `${path}.failureCode`);
  assertOptionalString(grading.feedbackKey, `${path}.feedbackKey`);
}

function assertCheck(check, path) {
  assertPlainRecord(check, path);
  assertExactKeys(
    check,
    ["hidden", "inputs", "path", "expected", "actual", "error"],
    [],
    path,
  );
  assertBoolean(check.hidden, `${path}.hidden`);
  if (
    !Array.isArray(check.inputs) ||
    check.inputs.some((value) => typeof value !== "string")
  ) {
    fail("must be an array of strings", `${path}.inputs`);
  }
  assertOptionalString(check.path, `${path}.path`);
  assertOptionalString(check.expected, `${path}.expected`);
  assertOptionalString(check.actual, `${path}.actual`);
  if (check.error !== null) {
    assertPlainRecord(check.error, `${path}.error`);
    assertExactKeys(check.error, ["type", "message"], [], `${path}.error`);
    assertString(check.error.type, `${path}.error.type`, { empty: false });
    assertString(check.error.message, `${path}.error.message`);
  }
}

function assertRunnerResult(result, outerRequestId) {
  assertPlainRecord(result, "message.result");
  assertExactKeys(
    result,
    ["requestId", "status", "visible", "grading"],
    ["previewed", "check"],
    "message.result",
  );
  assertRequestId(result.requestId, "message.result.requestId");
  if (result.requestId !== outerRequestId) {
    fail("must match the outer requestId", "message.result.requestId");
  }
  if (!RESULT_STATUS_TYPES.has(result.status)) {
    fail(
      `unknown result status ${String(result.status)}`,
      "message.result.status",
    );
  }
  assertVisibleResult(result.visible, "message.result.visible");
  assertGradingResult(result.grading, "message.result.grading");
  if (Object.prototype.hasOwnProperty.call(result, "previewed")) {
    assertBoolean(result.previewed, "message.result.previewed");
  }
  if (Object.prototype.hasOwnProperty.call(result, "check")) {
    assertCheck(result.check, "message.result.check");
  }
}

function assertResultMessage(message) {
  assertExactKeys(message, ["type", "requestId", "result"], [], "message");
  assertRequestId(message.requestId);
  assertRunnerResult(message.result, message.requestId);
}

function assertFatalMessage(message) {
  assertExactKeys(message, ["type", "error"], ["requestId"], "message");
  if (Object.prototype.hasOwnProperty.call(message, "requestId")) {
    assertRequestId(message.requestId);
  }
  assertPlainRecord(message.error, "message.error");
  assertExactKeys(message.error, ["name", "message"], [], "message.error");
  assertString(message.error.name, "message.error.name", { empty: false });
  assertString(message.error.message, "message.error.message");
}

export function assertWorkerToMainMessage(message) {
  assertPlainRecord(message, "message");
  if (message.type === "status") {
    assertStatusMessage(message);
  } else if (message.type === "progress") {
    assertProgressMessage(message);
  } else if (message.type === "result") {
    assertResultMessage(message);
  } else if (message.type === "fatal") {
    assertFatalMessage(message);
  } else {
    fail(`unknown message type ${String(message.type)}`, "message.type");
  }
  return message;
}

export function createInitMessage({ requestId, indexURL, interruptBuffer }) {
  const message = {
    type: "init",
    requestId,
    indexURL,
    ...(interruptBuffer ? { interruptBuffer } : {}),
  };
  return assertMainToWorkerMessage(message);
}

export function createRunMessage({
  requestId,
  level,
  validation,
  code,
  previewInputs,
}) {
  return assertMainToWorkerMessage({
    type: "run",
    requestId,
    level,
    validation,
    code,
    ...(previewInputs === undefined ? {} : { previewInputs }),
  });
}

export function softTimeoutForLevel(level) {
  return EXTENDED_LEVEL_KINDS.has(level?.kind)
    ? EXTENDED_TIMEOUT_MS
    : REGULAR_TIMEOUT_MS;
}
