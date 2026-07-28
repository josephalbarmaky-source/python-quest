import { loadPyodide } from "pyodide";

import { PYTHON_HARNESS_SOURCE } from "./harness.py.js";
import { assertMainToWorkerMessage } from "./protocol.js";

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

export function createWorkerBootstrap({
  scope,
  sendMessage,
  loadRuntime = loadPyodide,
  stdout = () => {},
  stderr = () => {},
}) {
  let state = "idle";
  let runtime = null;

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
        runtime.setInterruptBuffer(
          new Uint8Array(message.interruptBuffer),
        );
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
      state = "running";
      sendMessage({
        type: "status",
        requestId: message.requestId,
        status: "running",
      });
      const startedAt = performance.now();
      let policy;
      try {
        const payloadName = "__pq_policy_payload_json";
        runtime.globals.set(
          payloadName,
          JSON.stringify({
            code: message.code,
            level: message.level,
            validation: message.validation,
          }),
        );
        try {
          policy = JSON.parse(
            runtime.runPython(
              `_pq_analyze_source_json(${payloadName})`,
            ),
          );
        } finally {
          runtime.globals.delete(payloadName);
        }
      } catch (error) {
        state = "failed";
        sendMessage({
          type: "fatal",
          requestId: message.requestId,
          error: normalizeError(error),
        });
        return;
      }
      state = "ready";
      sendMessage({
        type: "result",
        requestId: message.requestId,
        result: {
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
            sourcePassed: policy.ok,
            visiblePassed: false,
            hiddenPassed: false,
            failureCode: policy.ok
              ? "execution_pending"
              : policy.failureCode,
            feedbackKey: policy.feedbackKey,
          },
        },
      });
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
  });
  workerScope.addEventListener("message", (event) => {
    bootstrap.handleMessage(event.data);
  });
}
