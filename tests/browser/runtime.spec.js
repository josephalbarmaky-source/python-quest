import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

import { AppDriver } from "./helpers/app-driver.js";
import { nearMisses as unit06NearMisses } from "../fixtures/near-misses/unit-06.js";
import { nearMisses as unit07NearMisses } from "../fixtures/near-misses/unit-07.js";
import { nearMisses as unit08NearMisses } from "../fixtures/near-misses/unit-08.js";
import { nearMisses as unit09NearMisses } from "../fixtures/near-misses/unit-09.js";

const RUNTIME_ASSETS = new Set([
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
]);
const INFINITE_LEVEL_ELEVEN = "while 1 > 0:\n    1 + 1";

const referenceSolutions = new Map(
  await Promise.all(
    Array.from({ length: 89 }, async (_, index) => {
      const levelId = index + 1;
      const code = await readFile(
        new URL(
          `../fixtures/v2/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      );
      return [levelId, code];
    }),
  ),
);

async function startPolicyRuntime(page) {
  await page.evaluate(async () => {
    const { createRunnerClient } =
      await import("/src/runtime/runner-client.js");
    globalThis.__pythonQuestProgress = [];
    const client = createRunnerClient({
      indexURL: new URL("/assets/pyodide/", globalThis.location.origin).href,
      onProgress: (message) => {
        globalThis.__pythonQuestProgress.push(structuredClone(message));
      },
    });
    await client.start();
    globalThis.__pythonQuestPolicyClient = client;
  });
}

async function checkSource(
  page,
  levelId,
  code,
  { sourceRequirements = false } = {},
) {
  return page.evaluate(
    async ({ requestedLevelId, requestedCode, useSourceRequirements }) => {
      const { getLevel, validations } =
        await import("/src/curriculum/index.js");
      const level = structuredClone(getLevel(requestedLevelId));
      const validation = structuredClone(
        validations.find(({ id }) => id === level.challenge.validationId),
      );
      if (!useSourceRequirements) {
        validation.source = { require: [], forbid: [] };
      }
      try {
        return await globalThis.__pythonQuestPolicyClient.run({
          level,
          validation,
          code: requestedCode,
        });
      } catch (error) {
        return {
          thrown: {
            name: error.name,
            code: error.code ?? null,
            message: error.message,
          },
        };
      }
    },
    {
      requestedLevelId: levelId,
      requestedCode: code,
      useSourceRequirements: sourceRequirements,
    },
  );
}

const runtimeCase = ({
  id = "visible",
  visibility = "visible",
  inputs = [],
  seedFiles = {},
  setup = [],
  assertions = [],
} = {}) => ({
  id,
  visibility,
  inputs,
  seedFiles,
  setup,
  assertions,
});

async function runValidation(
  page,
  {
    code,
    cases,
    policy = {
      permittedThroughLevel: 50,
      allowedImports: ["math", "random", "statistics"],
      fileAccess: true,
    },
    source = { require: [], forbid: [] },
    levelId = 50,
  } = {},
) {
  return page.evaluate(
    async ({
      requestedCode,
      requestedCases,
      requestedPolicy,
      requestedSource,
      requestedLevelId,
    }) => {
      const { getLevel } = await import("/src/curriculum/index.js");
      const level = structuredClone(getLevel(requestedLevelId));
      const validation = {
        id: `task-22-${requestedLevelId}`,
        policy: requestedPolicy,
        source: requestedSource,
        cases: requestedCases,
      };
      globalThis.__pythonQuestProgress.length = 0;
      try {
        return await globalThis.__pythonQuestPolicyClient.run({
          level,
          validation,
          code: requestedCode,
        });
      } catch (error) {
        return {
          thrown: {
            name: error.name,
            code: error.code ?? null,
            message: error.message,
          },
        };
      }
    },
    {
      requestedCode: code,
      requestedCases: cases,
      requestedPolicy: policy,
      requestedSource: source,
      requestedLevelId: levelId,
    },
  );
}

async function readProgress(page) {
  return page.evaluate(() => structuredClone(globalThis.__pythonQuestProgress));
}

async function exerciseInfiniteRecovery(page, { isolated, passingCode }) {
  await page.goto("/");
  return page.evaluate(
    async ({ useIsolated, normalCode, infiniteCode }) => {
      const { createRunnerClient } =
        await import("/src/runtime/runner-client.js");
      const { getLevel, getValidation } =
        await import("/src/curriculum/index.js");
      const states = [];
      const workers = [];
      const interruptBuffers = [];
      let terminateCalls = 0;

      function trackedWorkerFactory() {
        const nativeWorker = new Worker(
          new URL("/src/runtime/runner.worker.js", globalThis.location.origin),
          { type: "module" },
        );
        const wrapper = {
          onmessage: null,
          onerror: null,
          onmessageerror: null,
          bridgeTimer: null,
          postMessage(message) {
            if (message.type === "init" && message.interruptBuffer) {
              const workerInterruptBuffer = new SharedArrayBuffer(
                Int32Array.BYTES_PER_ELEMENT,
              );
              const clientView = new Int32Array(message.interruptBuffer);
              const workerView = new Int32Array(workerInterruptBuffer);
              wrapper.bridgeTimer = globalThis.setInterval(() => {
                const signal = Atomics.load(clientView, 0);
                if (signal !== 0) {
                  Atomics.store(workerView, 0, signal);
                }
              }, 1);
              nativeWorker.postMessage({
                ...message,
                interruptBuffer: workerInterruptBuffer,
              });
              return;
            }
            nativeWorker.postMessage(message);
          },
          terminate() {
            terminateCalls += 1;
            globalThis.clearInterval(wrapper.bridgeTimer);
            nativeWorker.terminate();
          },
        };
        nativeWorker.onmessage = (event) => wrapper.onmessage?.(event);
        nativeWorker.onerror = (event) => wrapper.onerror?.(event);
        nativeWorker.onmessageerror = (event) =>
          wrapper.onmessageerror?.(event);
        workers.push(wrapper);
        return wrapper;
      }

      if (
        useIsolated &&
        (globalThis.crossOriginIsolated !== true ||
          typeof SharedArrayBuffer !== "function")
      ) {
        return {
          supported: false,
          crossOriginIsolated: globalThis.crossOriginIsolated,
          hasSharedArrayBuffer: typeof SharedArrayBuffer === "function",
        };
      }

      const client = createRunnerClient({
        indexURL: new URL("/assets/pyodide/", globalThis.location.origin).href,
        workerFactory: trackedWorkerFactory,
        crossOriginIsolated: useIsolated,
        interruptBufferFactory: useIsolated
          ? () => {
              const buffer = new SharedArrayBuffer(
                Int32Array.BYTES_PER_ELEMENT,
              );
              interruptBuffers.push(buffer);
              return buffer;
            }
          : null,
        onStateChange(snapshot) {
          states.push(snapshot.status);
        },
      });

      await client.start();
      const infiniteLevel = structuredClone(getLevel(11));
      const infiniteValidation = structuredClone(
        getValidation(infiniteLevel.challenge.validationId),
      );
      infiniteValidation.source = { require: [], forbid: [] };
      infiniteValidation.cases = [
        {
          id: "visible",
          visibility: "visible",
          inputs: [],
          seedFiles: {},
          setup: [],
          assertions: [],
        },
      ];
      const running = client.run({
        level: infiniteLevel,
        validation: infiniteValidation,
        code: infiniteCode,
      });
      running.catch(() => {});
      await new Promise((resolve) => globalThis.setTimeout(resolve, 100));
      const stopAccepted = client.stop();
      const interruptSignal = useIsolated
        ? Atomics.load(new Int32Array(interruptBuffers[0]), 0)
        : null;
      let interruption;
      try {
        await running;
      } catch (error) {
        interruption = {
          code: error.code,
          status: error.status,
          requestId: error.requestId,
        };
      }
      const terminationsAfterStop = terminateCalls;
      await client.start();
      const normalLevel = structuredClone(getLevel(1));
      const normalValidation = structuredClone(
        getValidation(normalLevel.challenge.validationId),
      );
      const normalResult = await client.run({
        level: normalLevel,
        validation: normalValidation,
        code: normalCode,
      });
      const workerCountAfterRecovery = workers.length;
      client.destroy();

      const root = document.createElement("div");
      document.body.append(root);
      const [{ createAppShell }, { createController }, { createInitialState }] =
        await Promise.all([
          import("/src/ui/app-shell.js"),
          import("/src/app/controller.js"),
          import("/src/state/reducer.js"),
        ]);
      const elements = createAppShell(root);
      const controller = createController({
        elements,
        initialState: {
          ...createInitialState(),
          onboardingComplete: true,
        },
        storage: null,
      });
      controller.start();
      controller.handleRuntimeState({ status: "running" });
      controller.handleRuntimeState({ status: "stopping" });
      controller.handleRuntimeState({ status: "restarting" });
      controller.handleRuntimeState({ status: "loading" });
      controller.dispatch({
        type: "RUNTIME_STATUS_CHANGED",
        status: "loading",
        result: {
          status: "unavailable",
          message: "Python execution was stopped",
          visible: {},
        },
      });
      const ui = {
        copy: elements.runtimeStatus.textContent,
        runDisabled: elements.runButton.disabled,
        runAgainDisabled: [
          ...elements.feedbackHost.querySelectorAll("button"),
        ].find((button) => button.textContent === "Run again")?.disabled,
      };
      controller.destroy();
      root.remove();

      return {
        supported: true,
        stopAccepted,
        interruptSignal,
        interruption,
        states,
        terminationsAfterStop,
        workerCountAfterRecovery,
        normalStatus: normalResult.status,
        ui,
      };
    },
    {
      useIsolated: isolated,
      normalCode: passingCode,
      infiniteCode: INFINITE_LEVEL_ELEVEN,
    },
  );
}

test("loads self-hosted Pyodide after onboarding", async ({
  page,
  baseURL,
}) => {
  const requests = [];
  page.on("request", (request) => {
    requests.push(request.url());
  });
  const app = new AppDriver(page);

  await app.open();
  await expect(app.runtimeStatus).toHaveText(
    "Python engine starts when your quest begins.",
  );
  expect(
    requests.some((requestURL) => requestURL.includes("/assets/pyodide/")),
  ).toBe(false);

  await app.completeOnboarding();
  await expect(app.runtimeStatus).toHaveText(
    "Loading Python on this device...",
  );
  await expect
    .poll(
      () =>
        requests.filter((requestURL) => {
          const { pathname } = new URL(requestURL);
          return RUNTIME_ASSETS.has(pathname.split("/").at(-1));
        }).length,
      { timeout: 10_000 },
    )
    .toBeGreaterThan(0);
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 45_000,
  });

  const appOrigin = new URL(baseURL).origin;
  const runtimeRequests = requests
    .map((requestURL) => new URL(requestURL))
    .filter(({ pathname }) => RUNTIME_ASSETS.has(pathname.split("/").at(-1)));
  expect(runtimeRequests.length).toBeGreaterThan(0);
  for (const runtimeRequest of runtimeRequests) {
    expect(runtimeRequest.origin).toBe(appOrigin);
    expect(runtimeRequest.pathname).toMatch(
      /^\/assets\/pyodide\/(?:pyodide\.asm\.(?:mjs|wasm)|python_stdlib\.zip|pyodide-lock\.json)$/,
    );
  }
  expect(
    requests
      .map((requestURL) => new URL(requestURL))
      .filter(({ origin }) => origin !== appOrigin),
  ).toEqual([]);
});

test("SAB Stop signals the exact infinite fixture, rebuilds, and passes a normal run", async ({
  page,
}) => {
  const recovery = await exerciseInfiniteRecovery(page, {
    isolated: true,
    passingCode: referenceSolutions.get(1),
  });

  test.skip(
    recovery.supported === false,
    `SharedArrayBuffer unavailable (crossOriginIsolated=${String(recovery.crossOriginIsolated)}, SharedArrayBuffer=${String(recovery.hasSharedArrayBuffer)})`,
  );
  expect(recovery.supported).toBe(true);
  expect(recovery.stopAccepted).toBe(true);
  expect(recovery.interruptSignal).toBe(2);
  expect(recovery.interruption).toMatchObject({
    code: "STOPPED",
    status: "stopped",
  });
  expect(recovery.states).toEqual(
    expect.arrayContaining([
      "running",
      "stopping",
      "restarting",
      "loading",
      "ready",
    ]),
  );
  expect(recovery.terminationsAfterStop).toBe(1);
  expect(recovery.workerCountAfterRecovery).toBe(2);
  expect(recovery.normalStatus).toBe("passed");
  expect(recovery.ui).toEqual({
    copy: "That run was stopped. Rebuilding the Python workspace...",
    runDisabled: true,
    runAgainDisabled: true,
  });
});

test("forced no-SAB Stop hard-terminates the exact infinite fixture and recovers", async ({
  page,
}) => {
  const recovery = await exerciseInfiniteRecovery(page, {
    isolated: false,
    passingCode: referenceSolutions.get(1),
  });

  expect(recovery).toMatchObject({
    supported: true,
    stopAccepted: true,
    interruptSignal: null,
    interruption: {
      code: "STOPPED",
      status: "stopped",
    },
    terminationsAfterStop: 1,
    workerCountAfterRecovery: 2,
    normalStatus: "passed",
  });
});

test("hard timeout terminates an unresponsive Worker and ignores its stale callback", async ({
  page,
}) => {
  await page.goto("/");
  const observed = await page.evaluate(async () => {
    const { createRunnerClient } =
      await import("/src/runtime/runner-client.js");

    class FakeClock {
      constructor() {
        this.now = 0;
        this.nextId = 1;
        this.tasks = new Map();
      }

      setTimeout = (callback, delay) => {
        const id = this.nextId;
        this.nextId += 1;
        this.tasks.set(id, {
          callback,
          at: this.now + delay,
        });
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

      terminate() {
        this.terminateCalls += 1;
      }
    }

    function passedResult(requestId, stdout) {
      return {
        requestId,
        status: "passed",
        visible: {
          stdout,
          stderr: "",
          inputs: [],
          error: null,
          durationMs: 1,
          truncated: false,
        },
        grading: {
          sourcePassed: true,
          visiblePassed: true,
          hiddenPassed: true,
          failureCode: null,
          feedbackKey: null,
        },
      };
    }

    const clock = new FakeClock();
    const workers = [];
    const states = [];
    const ids = ["init-1", "run-1", "init-2", "run-2"];
    let idIndex = 0;
    const client = createRunnerClient({
      indexURL: "https://example.test/assets/pyodide/",
      workerFactory() {
        const worker = new FakeWorker();
        workers.push(worker);
        return worker;
      },
      timers: {
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
      },
      requestIdFactory: () => ids[idIndex++],
      crossOriginIsolated: true,
      interruptBufferFactory: () =>
        new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),
      onStateChange: ({ status }) => states.push(status),
    });

    const startup = client.start();
    workers[0].emit({
      type: "status",
      requestId: "init-1",
      status: "ready",
    });
    await startup;
    const running = client.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('ok')",
    });
    running.catch(() => {});
    const staleHandler = workers[0].onmessage;
    clock.advance(3_000);
    const statusAtSoftDeadline = client.status;
    clock.advance(1_000);
    let timeoutError;
    try {
      await running;
    } catch (error) {
      timeoutError = {
        code: error.code,
        status: error.status,
      };
    }

    const restarted = client.start();
    workers[1].emit({
      type: "status",
      requestId: "init-2",
      status: "ready",
    });
    await restarted;
    const nextRun = client.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('ok')",
    });
    staleHandler({
      data: {
        type: "result",
        requestId: "run-1",
        result: passedResult("run-1", "stale\n"),
      },
    });
    const statusAfterStale = client.status;
    workers[1].emit({
      type: "result",
      requestId: "run-2",
      result: passedResult("run-2", "fresh\n"),
    });
    const result = await nextRun;

    const stopClock = new FakeClock();
    const stopWorkers = [];
    const stopStates = [];
    const stopIds = ["stop-init-1", "stop-run-1", "stop-init-2", "stop-run-2"];
    let stopIdIndex = 0;
    const stopClient = createRunnerClient({
      indexURL: "https://example.test/assets/pyodide/",
      workerFactory() {
        const worker = new FakeWorker();
        stopWorkers.push(worker);
        return worker;
      },
      timers: {
        setTimeout: stopClock.setTimeout,
        clearTimeout: stopClock.clearTimeout,
      },
      requestIdFactory: () => stopIds[stopIdIndex++],
      crossOriginIsolated: true,
      interruptBufferFactory: () =>
        new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),
      onStateChange: ({ status }) => stopStates.push(status),
    });
    const stopStartup = stopClient.start();
    stopWorkers[0].emit({
      type: "status",
      requestId: "stop-init-1",
      status: "ready",
    });
    await stopStartup;
    const stoppedRun = stopClient.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "while True:\n    pass",
    });
    stoppedRun.catch(() => {});
    const stopAccepted = stopClient.stop();
    stopClock.advance(999);
    const stopTerminationsAt999Ms = stopWorkers[0].terminateCalls;
    stopClock.advance(1);
    let stoppedError;
    try {
      await stoppedRun;
    } catch (error) {
      stoppedError = { code: error.code, status: error.status };
    }
    const stopRecovery = stopClient.start();
    stopWorkers[1].emit({
      type: "status",
      requestId: "stop-init-2",
      status: "ready",
    });
    await stopRecovery;
    const runAfterStop = stopClient.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('recovered')",
    });
    stopWorkers[1].emit({
      type: "result",
      requestId: "stop-run-2",
      result: passedResult("stop-run-2", "recovered\n"),
    });
    const resultAfterStop = await runAfterStop;
    return {
      statusAtSoftDeadline,
      timeoutError,
      firstWorkerTerminations: workers[0].terminateCalls,
      workerCount: workers.length,
      statusAfterStale,
      freshStdout: result.visible.stdout,
      states,
      manualStop: {
        stopAccepted,
        stopTerminationsAt999Ms,
        stopTerminationsAt1000Ms: stopWorkers[0].terminateCalls,
        stoppedError,
        workerCount: stopWorkers.length,
        recoveredStdout: resultAfterStop.visible.stdout,
        states: stopStates,
      },
    };
  });

  expect(observed).toMatchObject({
    statusAtSoftDeadline: "stopping",
    timeoutError: { code: "TIMEOUT", status: "timeout" },
    firstWorkerTerminations: 1,
    workerCount: 2,
    statusAfterStale: "running",
    freshStdout: "fresh\n",
    manualStop: {
      stopAccepted: true,
      stopTerminationsAt999Ms: 0,
      stopTerminationsAt1000Ms: 1,
      stoppedError: { code: "STOPPED", status: "stopped" },
      workerCount: 2,
      recoveredStdout: "recovered\n",
      states: [
        "loading",
        "ready",
        "running",
        "stopping",
        "restarting",
        "loading",
        "ready",
        "running",
        "ready",
      ],
    },
  });
  expect(observed.states.slice(0, 7)).toEqual([
    "loading",
    "ready",
    "running",
    "stopping",
    "restarting",
    "loading",
    "ready",
  ]);
});

test("startup deadline and fatal Worker crash settle exact requests before retry", async ({
  page,
}) => {
  await page.goto("/");
  const observed = await page.evaluate(async () => {
    const { createRunnerClient } =
      await import("/src/runtime/runner-client.js");

    class FakeWorker {
      constructor() {
        this.terminateCalls = 0;
        this.onmessage = null;
        this.onerror = null;
        this.onmessageerror = null;
      }

      postMessage() {}

      emit(message) {
        this.onmessage?.({ data: message });
      }

      crash(message = "Worker crashed") {
        this.onerror?.({
          message,
          error: new Error(message),
        });
      }

      terminate() {
        this.terminateCalls += 1;
      }
    }

    class CapturedTimers {
      constructor() {
        this.callbacks = new Map();
        this.nextId = 1;
      }

      setTimeout = (callback) => {
        const id = this.nextId++;
        this.callbacks.set(id, callback);
        return id;
      };

      clearTimeout = (id) => {
        this.callbacks.delete(id);
      };

      fireAll() {
        for (const [id, callback] of [...this.callbacks.entries()]) {
          this.callbacks.delete(id);
          callback();
        }
      }
    }

    const startupTimers = new CapturedTimers();
    const startupWorkers = [];
    const startupClient = createRunnerClient({
      indexURL: "https://example.test/assets/pyodide/",
      workerFactory() {
        const worker = new FakeWorker();
        startupWorkers.push(worker);
        return worker;
      },
      timers: startupTimers,
      requestIdFactory: () => "startup-timeout",
      crossOriginIsolated: false,
    });
    const startup = startupClient.start();
    startup.catch(() => {});
    startupTimers.fireAll();
    let startupError;
    try {
      await startup;
    } catch (error) {
      startupError = {
        code: error.code,
        status: error.status,
        requestId: error.requestId,
      };
    }

    const crashWorkers = [];
    const ids = ["init-1", "run-1", "init-2", "run-2", "init-3", "run-3"];
    let idIndex = 0;
    const crashStates = [];
    const crashClient = createRunnerClient({
      indexURL: "https://example.test/assets/pyodide/",
      workerFactory() {
        const worker = new FakeWorker();
        crashWorkers.push(worker);
        return worker;
      },
      requestIdFactory: () => ids[idIndex++],
      crossOriginIsolated: false,
      onStateChange: ({ status }) => crashStates.push(status),
    });
    const started = crashClient.start();
    crashWorkers[0].emit({
      type: "status",
      requestId: "init-1",
      status: "ready",
    });
    await started;
    const running = crashClient.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('ok')",
    });
    running.catch(() => {});
    crashWorkers[0].emit({
      type: "fatal",
      requestId: "run-1",
      error: {
        name: "PythonFatalError",
        message: "runtime crashed",
      },
    });
    let crashError;
    try {
      await running;
    } catch (error) {
      crashError = {
        code: error.code,
        status: error.status,
        requestId: error.requestId,
      };
    }
    const retry = crashClient.start();
    crashWorkers[1].emit({
      type: "status",
      requestId: "init-2",
      status: "ready",
    });
    await retry;
    const nextRun = crashClient.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('ok')",
    });
    crashWorkers[1].emit({
      type: "result",
      requestId: "run-2",
      result: {
        requestId: "run-2",
        status: "passed",
        visible: {
          stdout: "ok\n",
          stderr: "",
          inputs: [],
          error: null,
          durationMs: 1,
          truncated: false,
        },
        grading: {
          sourcePassed: true,
          visiblePassed: true,
          hiddenPassed: true,
          failureCode: null,
          feedbackKey: null,
        },
      },
    });
    const recovered = await nextRun;
    crashWorkers[1].crash("ready Worker crashed");
    const readyCrashStatusAfterError = crashClient.status;
    const readyCrashWorkerCount = crashWorkers.length;
    const readyCrashTerminations = crashWorkers[1].terminateCalls;
    const readyRecovery = crashClient.start();
    crashWorkers[2].emit({
      type: "status",
      requestId: "init-3",
      status: "ready",
    });
    await readyRecovery;
    const runAfterReadyCrash = crashClient.run({
      level: { id: 1, kind: "lesson" },
      validation: { cases: [] },
      code: "print('ok')",
    });
    crashWorkers[2].emit({
      type: "result",
      requestId: "run-3",
      result: {
        requestId: "run-3",
        status: "passed",
        visible: {
          stdout: "ok again\n",
          stderr: "",
          inputs: [],
          error: null,
          durationMs: 1,
          truncated: false,
        },
        grading: {
          sourcePassed: true,
          visiblePassed: true,
          hiddenPassed: true,
          failureCode: null,
          feedbackKey: null,
        },
      },
    });
    const recoveredAfterReadyCrash = await runAfterReadyCrash;
    return {
      startupError,
      startupStatus: startupClient.status,
      startupWorkerTerminations: startupWorkers[0].terminateCalls,
      crashError,
      crashedWorkerTerminations: crashWorkers[0].terminateCalls,
      crashWorkerCount: crashWorkers.length,
      recoveredStatus: recovered.status,
      readyCrashStatusAfterError,
      readyCrashWorkerCount,
      readyCrashTerminations,
      recoveredAfterReadyCrash: recoveredAfterReadyCrash.visible.stdout,
      crashStates,
    };
  });

  expect(observed).toEqual({
    startupError: {
      code: "STARTUP_TIMEOUT",
      status: "failed",
      requestId: "startup-timeout",
    },
    startupStatus: "failed",
    startupWorkerTerminations: 1,
    crashError: {
      code: "WORKER_FATAL",
      status: "error",
      requestId: "run-1",
    },
    crashedWorkerTerminations: 1,
    crashWorkerCount: 3,
    recoveredStatus: "passed",
    readyCrashStatusAfterError: "loading",
    readyCrashWorkerCount: 3,
    readyCrashTerminations: 1,
    recoveredAfterReadyCrash: "ok again\n",
    crashStates: [
      "loading",
      "ready",
      "running",
      "restarting",
      "loading",
      "ready",
      "running",
      "ready",
      "restarting",
      "loading",
      "ready",
      "running",
      "ready",
    ],
  });
});

test("source policy enforces exact cumulative concept boundaries", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const boundaries = [
    {
      label: "dict.items",
      before: 22,
      after: 23,
      code: 'hero = {"name": "Mira"}\nprint(hero.items())\n',
    },
    {
      label: "multi-argument range",
      before: 12,
      after: 13,
      code: "for number in range(1, 4):\n    print(number)\n",
    },
    {
      label: "pass",
      before: 25,
      after: 26,
      code: "pass\n",
    },
    {
      label: "math import",
      before: 35,
      after: 36,
      code: "import math\nprint(math.sqrt(81))\n",
    },
    {
      label: "random import",
      before: 37,
      after: 38,
      code: "import random\nprint(random.randint(1, 6))\n",
    },
    {
      label: "statistics import",
      before: 38,
      after: 39,
      code: "from statistics import mean\nprint(mean([1, 2]))\n",
    },
    {
      label: "class",
      before: 40,
      after: 41,
      code: "class Beacon:\n    pass\n\nbeacon = Beacon()\n",
    },
  ];

  for (const boundary of boundaries) {
    const rejected = await checkSource(page, boundary.before, boundary.code);
    const accepted = await checkSource(page, boundary.after, boundary.code);
    expect(
      rejected.grading,
      `${boundary.label} must be rejected before its unlock`,
    ).toMatchObject({
      sourcePassed: false,
      failureCode: "future_concept",
      feedbackKey: "future_concept",
    });
    expect(
      rejected.visible.error.traceback,
      `${boundary.label} must include a source location`,
    ).toMatch(/^Line \d+, column \d+$/);
    expect(
      accepted.grading.sourcePassed,
      `${boundary.label} must be accepted at its unlock`,
    ).toBe(true);
  }
});

test("source policy accepts all references and enforces canonical source matchers", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const referenceFailures = [];

  for (const [levelId, code] of referenceSolutions) {
    const result = await checkSource(page, levelId, code, {
      sourceRequirements: true,
    });
    if (!result.grading?.sourcePassed) {
      referenceFailures.push({
        levelId,
        failureCode: result.grading?.failureCode,
        error: result.visible?.error,
        thrown: result.thrown,
      });
    }
  }
  expect(referenceFailures).toEqual([]);

  const structuralNearMisses = [
    unit06NearMisses.find(({ caseId }) => caseId === "define-without-call"),
    unit06NearMisses.find(
      ({ caseId }) => caseId === "hard-coded-parameter-output",
    ),
    unit07NearMisses.find(({ caseId }) => caseId === "bare-except"),
    unit08NearMisses.find(({ caseId }) => caseId === "missing-average-alias"),
    unit09NearMisses.find(
      ({ caseId }) => caseId === "assigning-class-not-instance",
    ),
  ];
  for (const nearMiss of structuralNearMisses) {
    const result = await checkSource(page, nearMiss.levelId, nearMiss.code, {
      sourceRequirements: true,
    });
    expect(
      result.grading.sourcePassed,
      `level ${nearMiss.levelId} ${nearMiss.caseId}`,
    ).toBe(false);
    expect(
      result.grading.failureCode,
      `level ${nearMiss.levelId} ${nearMiss.caseId}`,
    ).toMatch(/^(?:missing_requirement|forbidden_requirement)$/);
  }
});

test("denies global capabilities without scanning comments or strings", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const denied = [
    "import js\n",
    "import pyodide\n",
    "import micropip\n",
    "import os\n",
    'eval("1 + 1")\n',
    'exec("print(1)")\n',
    'compile("1", "<text>", "exec")\n',
    "globals()\n",
    "locals()\n",
    "vars()\n",
    'getattr(object(), "name")\n',
    'setattr(object(), "name", 1)\n',
    'delattr(object(), "name")\n',
    "breakpoint()\n",
    "help()\n",
    'print(__import__("math"))\n',
    "print((1).__class__)\n",
  ];
  for (const code of denied) {
    const result = await checkSource(page, 50, code);
    expect(result.grading).toMatchObject({
      sourcePassed: false,
      failureCode: "unsafe_capability",
      feedbackKey: "unsafe_capability",
    });
  }

  for (const code of [
    'with open("/tmp/escape.txt", "w") as file:\n    file.write("x")\n',
    'with open("../escape.txt", "w") as file:\n    file.write("x")\n',
    'with open("folder\\\\escape.txt", "w") as file:\n    file.write("x")\n',
  ]) {
    const result = await checkSource(page, 49, code);
    expect(result.grading.failureCode).toBe("unsafe_capability");
  }

  const prose = await checkSource(
    page,
    1,
    '# eval, exec, import js\nprint("eval import js is text")\n',
  );
  expect(prose.grading.sourcePassed).toBe(true);

  const oversized = await checkSource(page, 50, `#${"x".repeat(20 * 1024)}\n`);
  expect(oversized.thrown).toMatchObject({
    name: "RuntimeProtocolError",
    code: "INVALID_PROTOCOL",
  });
  expect(oversized.thrown.message).toContain("20 KiB");
});

test("streams normalize output, separate stderr, and enforce input limits", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const normalized = await runValidation(page, {
    code: 'print("alpha\\r\\nbeta\\r")\n',
    cases: [
      runtimeCase({
        assertions: [
          { type: "stdoutExact", value: "alpha\nbeta" },
          { type: "stderrExact", value: "" },
          { type: "inputsConsumed", count: 0 },
        ],
      }),
    ],
  });
  expect(normalized).toMatchObject({
    status: "passed",
    visible: {
      stdout: "alpha\nbeta",
      stderr: "",
      inputs: [],
      error: null,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
    },
  });

  const extraBlankLine = await runValidation(page, {
    code: 'print("ready\\n")\n',
    cases: [
      runtimeCase({
        assertions: [{ type: "stdoutExact", value: "ready" }],
      }),
    ],
  });
  expect(extraBlankLine).toMatchObject({
    status: "failed",
    visible: { stdout: "ready\n", error: null },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      hiddenPassed: false,
      failureCode: "visible_mismatch",
    },
  });

  const transcript = await runValidation(page, {
    code: "first = input()\nsecond = input()\nprint(first + second)\n",
    cases: [
      runtimeCase({
        inputs: ["north", "camp"],
        assertions: [
          { type: "stdoutExact", value: "northcamp" },
          { type: "inputsConsumed", count: 2 },
        ],
      }),
    ],
  });
  expect(transcript).toMatchObject({
    status: "passed",
    visible: {
      stdout: "northcamp",
      inputs: [
        { prompt: "", answer: "north" },
        { prompt: "", answer: "camp" },
      ],
    },
  });

  const exactConsumption = await runValidation(page, {
    code: "print(input())\n",
    cases: [
      runtimeCase({
        inputs: ["used", "unused"],
        assertions: [
          { type: "stdoutExact", value: "used" },
          { type: "inputsConsumed", count: 2 },
        ],
      }),
    ],
  });
  expect(exactConsumption.grading.failureCode).toBe("visible_mismatch");
  expect(exactConsumption.visible.inputs).toEqual([
    { prompt: "", answer: "used" },
  ]);

  const exhaustedInput = await runValidation(page, {
    code: "for number in range(9):\n    print(input())\n",
    cases: [
      runtimeCase({
        inputs: Array.from({ length: 9 }, (_, index) => String(index)),
        assertions: [],
      }),
    ],
  });
  expect(exhaustedInput).toMatchObject({
    status: "error",
    visible: {
      error: {
        type: "EOFError",
        message: "The program asked for more input than this mission provides.",
      },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "runtime_exception",
    },
  });
  expect(exhaustedInput.visible.inputs).toHaveLength(8);

  const separateError = await runValidation(page, {
    code: 'print("before")\nprint(1 / 0)\n',
    cases: [runtimeCase()],
  });
  expect(separateError).toMatchObject({
    status: "error",
    visible: {
      stdout: "before",
      error: {
        type: "ZeroDivisionError",
        message: "A number cannot be divided by zero.",
      },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "runtime_exception",
    },
  });
  expect(separateError.visible.stderr).toContain("ZeroDivisionError");
  expect(separateError.visible.error.traceback).toContain("<level-50>");

  const deepTracebackCode = [
    "def step_0():\n    return 1 / 0",
    ...Array.from(
      { length: 399 },
      (_, index) => `def step_${index + 1}():\n    return step_${index}()`,
    ),
    "step_399()",
  ].join("\n");
  const truncatedStderr = await runValidation(page, {
    code: deepTracebackCode,
    cases: [runtimeCase()],
  });
  expect(truncatedStderr).toMatchObject({
    status: "error",
    visible: {
      truncated: true,
      error: { type: "ZeroDivisionError" },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "runtime_exception",
    },
  });
  expect(
    new TextEncoder().encode(truncatedStderr.visible.stderr).byteLength,
  ).toBeLessThanOrEqual(16 * 1024);

  const truncated = await runValidation(page, {
    code: 'for number in range(2000):\n    print("0123456789")\n',
    cases: [runtimeCase()],
  });
  expect(truncated).toMatchObject({
    status: "error",
    visible: { truncated: true },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "output_limit",
    },
  });
  expect(
    new TextEncoder().encode(truncated.visible.stdout).byteLength,
  ).toBeLessThanOrEqual(16 * 1024);

  const sixCases = await runValidation(page, {
    code: 'print("ok")\n',
    cases: Array.from({ length: 6 }, (_, index) =>
      runtimeCase({
        id: index === 0 ? "visible" : `hidden-${index}`,
        visibility: index === 0 ? "visible" : "hidden",
      }),
    ),
  });
  expect(sixCases.status).toBe("passed");

  const repeatedOutput = Array.from({ length: 1_200 }, () => "0123456789").join(
    "\n",
  );
  const attemptLimited = await runValidation(page, {
    code: 'for number in range(1200):\n    print("0123456789")\n',
    cases: Array.from({ length: 5 }, (_, index) =>
      runtimeCase({
        id: index === 0 ? "visible" : `hidden-${index}`,
        visibility: index === 0 ? "visible" : "hidden",
        assertions: [{ type: "stdoutExact", value: repeatedOutput }],
      }),
    ),
  });
  expect(attemptLimited).toMatchObject({
    status: "error",
    visible: {
      truncated: true,
      error: {
        type: "ResourceLimitError",
        message: "Captured output exceeded the allowed limit.",
      },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: false,
      failureCode: "output_limit",
    },
  });
});

test("filesystem quotas and isolation keep each case and attempt separate", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const seeded = await runValidation(page, {
    code:
      'with open("seed.txt") as source:\n' +
      "    content = source.read()\n" +
      'with open("copy.txt", "w") as destination:\n' +
      "    destination.write(content)\n" +
      "print(content.strip())\n",
    cases: [
      runtimeCase({
        seedFiles: { "seed.txt": "ready\n" },
        assertions: [
          { type: "stdoutExact", value: "ready" },
          { type: "fileExact", path: "copy.txt", value: "ready\n" },
          { type: "fileAbsent", path: "missing.txt" },
          { type: "fileCountAtMost", count: 2 },
        ],
      }),
    ],
  });
  expect(seeded.status).toBe("passed");

  const caseIsolation = await runValidation(page, {
    code:
      "mode = input()\n" +
      'if mode == "write":\n' +
      '    with open("case-only.txt", "w") as file:\n' +
      '        file.write("visible")\n',
    cases: [
      runtimeCase({
        inputs: ["write"],
        assertions: [
          {
            type: "fileExact",
            path: "case-only.txt",
            value: "visible",
          },
        ],
      }),
      runtimeCase({
        id: "hidden-fresh-files",
        visibility: "hidden",
        inputs: ["skip"],
        assertions: [{ type: "fileAbsent", path: "case-only.txt" }],
      }),
    ],
  });
  expect(caseIsolation.status).toBe("passed");

  const firstAttempt = await runValidation(page, {
    code:
      "secret = 7\n" +
      'with open("attempt-only.txt", "w") as file:\n' +
      '    file.write("temporary")\n',
    cases: [
      runtimeCase({
        assertions: [
          {
            type: "fileExact",
            path: "attempt-only.txt",
            value: "temporary",
          },
        ],
      }),
    ],
  });
  expect(firstAttempt.status).toBe("passed");

  const freshNamespace = await runValidation(page, {
    code: "print(secret)\n",
    cases: [runtimeCase()],
  });
  expect(freshNamespace.visible.error.type).toBe("NameError");

  const cleanAfterError = await runValidation(page, {
    code: 'print("clean")\n',
    cases: [
      runtimeCase({
        assertions: [
          { type: "stdoutExact", value: "clean" },
          { type: "fileAbsent", path: "attempt-only.txt" },
        ],
      }),
    ],
  });
  expect(cleanAfterError.status).toBe("passed");

  for (const code of [
    'with open("exact.txt", "w") as file:\n    file.write("x" * 32768)\n',
    'for index in range(8):\n    with open(f"exact-{index}.txt", "w") as file:\n        file.write("x" * 8192)\n',
  ]) {
    const acceptedBoundary = await runValidation(page, {
      code,
      cases: [runtimeCase()],
    });
    expect(acceptedBoundary.status).toBe("passed");
  }

  for (const code of [
    'with open("large.txt", "w") as file:\n    file.write("x" * 33000)\n',
    'for index in range(3):\n    with open(f"chunk-{index}.txt", "w") as file:\n        file.write("x" * 25000)\n',
    'for index in range(9):\n    with open(f"file-{index}.txt", "w") as file:\n        file.write("x")\n',
  ]) {
    const limited = await runValidation(page, {
      code,
      cases: [runtimeCase()],
    });
    expect(limited).toMatchObject({
      status: "error",
      visible: { error: { type: "ResourceLimitError" } },
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        failureCode: "runtime_exception",
      },
    });
  }

  const symlinkCapability = await runValidation(page, {
    code: 'import os\nos.symlink("target.txt", "link.txt")\n',
    cases: [runtimeCase()],
  });
  expect(symlinkCapability.grading).toMatchObject({
    sourcePassed: false,
    failureCode: "unsafe_capability",
  });
});

