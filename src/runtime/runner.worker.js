import { loadPyodide } from "pyodide";

import { IN_CLAUDE } from "../app/edition.js";
import PYTHON_HARNESS_SOURCE from "./harness.py?raw";
import { assertMainToWorkerMessage } from "./protocol.js";
import { loadStandardLibrary } from "./standard-library.js";

const REMOVED_CAPABILITIES = Object.freeze([
  "fetch",
  "WebSocket",
  "EventSource",
  "XMLHttpRequest",
  "indexedDB",
]);

function normalizeError(error) {
  return {
    name:
      typeof error?.name === "string" && error.name
        ? error.name
        : "RuntimeInitializationError",
    message:
      typeof error?.message === "string" && error.message
        ? error.message
        : "Pyodide initialization failed",
  };
}

function removeCapability(scope, name) {
  try {
    Reflect.deleteProperty(scope, name);
    if (typeof scope[name] !== "undefined") {
      Object.defineProperty(scope, name, {
        value: undefined,
        writable: false,
        configurable: true,
      });
    }
  } catch {
    // A non-configurable browser capability is left in place as documented.
  }
}

// Say which input the program was tested with and how its output differed, so
// the learner can see the problem instead of guessing at it.
function describeCheck(testCase, caseResult, hidden) {
  const { mismatch } = caseResult;
  const error = caseResult.visible.error;
  return {
    hidden,
    inputs: [...(testCase.inputs ?? [])],
    path: mismatch?.path ?? null,
    expected:
      mismatch?.expected ??
      testCase.assertions?.find(({ type }) => type?.startsWith("stdout"))
        ?.value ??
      null,
    actual: mismatch ? mismatch.actual : caseResult.visible.stdout,
    error: error ? { type: error.type, message: error.message } : null,
  };
}

async function loadWithTextLibrary(options) {
  const stdLibURL = await loadStandardLibrary(options.indexURL);
  try {
    return await loadPyodide({ ...options, stdLibURL });
  } finally {
    URL.revokeObjectURL(stdLibURL);
  }
}

