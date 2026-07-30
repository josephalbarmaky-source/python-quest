import { describe, expect, test } from "vitest";

import {
  MAX_SOURCE_BYTES,
  RuntimeProtocolError,
  assertMainToWorkerMessage,
  assertWorkerToMainMessage,
} from "../../src/runtime/protocol.js";
import {
  RuntimeClientError,
  createRunnerClient,
} from "../../src/runtime/runner-client.js";

const INDEX_URL = "https://example.test/assets/pyodide/";

function resultFor(requestId, overrides = {}) {
  return {
    requestId,
    status: "passed",
    visible: {
      stdout: "ok\n",
      stderr: "",
      inputs: [],
      error: null,
      durationMs: 12,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
      feedbackKey: null,
    },
    ...overrides,
  };
}

class FakeWorker {
  constructor() {
    this.messages = [];
    this.terminateCalls = 0;
    this.onmessage = null;
    this.onerror = null;
    this.onmessageerror = null;
  }

  postMessage(message) {
    this.messages.push(message);
  }

  emit(message) {
    this.onmessage?.({ data: message });
  }

  crash(message = "worker crashed") {
    this.onerror?.({ message, error: new Error(message) });
  }

  terminate() {
    this.terminateCalls += 1;
  }
}

class FakeClock {
  constructor() {
    this.now = 0;
    this.nextId = 1;
    this.tasks = new Map();
  }

  setTimeout = (callback, delay) => {
    const id = this.nextId;
    this.nextId += 1;
    this.tasks.set(id, { callback, at: this.now + delay });
    return id;
  };

  clearTimeout = (id) => {
    this.tasks.delete(id);
  };

  advance(milliseconds) {
    const target = this.now + milliseconds;
    while (true) {
      const due = [...this.tasks.entries()]
        .filter(([, task]) => task.at <= target)
        .sort(
          (left, right) => left[1].at - right[1].at || left[0] - right[0],
        )[0];
      if (!due) {
        break;
      }
      const [id, task] = due;
      this.tasks.delete(id);
      this.now = task.at;
      task.callback();
    }
    this.now = target;
  }
}

function createHarness({
  isolated = true,
  ids = ["init-1", "run-1", "init-2", "run-2"],
} = {}) {
  const workers = [];
  const clock = new FakeClock();
  const states = [];
  const progress = [];
  const interruptBuffers = [];
  let idIndex = 0;
  const client = createRunnerClient({
    indexURL: INDEX_URL,
    workerFactory() {
      const worker = new FakeWorker();
      workers.push(worker);
      return worker;
    },
    timers: {
      setTimeout: clock.setTimeout,
      clearTimeout: clock.clearTimeout,
    },
    requestIdFactory() {
      const id = ids[idIndex];
      idIndex += 1;
      return id;
    },
    crossOriginIsolated: isolated,
    interruptBufferFactory: isolated
      ? () => {
          const buffer = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
          interruptBuffers.push(buffer);
          return buffer;
        }
      : null,
    onStateChange(snapshot) {
      states.push(snapshot);
    },
    onProgress(message) {
      progress.push(message);
    },
  });
  return { client, workers, clock, states, progress, interruptBuffers };
}

async function startReady(harness, requestId = "init-1") {
  const started = harness.client.start();
  expect(harness.workers).toHaveLength(1);
  expect(harness.workers[0].messages[0]).toMatchObject({
    type: "init",
    requestId,
    indexURL: INDEX_URL,
  });
  harness.workers[0].emit({ type: "status", requestId, status: "ready" });
  await expect(started).resolves.toMatchObject({ status: "ready" });
}

function runPayload(kind = "lesson") {
  return {
    level: { id: kind === "checkpoint" ? 5 : 1, kind },
    validation: { levelId: kind === "checkpoint" ? 5 : 1, cases: [] },
    code: "print('ok')\n",
  };
}