test("setup DSL executes every operation and assertion with trusted references", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const code = [
    "import random",
    "",
    "def add(left, right):",
    "    return left + right",
    "",
    "def identity(value):",
    "    return value",
    "",
    "def greet(name):",
    '    print(f"Hi {name}")',
    "",
    "def helper_a():",
    "    return 1",
    "",
    "def helper_b():",
    "    return 2",
    "",
    "def orchestrate():",
    "    helper_a()",
    "    helper_b()",
    '    return "done"',
    "",
    "def roll(seed):",
    "    random.seed(seed)",
    "    return random.randint(1, 6)",
    "",
    "class Counter:",
    "    def __init__(self):",
    "        self.count = 0",
    "",
    "    def add(self, amount):",
    "        self.count += amount",
    "",
    "    def total(self):",
    "        return self.count",
    "",
    "module_value = 5",
    "roll_result = roll(4)",
    'with open("note.txt", "w") as file:',
    '    file.write("ready\\n")',
    'print("module")',
    "",
  ].join("\n");
  const result = await runValidation(page, {
    code,
    cases: [
      runtimeCase({
        setup: [
          {
            op: "bindValue",
            value: { items: [1, 2] },
            bind: "payload",
          },
          {
            op: "construct",
            className: "Counter",
            args: [],
            bind: "counter",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "add",
            args: [2],
            bind: "firstAdd",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "total",
            args: [],
            bind: "total",
          },
          {
            op: "callFunction",
            function: "add",
            args: [2, 3],
            bind: "sum",
          },
          {
            op: "callFunction",
            function: "greet",
            args: ["Ada"],
            captureStdoutAs: "greeting",
          },
          {
            op: "snapshot",
            target: { ref: "payload" },
            bind: "before",
          },
          {
            op: "callFunction",
            function: "identity",
            args: [{ ref: "payload" }],
            bind: "samePayload",
          },
          {
            op: "instrumentFunctions",
            names: ["helper_a", "helper_b"],
            bind: "trace",
          },
          {
            op: "callFunction",
            function: "orchestrate",
            args: [],
            bind: "orchestration",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "module" },
          { type: "stderrExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "symbolExists",
            symbol: "add",
            symbolType: "function",
          },
          {
            type: "namespaceValue",
            path: "module_value",
            value: 5,
          },
          {
            type: "callReturn",
            function: "add",
            args: [4, 5],
            value: 9,
          },
          {
            type: "callReturn",
            function: "roll",
            args: [9],
            reference: "seededRandInt",
          },
          {
            type: "callStdout",
            function: "greet",
            args: ["Bo"],
            value: "Hi Bo",
          },
          {
            type: "classScenario",
            className: "Counter",
            args: [],
            steps: [
              {
                op: "call",
                method: "add",
                args: [4],
                bind: "scenarioAdd",
              },
              {
                op: "call",
                method: "total",
                args: [],
                bind: "scenarioTotal",
              },
              {
                op: "inspectAttribute",
                attribute: "count",
                bind: "scenarioCount",
              },
              {
                op: "inspectReturn",
                actual: { ref: "scenarioTotal" },
              },
            ],
            returns: [{ actual: { ref: "scenarioTotal" }, value: 4 }],
            attributes: [{ actual: { ref: "scenarioCount" }, value: 4 }],
          },
          {
            type: "fileExact",
            path: "note.txt",
            value: "ready\n",
          },
          { type: "fileAbsent", path: "absent.txt" },
          { type: "fileCountAtMost", count: 1 },
          {
            type: "bindingValue",
            actual: { ref: "sum" },
            value: 5,
          },
          {
            type: "bindingValue",
            actual: { ref: "greeting" },
            value: "Hi Ada",
          },
          {
            type: "sameIdentity",
            left: { ref: "samePayload" },
            right: { ref: "payload" },
          },
          {
            type: "notMutated",
            actual: { ref: "payload" },
            before: { ref: "before" },
          },
          {
            type: "callOrder",
            trace: { ref: "trace" },
            names: ["helper_a", "helper_b"],
          },
          {
            type: "referenceEqual",
            actualPath: "roll_result",
            reference: "seededRandInt",
            args: [4],
          },
        ],
      }),
    ],
  });
  expect(result).toMatchObject({
    status: "passed",
    visible: {
      stdout: "module",
      stderr: "",
      error: null,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
      feedbackKey: null,
    },
  });
});

