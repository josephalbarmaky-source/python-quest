import {
  HARD_TIMEOUT_GRACE_MS,
  STARTUP_TIMEOUT_MS,
  assertWorkerToMainMessage,
  createInitMessage,
  createRunMessage,
  softTimeoutForLevel,
} from "./protocol.js";

const NOOP = () => {};

export class RuntimeClientError extends Error {
  constructor(code, message, {
    status,
    requestId = null,
    cause,
    remoteError = null,
  } = {}) {
    super(message);
    this.name = "RuntimeClientError";
    this.code = code;
    this.status = status;
    this.requestId = requestId;
    this.remoteError = remoteError;
    if (cause !== undefined) {
      this.cause = cause;
    }
  }

  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      status: this.status,
      requestId: this.requestId,
      remoteError: this.remoteError,
    };
  }
}

function browserWorkerFactory() {
  return new Worker(new URL("./runner.worker.js", import.meta.url), {
    type: "module",
  });
}

function defaultRequestIdFactory() {
  let sequence = 0;
  return () => {
    sequence += 1;
    return `python-quest-${Date.now().toString(36)}-${sequence}`;
  };
}

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

function createDefaultInterruptBuffer() {
  return new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
}

export function createRunnerClient({
  indexURL,
  workerFactory = browserWorkerFactory,
  timers = globalThis,
  requestIdFactory = defaultRequestIdFactory(),
  crossOriginIsolated = globalThis.crossOriginIsolated === true,
  interruptBufferFactory = crossOriginIsolated &&
  typeof SharedArrayBuffer !== "undefined"
    ? createDefaultInterruptBuffer
    : null,
  onStateChange = NOOP,
  onProgress = NOOP,
} = {}) {
  if (typeof workerFactory !== "function") {
    throw new TypeError("workerFactory must be a function");
  }
  if (
    typeof timers?.setTimeout !== "function" ||
    typeof timers?.clearTimeout !== "function"
  ) {
    throw new TypeError("timers must provide setTimeout and clearTimeout");
  }
  if (typeof requestIdFactory !== "function") {
    throw new TypeError("requestIdFactory must be a function");
  }
  if (typeof indexURL !== "string" || indexURL.length === 0) {
    throw new TypeError("indexURL must be a non-empty string");
  }

  const setTimer = timers.setTimeout.bind(timers);
  const clearTimer = timers.clearTimeout.bind(timers);
  let status = "idle";
  let stateError = null;
  let worker = null;
  let interruptBuffer = null;
  let startup = null;
  let activeRun = null;
  let destroyed = false;

  function check() {
    return {
      status,
      canRun: status === "ready",
      activeRequestId:
        activeRun?.requestId ?? startup?.requestId ?? null,
      error: stateError ? stateError.toJSON() : null,
    };
  }

  function transition(nextStatus, error = null) {
    status = nextStatus;
    stateError = error;
    onStateChange(check());
  }

  function clientError(code, message, errorStatus, requestId, extras = {}) {
    return new RuntimeClientError(code, message, {
      status: errorStatus,
      requestId,
      ...extras,
    });
  }

  function assertAlive() {
    if (destroyed) {
      throw clientError(
        "DESTROYED",
        "Runtime client has been destroyed",
        "destroyed",
        null,
      );
    }
  }

  function clearStartupTimer() {
    if (startup?.timer !== null) {
      clearTimer(startup.timer);
      startup.timer = null;
    }
  }

  function clearRunTimers(run = activeRun) {
    if (!run) {
      return;
    }
    if (run.softTimer !== null) {
      clearTimer(run.softTimer);
      run.softTimer = null;
    }
    if (run.hardTimer !== null) {
      clearTimer(run.hardTimer);
      run.hardTimer = null;
    }
  }

  function detachAndTerminateWorker() {
    if (!worker) {
      return;
    }
    worker.onmessage = null;
    worker.onerror = null;
    worker.onmessageerror = null;
    worker.terminate();
    worker = null;
    interruptBuffer = null;
  }

  function rejectStartup(error) {
    if (!startup) {
      return;
    }
    const pending = startup;
    clearStartupTimer();
    startup = null;
    pending.reject(error);
  }

  function rejectRun(error) {
    if (!activeRun) {
      return;
    }
    const pending = activeRun;
    clearRunTimers(pending);
    activeRun = null;
    pending.reject(error);
  }

  function failStartup(error) {
    detachAndTerminateWorker();
    transition("failed", error);
    rejectStartup(error);
  }

  function beginLoading() {
    transition("loading");
    const requestId = requestIdFactory();
    const pending = createDeferred();
    startup = {
      requestId,
      ...pending,
      timer: null,
    };

    try {
      worker = workerFactory();
      const currentWorker = worker;
      interruptBuffer =
        crossOriginIsolated && typeof interruptBufferFactory === "function"
          ? interruptBufferFactory()
          : null;
      currentWorker.onmessage = (event) =>
        handleWorkerMessage(currentWorker, event.data);
      currentWorker.onerror = (event) =>
        handleWorkerFailure(
          currentWorker,
          clientError(
            "WORKER_ERROR",
            event?.message || "Python Worker failed",
            status === "loading" ? "failed" : "error",
            activeRun?.requestId ?? startup?.requestId ?? null,
            { cause: event?.error },
          ),
        );
      currentWorker.onmessageerror = () =>
        handleWorkerFailure(
          currentWorker,
          clientError(
            "PROTOCOL_ERROR",
            "Python Worker sent an unreadable message",
            status === "loading" ? "failed" : "error",
            activeRun?.requestId ?? startup?.requestId ?? null,
          ),
        );
      currentWorker.postMessage(
        createInitMessage({
          requestId,
          indexURL,
          interruptBuffer,
        }),
      );
      startup.timer = setTimer(() => {
        if (startup?.requestId !== requestId) {
          return;
        }
        failStartup(
          clientError(
            "STARTUP_TIMEOUT",
            "Python runtime did not start within 30 seconds",
            "failed",
            requestId,
          ),
        );
      }, STARTUP_TIMEOUT_MS);
    } catch (cause) {
      failStartup(
        clientError(
          "STARTUP_FAILED",
          cause?.message || "Python runtime could not start",
          "failed",
          requestId,
          { cause },
        ),
      );
    }

    pending.promise.catch(NOOP);
    return pending.promise;
  }

  function start() {
    assertAlive();
    if (status === "ready") {
      return Promise.resolve(check());
    }
    if (status === "loading" && startup) {
      return startup.promise;
    }
    if (status !== "idle" && status !== "failed") {
      throw clientError(
        "NOT_STARTABLE",
        `Runtime cannot start while ${status}`,
        status,
        activeRun?.requestId ?? startup?.requestId ?? null,
      );
    }
    if (status === "failed") {
      detachAndTerminateWorker();
    }
    return beginLoading();
  }

  function beginRestart() {
    transition("restarting");
    detachAndTerminateWorker();
    return beginLoading();
  }

  function finishInterruptedRun(reason) {
    if (!activeRun) {
      return;
    }
    const requestId = activeRun.requestId;
    const code = reason === "timeout" ? "TIMEOUT" : "STOPPED";
    const message =
      reason === "timeout"
        ? "Python execution exceeded its time limit"
        : "Python execution was stopped";
    rejectRun(clientError(code, message, reason, requestId));
    beginRestart();
  }

  function signalInterrupt(reason) {
    if (!activeRun || status !== "running") {
      return false;
    }
    activeRun.interruption = reason;
    transition("stopping");
    if (interruptBuffer) {
      Atomics.store(new Int32Array(interruptBuffer), 0, 2);
      if (reason === "stopped") {
        clearRunTimers(activeRun);
        const requestId = activeRun.requestId;
        activeRun.hardTimer = setTimer(() => {
          if (activeRun?.requestId === requestId) {
            finishInterruptedRun("stopped");
          }
        }, HARD_TIMEOUT_GRACE_MS);
      }
    } else {
      finishInterruptedRun(reason);
    }
    return true;
  }

  function run({ level, validation, code } = {}) {
    assertAlive();
    if (status !== "ready" || activeRun) {
      throw clientError(
        "NOT_READY",
        `Runtime is not ready while ${status}`,
        status,
        activeRun?.requestId ?? null,
      );
    }
    const requestId = requestIdFactory();
    const message = createRunMessage({
      requestId,
      level,
      validation,
      code,
    });
    if (interruptBuffer) {
      Atomics.store(new Int32Array(interruptBuffer), 0, 0);
    }
    const pending = createDeferred();
    const softBudget = softTimeoutForLevel(level);
    activeRun = {
      requestId,
      ...pending,
      interruption: null,
      softTimer: null,
      hardTimer: null,
    };
    transition("running");
    try {
      worker.postMessage(message);
    } catch (cause) {
      handleWorkerFailure(
        worker,
        clientError(
          "WORKER_ERROR",
          cause?.message || "Python Worker rejected the run",
          "error",
          requestId,
          { cause },
        ),
      );
      pending.promise.catch(NOOP);
      return pending.promise;
    }

    activeRun.softTimer = setTimer(() => {
      if (activeRun?.requestId === requestId) {
        signalInterrupt("timeout");
      }
    }, softBudget);
    if (interruptBuffer) {
      activeRun.hardTimer = setTimer(() => {
        if (activeRun?.requestId === requestId) {
          finishInterruptedRun("timeout");
        }
      }, softBudget + HARD_TIMEOUT_GRACE_MS);
    }
    pending.promise.catch(NOOP);
    return pending.promise;
  }

  function stop() {
    assertAlive();
    return signalInterrupt("stopped");
  }

  function reset() {
    assertAlive();
    if (startup) {
      rejectStartup(
        clientError(
          "RESET",
          "Python runtime was reset",
          "reset",
          startup.requestId,
        ),
      );
    }
    if (activeRun) {
      rejectRun(
        clientError(
          "RESET",
          "Python runtime was reset",
          "reset",
          activeRun.requestId,
        ),
      );
    }
    return beginRestart();
  }

  function handleStatus(message) {
    if (message.status === "ready" && startup) {
      if (
        message.requestId !== undefined &&
        message.requestId !== startup.requestId
      ) {
        return;
      }
      const pending = startup;
      clearStartupTimer();
      startup = null;
      transition("ready");
      pending.resolve(check());
      return;
    }
    if (
      message.status === "running" &&
      activeRun &&
      message.requestId !== undefined &&
      message.requestId !== activeRun.requestId
    ) {
      return;
    }
  }

  function handleResult(message) {
    if (!activeRun || message.requestId !== activeRun.requestId) {
      return;
    }
    if (activeRun.interruption) {
      finishInterruptedRun(activeRun.interruption);
      return;
    }
    const pending = activeRun;
    clearRunTimers(pending);
    activeRun = null;
    transition("ready");
    pending.resolve(message.result);
  }

  function handleFatal(message) {
    const correlatedRequestId =
      activeRun?.requestId ?? startup?.requestId ?? null;
    if (
      message.requestId !== undefined &&
      message.requestId !== correlatedRequestId
    ) {
      return;
    }
    if (activeRun?.interruption) {
      finishInterruptedRun(activeRun.interruption);
      return;
    }
    const error = clientError(
      "WORKER_FATAL",
      message.error.message,
      startup ? "failed" : "error",
      correlatedRequestId,
      { remoteError: message.error },
    );
    handleWorkerFailure(worker, error);
  }

  function handleWorkerMessage(sourceWorker, rawMessage) {
    if (sourceWorker !== worker || destroyed) {
      return;
    }
    let message;
    try {
      message = assertWorkerToMainMessage(rawMessage);
    } catch (cause) {
      handleWorkerFailure(
        sourceWorker,
        clientError(
          "PROTOCOL_ERROR",
          cause.message,
          startup ? "failed" : "error",
          activeRun?.requestId ?? startup?.requestId ?? null,
          { cause },
        ),
      );
      return;
    }
    if (message.type === "status") {
      handleStatus(message);
    } else if (message.type === "progress") {
      if (activeRun && message.requestId === activeRun.requestId) {
        onProgress(message);
      }
    } else if (message.type === "result") {
      handleResult(message);
    } else {
      handleFatal(message);
    }
  }

  function handleWorkerFailure(sourceWorker, error) {
    if (sourceWorker !== worker || destroyed) {
      return;
    }
    if (startup) {
      failStartup(error);
      return;
    }
    if (activeRun) {
      if (activeRun.interruption) {
        finishInterruptedRun(activeRun.interruption);
        return;
      }
      rejectRun(error);
      beginRestart();
      return;
    }
    detachAndTerminateWorker();
    transition("failed", error);
  }

  function destroy() {
    if (destroyed) {
      return;
    }
    destroyed = true;
    const startupId = startup?.requestId ?? null;
    const runId = activeRun?.requestId ?? null;
    rejectStartup(
      clientError(
        "DESTROYED",
        "Runtime client was destroyed",
        "destroyed",
        startupId,
      ),
    );
    rejectRun(
      clientError(
        "DESTROYED",
        "Runtime client was destroyed",
        "destroyed",
        runId,
      ),
    );
    detachAndTerminateWorker();
    transition("idle");
  }

  return {
    start,
    init: start,
    run,
    stop,
    check,
    reset,
    retry: reset,
    destroy,
    get status() {
      return status;
    },
  };
}