describe("Task 19 protocol guards", () => {
  test("accepts only the exact main-to-Worker request envelopes", () => {
    const interruptBuffer = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
    const init = {
      type: "init",
      requestId: "init-1",
      indexURL: INDEX_URL,
      interruptBuffer,
    };
    const run = {
      type: "run",
      requestId: "run-1",
      ...runPayload(),
      previewInputs: ["Mira"],
    };

    expect(assertMainToWorkerMessage(init)).toBe(init);
    expect(assertMainToWorkerMessage(run)).toBe(run);
    expect(() =>
      assertMainToWorkerMessage({ ...run, type: "check" }),
    ).toThrowError(RuntimeProtocolError);
    expect(() => assertMainToWorkerMessage({ ...run, requestId: 7 })).toThrow(
      "requestId",
    );
    expect(() =>
      assertMainToWorkerMessage({ ...run, level: new Map() }),
    ).toThrow("plain");
    expect(() => assertMainToWorkerMessage({ ...run, extra: true })).toThrow(
      "unknown key",
    );
  });

  test("measures the 20 KiB source limit in UTF-8 bytes", () => {
    const accepted = {
      type: "run",
      requestId: "run-1",
      ...runPayload(),
      code: "a".repeat(MAX_SOURCE_BYTES),
    };
    const rejected = {
      ...accepted,
      code: "é".repeat(MAX_SOURCE_BYTES / 2 + 1),
    };

    expect(assertMainToWorkerMessage(accepted)).toBe(accepted);
    expect(() => assertMainToWorkerMessage(rejected)).toThrow("20 KiB");
  });

  test("accepts exact status, progress, result, and fatal Worker messages", () => {
    const messages = [
      { type: "status", status: "loading" },
      { type: "status", requestId: "init-1", status: "ready" },
      {
        type: "progress",
        requestId: "run-1",
        stage: "hidden-checking",
        completedCases: 1,
        totalCases: 3,
      },
      {
        type: "result",
        requestId: "run-1",
        result: resultFor("run-1"),
      },
      {
        type: "fatal",
        requestId: "run-1",
        error: { name: "PythonError", message: "runtime failed" },
      },
    ];

    for (const message of messages) {
      expect(assertWorkerToMainMessage(message)).toBe(message);
    }
  });

  test("rejects unknown, malformed, non-plain, and uncorrelated Worker messages", () => {
    const result = resultFor("another-run");

    expect(() =>
      assertWorkerToMainMessage({
        type: "progress",
        requestId: "run-1",
        stage: "visible",
        completedCases: 1,
        totalCases: 2,
      }),
    ).toThrow("progress");
    expect(() =>
      assertWorkerToMainMessage({
        type: "progress",
        requestId: "run-1",
        stage: "hidden-checking",
        completedCases: 4,
        totalCases: 3,
      }),
    ).toThrow("completedCases");
    expect(() =>
      assertWorkerToMainMessage({
        type: "result",
        requestId: "run-1",
        result,
      }),
    ).toThrow("requestId");
    expect(() =>
      assertWorkerToMainMessage({
        type: "fatal",
        error: Object.assign(new Error("bad"), {
          name: "WorkerError",
        }),
      }),
    ).toThrow("plain");
    expect(() =>
      assertWorkerToMainMessage({ type: "mystery", requestId: "run-1" }),
    ).toThrow("message type");
  });
});