test("setup DSL rejects unknown operations, bindings, references, and snapshots", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const invalidCases = [
    runtimeCase({
      setup: [{ op: "unknown", bind: "value" }],
    }),
    runtimeCase({
      setup: [
        { op: "bindValue", value: 1, bind: "duplicate" },
        { op: "bindValue", value: 2, bind: "duplicate" },
      ],
    }),
    runtimeCase({
      setup: [
        {
          op: "callFunction",
          function: "identity",
          args: [{ ref: "missing" }],
          bind: "value",
        },
      ],
    }),
    runtimeCase({
      setup: [
        {
          op: "callFunction",
          function: "make_set",
          args: [],
          bind: "items",
        },
        {
          op: "snapshot",
          target: { ref: "items" },
          bind: "snapshot",
        },
      ],
    }),
    runtimeCase({
      assertions: [{ type: "unknown", value: 1 }],
    }),
  ];
  const code = [
    "def identity(value):",
    "    return value",
    "",
    "def make_set():",
    "    return {1, 2}",
    "",
    'print("ok")',
    "",
  ].join("\n");

  for (const testCase of invalidCases) {
    const result = await runValidation(page, {
      code,
      cases: [testCase],
    });
    expect(result).toMatchObject({
      status: "error",
      visible: { error: { type: "HarnessError" } },
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        hiddenPassed: false,
        failureCode: "harness_error",
      },
    });
  }

  const tooManyCases = await runValidation(page, {
    code: 'print("ok")\n',
    cases: Array.from({ length: 7 }, (_, index) =>
      runtimeCase({
        id: index === 0 ? "visible" : `hidden-${index}`,
        visibility: index === 0 ? "visible" : "hidden",
      }),
    ),
  });
  expect(tooManyCases).toMatchObject({
    status: "error",
    visible: { error: { type: "HarnessError" } },
    grading: { failureCode: "harness_error" },
  });
});