export function createWorkerBootstrap({
  scope,
  sendMessage,
  loadRuntime = loadPyodide,
  stdout = () => {},
  stderr = () => {},
}) {
  let state = "idle";
  let runtime = null;

  function runPythonJson(functionName, payload) {
    const payloadName = "__pq_runtime_payload_json";
    runtime.globals.set(payloadName, JSON.stringify(payload));
    try {
      return JSON.parse(runtime.runPython(`${functionName}(${payloadName})`));
    } finally {
      runtime.globals.delete(payloadName);
    }
  }

  function harnessErrorVisible(message, durationMs = 0) {
    return {
      stdout: "",
      stderr: "",
      inputs: [],
      error: {
        type: "HarnessError",
        message,
        traceback: "",
      },
      durationMs,
      truncated: false,
    };
  }

  function sendResult(requestId, result) {
    state = "ready";
    sendMessage({
      type: "result",
      requestId,
      result,
    });
  }

  function resultForVisibleFailure(
    requestId,
    caseResult,
    visible = caseResult.visible,
    previewed = false,
    check = null,
  ) {
    const outcomes = {
      assertion_failed: {
        status: "failed",
        failureCode: "visible_mismatch",
      },
      output_limit: {
        status: "error",
        failureCode: "output_limit",
      },
      runtime_error: {
        status: "error",
        failureCode: "runtime_exception",
      },
      harness_error: {
        status: "error",
        failureCode: "harness_error",
      },
    };
    const outcome = outcomes[caseResult.outcome] ?? {
      status: "error",
      failureCode: "harness_error",
    };
    return {
      requestId,
      status: outcome.status,
      visible,
      ...(previewed ? { previewed: true } : {}),
      ...(check ? { check } : {}),
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        hiddenPassed: false,
        failureCode: outcome.failureCode,
        feedbackKey: null,
      },
    };
  }

  function validateCases(validation) {
    const cases = validation?.cases;
    if (!Array.isArray(cases)) {
      return "Validation cases must be an array.";
    }
    if (cases.length === 0 || cases.length > 6) {
      return "A validation must contain between 1 and 6 cases.";
    }
    const visibleCases = cases.filter(
      (testCase) => testCase?.visibility === "visible",
    );
    if (visibleCases.length !== 1) {
      return "A validation must contain exactly one visible case.";
    }
    return null;
  }

  function executeRun(message) {
    state = "running";
    sendMessage({
      type: "status",
      requestId: message.requestId,
      status: "running",
    });
    const startedAt = performance.now();
    let policy;
    try {
      policy = runPythonJson("_pq_analyze_source_json", {
        code: message.code,
        level: message.level,
        validation: message.validation,
      });
    } catch (error) {
      state = "failed";
      sendMessage({
        type: "fatal",
        requestId: message.requestId,
        error: normalizeError(error),
      });
      return;
    }
    if (!policy.ok) {
      sendResult(message.requestId, {
        requestId: message.requestId,
        status: "failed",
        visible: {
          stdout: "",
          stderr: "",
          inputs: [],
          error: policy.error,
          durationMs: performance.now() - startedAt,
          truncated: false,
        },
        grading: {
          sourcePassed: false,
          visiblePassed: false,
          hiddenPassed: false,
          failureCode: policy.failureCode,
          feedbackKey: policy.feedbackKey,
        },
      });
      return;
    }
    const caseError = validateCases(message.validation);
    if (caseError) {
      sendResult(message.requestId, {
        requestId: message.requestId,
        status: "error",
        visible: harnessErrorVisible(caseError, performance.now() - startedAt),
        grading: {
          sourcePassed: true,
          visiblePassed: false,
          hiddenPassed: false,
          failureCode: "harness_error",
          feedbackKey: null,
        },
      });
      return;
    }

    const cases = message.validation.cases;
    const visibleCase = cases.find(
      (testCase) => testCase.visibility === "visible",
    );
    const hiddenCases = cases.filter(
      (testCase) => testCase.visibility === "hidden",
    );
    const explainChecks = message.validation.policy?.grading === "output";
    let remainingOutputBytes = 64 * 1024;
    let previewResult = null;
    if (Array.isArray(message.previewInputs)) {
      const previewCase = {
        ...visibleCase,
        id: "learner-preview",
        inputs: message.previewInputs,
        assertions: [],
      };
      try {
        previewResult = runPythonJson("_pq_run_case_json", {
          requestId: message.requestId,
          code: message.code,
          level: message.level,
          validation: message.validation,
          case: previewCase,
          stdoutLimit: Math.min(16 * 1024, remainingOutputBytes),
        });
      } catch (error) {
        state = "failed";
        sendMessage({
          type: "fatal",
          requestId: message.requestId,
          error: normalizeError(error),
        });
        return;
      }
      remainingOutputBytes = Math.max(
        0,
        remainingOutputBytes - previewResult.stdoutBytes,
      );
      if (previewResult.outcome !== "passed") {
        sendResult(
          message.requestId,
          resultForVisibleFailure(
            message.requestId,
            previewResult,
            previewResult.visible,
            true,
          ),
        );
        return;
      }
    }
    let visibleResult;
    try {
      visibleResult = runPythonJson("_pq_run_case_json", {
        requestId: message.requestId,
        code: message.code,
        level: message.level,
        validation: message.validation,
        case: visibleCase,
        stdoutLimit: Math.min(16 * 1024, remainingOutputBytes),
      });
    } catch (error) {
      state = "failed";
      sendMessage({
        type: "fatal",
        requestId: message.requestId,
        error: normalizeError(error),
      });
      return;
    }
    remainingOutputBytes = Math.max(
      0,
      remainingOutputBytes - visibleResult.stdoutBytes,
    );
    const presentedVisible = previewResult?.visible ?? visibleResult.visible;
    const previewed = previewResult !== null;
    if (visibleResult.outcome !== "passed") {
      sendResult(
        message.requestId,
        resultForVisibleFailure(
          message.requestId,
          visibleResult,
          presentedVisible,
          previewed,
          explainChecks
            ? describeCheck(visibleCase, visibleResult, false)
            : null,
        ),
      );
      return;
    }

    if (hiddenCases.length > 0) {
      sendMessage({
        type: "progress",
        requestId: message.requestId,
        stage: "hidden-checking",
        completedCases: 1,
        totalCases: cases.length,
      });
    }
    for (const hiddenCase of hiddenCases) {
      let hiddenResult;
      try {
        hiddenResult = runPythonJson("_pq_run_case_json", {
          requestId: message.requestId,
          code: message.code,
          level: message.level,
          validation: message.validation,
          case: hiddenCase,
          stdoutLimit: Math.min(16 * 1024, remainingOutputBytes),
        });
      } catch (error) {
        state = "failed";
        sendMessage({
          type: "fatal",
          requestId: message.requestId,
          error: normalizeError(error),
        });
        return;
      }
      remainingOutputBytes = Math.max(
        0,
        remainingOutputBytes - hiddenResult.stdoutBytes,
      );
      if (hiddenResult.outcome === "output_limit") {
        sendResult(message.requestId, {
          requestId: message.requestId,
          status: "error",
          visible: {
            ...presentedVisible,
            error: {
              type: "ResourceLimitError",
              message: "Captured output exceeded the allowed limit.",
              traceback: "",
            },
            truncated: true,
          },
          ...(previewed ? { previewed: true } : {}),
          grading: {
            sourcePassed: true,
            visiblePassed: true,
            hiddenPassed: false,
            failureCode: "output_limit",
            feedbackKey: null,
          },
        });
        return;
      }
      if (hiddenResult.outcome === "harness_error") {
        sendResult(message.requestId, {
          requestId: message.requestId,
          status: "error",
          visible: {
            ...presentedVisible,
            error: {
              type: "HarnessError",
              message: "Validation could not be completed.",
              traceback: "",
            },
          },
          ...(previewed ? { previewed: true } : {}),
          grading: {
            sourcePassed: true,
            visiblePassed: true,
            hiddenPassed: false,
            failureCode: "harness_error",
            feedbackKey: null,
          },
        });
        return;
      }
      if (hiddenResult.outcome !== "passed") {
        sendResult(message.requestId, {
          requestId: message.requestId,
          status: "failed",
          visible: presentedVisible,
          ...(previewed ? { previewed: true } : {}),
          ...(explainChecks
            ? { check: describeCheck(hiddenCase, hiddenResult, true) }
            : {}),
          grading: {
            sourcePassed: true,
            visiblePassed: true,
            hiddenPassed: false,
            failureCode: "hidden_mismatch",
            feedbackKey: null,
          },
        });
        return;
      }
    }

    sendResult(message.requestId, {
      requestId: message.requestId,
      status: "passed",
      visible: presentedVisible,
      ...(previewed ? { previewed: true } : {}),
      grading: {
        sourcePassed: true,
        visiblePassed: true,
        hiddenPassed: true,
        failureCode: null,
        feedbackKey: null,
      },
    });
  }

  async function initialize(message) {
    state = "loading";
    sendMessage({
      type: "status",
      requestId: message.requestId,
      status: "loading",
    });
    try {
      runtime = await loadRuntime({
        indexURL: message.indexURL,
        stdout,
        stderr,
      });
      if (message.interruptBuffer) {
        runtime.setInterruptBuffer(new Uint8Array(message.interruptBuffer));
      }
      runtime.runPython(PYTHON_HARNESS_SOURCE);
      for (const capability of REMOVED_CAPABILITIES) {
        removeCapability(scope, capability);
      }
      state = "ready";
      sendMessage({
        type: "status",
        requestId: message.requestId,
        status: "ready",
      });
    } catch (error) {
      state = "failed";
      sendMessage({
        type: "fatal",
        requestId: message.requestId,
        error: normalizeError(error),
      });
    }
  }

  function handleMessage(rawMessage) {
    let message;
    try {
      message = assertMainToWorkerMessage(rawMessage);
    } catch (error) {
      sendMessage({
        type: "fatal",
        error: normalizeError(error),
      });
      return;
    }
    if (message.type === "run") {
      if (state !== "ready" || !runtime) {
        sendMessage({
          type: "fatal",
          requestId: message.requestId,
          error: {
            name: "RuntimeNotReadyError",
            message: "Python source policy is not ready",
          },
        });
        return;
      }
      executeRun(message);
      return;
    }
    if (message.type !== "init") {
      sendMessage({
        type: "fatal",
        requestId: message.requestId,
        error: {
          name: "RuntimeNotReadyError",
          message: "Learner execution is not available yet",
        },
      });
      return;
    }
    if (state !== "idle") {
      sendMessage({
        type: "fatal",
        requestId: message.requestId,
        error: {
          name: "RuntimeInitializationError",
          message: "Pyodide initialization was already requested",
        },
      });
      return;
    }
    void initialize(message);
  }

  return {
    handleMessage,
    getRuntime: () => runtime,
    getState: () => state,
  };
}

const isWorkerScope =
  typeof globalThis.postMessage === "function" &&
  typeof globalThis.document === "undefined";

if (isWorkerScope) {
  const workerScope = globalThis;
  const sendMessage = workerScope.postMessage.bind(workerScope);
  const bootstrap = createWorkerBootstrap({
    scope: workerScope,
    sendMessage,
    ...(IN_CLAUDE ? { loadRuntime: loadWithTextLibrary } : {}),
  });
  workerScope.addEventListener("message", (event) => {
    bootstrap.handleMessage(event.data);
  });
}