describe("Task 19 runtime client", () => {
  test("initializes once, exposes readiness through check, and correlates request IDs", async () => {
    const harness = createHarness();

    expect(harness.client.check()).toEqual({
      status: "idle",
      canRun: false,
      activeRequestId: null,
      error: null,
    });
    await startReady(harness);

    expect(harness.client.status).toBe("ready");
    expect(harness.client.check()).toEqual({
      status: "ready",
      canRun: true,
      activeRequestId: null,
      error: null,
    });
    expect(harness.workers[0].messages[0].interruptBuffer).toBe(
      harness.interruptBuffers[0],
    );
    expect(harness.states.map(({ status }) => status)).toEqual([
      "loading",
      "ready",
    ]);
  });

  test("permits one ready-state run, ignores stale traffic, and delivers correlated progress", async () => {
    const harness = createHarness();
    await startReady(harness);

    const running = harness.client.run(runPayload());
    expect(harness.client.status).toBe("running");
    expect(harness.workers[0].messages[1]).toEqual({
      type: "run",
      requestId: "run-1",
      ...runPayload(),
    });
    expect(() => harness.client.run(runPayload())).toThrowError(
      expect.objectContaining({ code: "NOT_READY" }),
    );

    harness.workers[0].emit({
      type: "progress",
      requestId: "stale-run",
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 2,
    });
    harness.workers[0].emit({
      type: "progress",
      requestId: "run-1",
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 2,
    });
    harness.workers[0].emit({
      type: "result",
      requestId: "stale-run",
      result: resultFor("stale-run"),
    });

    expect(harness.progress).toEqual([
      {
        type: "progress",
        requestId: "run-1",
        stage: "hidden-checking",
        completedCases: 1,
        totalCases: 2,
      },
    ]);
    expect(harness.client.status).toBe("running");

    const result = resultFor("run-1");
    harness.workers[0].emit({ type: "result", requestId: "run-1", result });
    await expect(running).resolves.toBe(result);
    expect(harness.client.status).toBe("ready");
    expect(harness.workers).toHaveLength(1);
  });

  test("forwards learner preview answers without changing the run envelope", async () => {
    const harness = createHarness();
    await startReady(harness);

    const running = harness.client.run({
      ...runPayload(),
      previewInputs: ["Ada"],
    });

    expect(harness.workers[0].messages[1]).toEqual({
      type: "run",
      requestId: "run-1",
      ...runPayload(),
      previewInputs: ["Ada"],
    });
    harness.workers[0].emit({
      type: "result",
      requestId: "run-1",
      result: resultFor("run-1"),
    });
    await expect(running).resolves.toMatchObject({ status: "passed" });
  });

  test("rejects a run before ready and accepts normal error results without rebuilding", async () => {
    const harness = createHarness();

    expect(() => harness.client.run(runPayload())).toThrowError(
      expect.objectContaining({
        name: "RuntimeClientError",
        code: "NOT_READY",
      }),
    );
    await startReady(harness);
    const running = harness.client.run(runPayload());
    const result = resultFor("run-1", {
      status: "error",
      visible: {
        ...resultFor("run-1").visible,
        error: {
          type: "ValueError",
          message: "bad value",
          traceback: "Traceback...",
        },
      },
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        hiddenPassed: false,
        failureCode: "runtime_exception",
        feedbackKey: "runtime_exception",
      },
    });
    harness.workers[0].emit({ type: "result", requestId: "run-1", result });

    await expect(running).resolves.toBe(result);
    expect(harness.client.status).toBe("ready");
    expect(harness.workers).toHaveLength(1);
    expect(harness.workers[0].terminateCalls).toBe(0);
  });

  test("fails a correlated startup fatal error and restarts after a run-time Worker crash", async () => {
    const startupHarness = createHarness();
    const startup = startupHarness.client.start();
    startup.catch(() => {});
    startupHarness.workers[0].emit({
      type: "fatal",
      requestId: "init-1",
      error: { name: "PyodideError", message: "cannot load" },
    });

    await expect(startup).rejects.toMatchObject({
      name: "RuntimeClientError",
      code: "WORKER_FATAL",
      status: "failed",
      requestId: "init-1",
    });
    expect(startupHarness.client.status).toBe("failed");
    expect(startupHarness.workers[0].terminateCalls).toBe(1);

    const runHarness = createHarness();
    await startReady(runHarness);
    const running = runHarness.client.run(runPayload());
    running.catch(() => {});
    runHarness.workers[0].crash();

    await expect(running).rejects.toMatchObject({
      name: "RuntimeClientError",
      code: "WORKER_ERROR",
      status: "error",
      requestId: "run-1",
    });
    expect(runHarness.states.map(({ status }) => status).slice(-3)).toEqual([
      "running",
      "restarting",
      "loading",
    ]);
    expect(runHarness.workers).toHaveLength(2);
    runHarness.workers[1].emit({
      type: "status",
      requestId: "init-2",
      status: "ready",
    });
    expect(runHarness.client.status).toBe("ready");
  });

  test("enforces the 30-second startup deadline and destroy settles pending work", async () => {
    const timeoutHarness = createHarness();
    const startup = timeoutHarness.client.start();
    startup.catch(() => {});
    timeoutHarness.clock.advance(29_999);
    expect(timeoutHarness.client.status).toBe("loading");
    timeoutHarness.clock.advance(1);

    await expect(startup).rejects.toMatchObject({
      code: "STARTUP_TIMEOUT",
      status: "failed",
      requestId: "init-1",
    });
    expect(timeoutHarness.workers[0].terminateCalls).toBe(1);

    const destroyHarness = createHarness();
    const pending = destroyHarness.client.start();
    pending.catch(() => {});
    destroyHarness.client.destroy();

    await expect(pending).rejects.toMatchObject({
      code: "DESTROYED",
      status: "destroyed",
      requestId: "init-1",
    });
    expect(destroyHarness.workers[0].terminateCalls).toBe(1);
    expect(destroyHarness.client.status).toBe("idle");
    expect(() => destroyHarness.client.start()).toThrowError(
      expect.objectContaining({ code: "DESTROYED" }),
    );
  });

  test("signals SAB Stop with value 2, then terminates and follows the exact restart sequence", async () => {
    const harness = createHarness();
    await startReady(harness);
    const running = harness.client.run(runPayload());
    running.catch(() => {});

    expect(harness.client.stop()).toBe(true);
    expect(Atomics.load(new Int32Array(harness.interruptBuffers[0]), 0)).toBe(
      2,
    );
    expect(harness.workers[0].terminateCalls).toBe(0);
    expect(harness.client.status).toBe("stopping");

    harness.workers[0].emit({
      type: "result",
      requestId: "run-1",
      result: resultFor("run-1", { status: "error" }),
    });
    await expect(running).rejects.toMatchObject({
      code: "STOPPED",
      status: "stopped",
      requestId: "run-1",
    });
    expect(harness.workers[0].terminateCalls).toBe(1);
    expect(harness.states.map(({ status }) => status).slice(-4)).toEqual([
      "running",
      "stopping",
      "restarting",
      "loading",
    ]);

    harness.workers[1].emit({
      type: "status",
      requestId: "init-2",
      status: "ready",
    });
    expect(harness.states.map(({ status }) => status).slice(-5)).toEqual([
      "running",
      "stopping",
      "restarting",
      "loading",
      "ready",
    ]);
  });

  test("terminates immediately on Stop when SharedArrayBuffer is unavailable", async () => {
    const harness = createHarness({ isolated: false });
    await startReady(harness);
    const running = harness.client.run(runPayload());
    running.catch(() => {});

    expect(harness.client.stop()).toBe(true);
    await expect(running).rejects.toMatchObject({
      code: "STOPPED",
      status: "stopped",
    });
    expect(harness.workers[0].terminateCalls).toBe(1);
    expect(harness.workers).toHaveLength(2);
    expect(harness.states.map(({ status }) => status).slice(-4)).toEqual([
      "running",
      "stopping",
      "restarting",
      "loading",
    ]);
  });

  test.each([
    ["lesson", 3_000],
    ["checkpoint", 5_000],
    ["project", 5_000],
    ["final", 5_000],
  ])(
    "uses the %s soft budget and a hard deadline exactly one second later",
    async (kind, softBudget) => {
      const harness = createHarness();
      await startReady(harness);
      const running = harness.client.run(runPayload(kind));
      running.catch(() => {});

      harness.clock.advance(softBudget - 1);
      expect(harness.client.status).toBe("running");
      expect(harness.workers[0].terminateCalls).toBe(0);
      harness.clock.advance(1);
      expect(harness.client.status).toBe("stopping");
      expect(Atomics.load(new Int32Array(harness.interruptBuffers[0]), 0)).toBe(
        2,
      );
      harness.clock.advance(999);
      expect(harness.workers[0].terminateCalls).toBe(0);
      harness.clock.advance(1);

      await expect(running).rejects.toMatchObject({
        code: "TIMEOUT",
        status: "timeout",
        requestId: "run-1",
      });
      expect(harness.workers[0].terminateCalls).toBe(1);
      expect(harness.workers).toHaveLength(2);
    },
  );

  test("terminates at the soft deadline without SAB", async () => {
    const harness = createHarness({ isolated: false });
    await startReady(harness);
    const running = harness.client.run(runPayload());
    running.catch(() => {});

    harness.clock.advance(2_999);
    expect(harness.workers[0].terminateCalls).toBe(0);
    harness.clock.advance(1);

    await expect(running).rejects.toMatchObject({
      code: "TIMEOUT",
      status: "timeout",
    });
    expect(harness.workers[0].terminateCalls).toBe(1);
    expect(harness.workers).toHaveLength(2);
  });

  test("reset terminates a ready Worker and retry is the same recoverable API", async () => {
    const harness = createHarness();
    await startReady(harness);

    const resetting = harness.client.reset();
    expect(harness.workers[0].terminateCalls).toBe(1);
    expect(harness.states.map(({ status }) => status).slice(-2)).toEqual([
      "restarting",
      "loading",
    ]);
    harness.workers[1].emit({
      type: "status",
      requestId: "run-1",
      status: "ready",
    });
    await expect(resetting).resolves.toMatchObject({ status: "ready" });

    const retrying = harness.client.retry();
    harness.workers[2].emit({
      type: "status",
      requestId: "init-2",
      status: "ready",
    });
    await expect(retrying).resolves.toMatchObject({ status: "ready" });
    expect(harness.client.status).toBe("ready");
  });

  test("exposes structured client errors", () => {
    const error = new RuntimeClientError("NOT_READY", "Runtime is not ready", {
      status: "idle",
      requestId: null,
    });

    expect(error).toMatchObject({
      name: "RuntimeClientError",
      code: "NOT_READY",
      status: "idle",
      requestId: null,
    });
    expect(error).toBeInstanceOf(Error);
  });
});
