/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import { createController } from "../../src/app/controller.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createRunnerClient } from "../../src/runtime/runner-client.js";

test("clearing progress during a real client run restarts the Worker before onboarding resumes", async () => {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const workers = [];
  let controller;
  let sequence = 0;
  const runtime = createRunnerClient({
    indexURL: "https://example.test/assets/pyodide/",
    requestIdFactory: () => `reset-test-${++sequence}`,
    crossOriginIsolated: false,
    workerFactory() {
      const worker = {
        messages: [],
        postMessage(message) {
          this.messages.push(message);
        },
        terminate: vi.fn(),
      };
      workers.push(worker);
      return worker;
    },
    onStateChange(snapshot) {
      controller?.handleRuntimeState(snapshot);
    },
  });
  const initialized = runtime.start();
  workers[0].onmessage({
    data: {
      type: "status",
      requestId: workers[0].messages[0].requestId,
      status: "ready",
    },
  });
  await initialized;
  controller = createController({
    elements,
    runtime,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentStage: "task",
    },
    storage: { getItem: () => null, setItem: vi.fn() },
  });
  try {
    controller.start();
    elements.runButton.click();
    expect(runtime.status).toBe("running");
    const oldReceiver = workers[0].onmessage;
    const oldRun = workers[0].messages.find(
      (message) => message.type === "run",
    );
    elements.settingsButton.click();
    [...elements.pageHost.querySelectorAll("button")]
      .find((button) => button.textContent === "Clear new-course work")
      .click();
    elements.dialogHost
      .querySelector(".destructive-dialog .danger-button")
      .click();
    elements.pageHost
      .querySelector('[data-action="continue-learning"]')
      .click();
    elements.stageNav.querySelector('[data-stage="task"]').click();
    await Promise.resolve();
    await Promise.resolve();
    expect(workers[0].terminate).toHaveBeenCalledTimes(1);
    expect(workers).toHaveLength(2);
    expect(runtime.status).toBe("loading");
    expect(controller.getState().runtime.status).toBe("loading");
    expect(elements.runButton.disabled).toBe(true);
    oldReceiver({
      data: { type: "status", requestId: oldRun.requestId, status: "ready" },
    });
    expect(controller.getState().runtime.status).toBe("loading");
    workers[1].onmessage({
      data: {
        type: "status",
        requestId: workers[1].messages[0].requestId,
        status: "ready",
      },
    });
    await vi.waitFor(() =>
      expect(controller.getState().runtime.status).toBe("ready"),
    );
    expect(controller.getState().completed).toEqual({});
    expect(controller.getState().runtime.result).toBeNull();
    elements.runButton.click();
    expect(runtime.status).toBe("running");
    expect(workers[1].messages.some((message) => message.type === "run")).toBe(
      true,
    );
  } finally {
    controller.destroy();
  }
});