test("isolation emits progress only before hidden checking", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const passingCase = (id, visibility) =>
    runtimeCase({
      id,
      visibility,
      assertions: [{ type: "stdoutExact", value: "ok" }],
    });
  const withHidden = await runValidation(page, {
    code: 'print("ok")\n',
    cases: [
      passingCase("visible", "visible"),
      passingCase("hidden-one", "hidden"),
      passingCase("hidden-two", "hidden"),
    ],
  });
  expect(withHidden.status).toBe("passed");
  expect(await readProgress(page)).toEqual([
    {
      type: "progress",
      requestId: withHidden.requestId,
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 3,
    },
  ]);

  const visibleFailure = await runValidation(page, {
    code: 'print("wrong")\n',
    cases: [
      passingCase("visible", "visible"),
      passingCase("hidden-one", "hidden"),
    ],
  });
  expect(visibleFailure.status).toBe("failed");
  expect(await readProgress(page)).toEqual([]);

  const visibleOnly = await runValidation(page, {
    code: 'print("ok")\n',
    cases: [passingCase("visible", "visible")],
  });
  expect(visibleOnly.status).toBe("passed");
  expect(await readProgress(page)).toEqual([]);
});

test("setup DSL preserves Unit 6 and Unit 7 same-node dataflow contracts", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const reviewContracts = [
    unit06NearMisses.find(
      ({ caseId }) => caseId === "decoy-number-use-hard-coded-return",
    ),
    unit06NearMisses.find(
      ({ caseId }) => caseId === "decoy-parameters-hard-coded-return",
    ),
    unit06NearMisses.find(({ caseId }) => caseId === "return-inside-loop"),
    unit07NearMisses.find(
      ({ caseId }) => caseId === "risky-operation-outside-try",
    ),
    unit07NearMisses.find(
      ({ caseId }) => caseId === "decoy-negative-comparison",
    ),
    unit07NearMisses.find(({ caseId }) => caseId === "ignored-read-result"),
    unit07NearMisses.find(
      ({ caseId }) => caseId === "disconnected-file-accumulator",
    ),
  ];

  for (const nearMiss of reviewContracts) {
    const result = await checkSource(page, nearMiss.levelId, nearMiss.code, {
      sourceRequirements: true,
    });
    expect(
      result.grading.sourcePassed,
      `level ${nearMiss.levelId} ${nearMiss.caseId}`,
    ).toBe(false);
    expect(
      result.grading.failureCode,
      `level ${nearMiss.levelId} ${nearMiss.caseId}`,
    ).toMatch(/^(?:missing_requirement|forbidden_requirement)$/);
  }
});

test("isolation executes all 89 reference solutions against real cases", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const failures = [];

  for (const [levelId, code] of referenceSolutions) {
    const result = await checkSource(page, levelId, code, {
      sourceRequirements: true,
    });
    if (result.status !== "passed") {
      failures.push({
        levelId,
        status: result.status,
        grading: result.grading,
        error: result.visible?.error,
        thrown: result.thrown,
      });
    }
  }
  expect(failures).toEqual([]);
});
