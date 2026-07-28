import { saveProgress } from "../persistence/progress-store.js";
import { ACTIONS, reduce } from "../state/reducer.js";
import {
  selectCurrentLevel,
  selectProgress,
  selectRootAttributes,
} from "../state/selectors.js";

const ONBOARDING_COPY = "Learn Python by writing it. Fifty short missions lead from your first print to a complete Quest Pack Tracker. Your code runs on this device, and progress stays in this browser.";

function renderOnboarding(elements) {
  elements.onboardingHost.replaceChildren(
    Object.assign(document.createElement("p"), { textContent: ONBOARDING_COPY }),
    Object.assign(document.createElement("ol"), {
      innerHTML: "<li>Read one tiny lesson.</li><li>Change the starter code and press Run.</li><li>Pass the checks to unlock the next mission.</li>",
    }),
    elements.startButton,
    Object.assign(document.createElement("details"), {
      innerHTML: "<summary>How code running works</summary><p>Python runs in a Worker with a virtual filesystem, isolated from this page. This app is for your own learning code, not hostile code from strangers.</p>",
    }),
  );
}

function runtimeMessage(state, diagnostic) {
  if (state.runtime.status === "failed") {
    return diagnostic
      ? `Python engine is unavailable. Retry Python. ${diagnostic}`
      : "Python engine is unavailable. Retry Python.";
  }
  if (state.runtime.status === "running") {
    return "Python is running your code...";
  }
  if (state.runtime.status === "stopping") {
    return "Stopping this run...";
  }
  if (state.runtime.status === "restarting") {
    return "That run was stopped. Rebuilding the Python workspace...";
  }
  if (state.runtime.status === "ready") {
    return "Python ready";
  }
  if (state.onboardingComplete) {
    return "Loading Python on this device...";
  }
  return "Python engine starts when your quest begins.";
}

export function createController({ elements, initialState, storage, runtime = null }) {
  let state = initialState;
  let started = false;
  let runtimeOperation = null;
  let runtimeDiagnostic = null;

  function render() {
    const level = selectCurrentLevel(state);
    const progress = selectProgress(state);
    const attributes = selectRootAttributes(state, false);
    for (const [name, value] of Object.entries(attributes)) {
      elements.root.setAttribute(name, value);
    }

    elements.unitStatus.textContent = `Unit ${level.unitId} · Level ${level.id}`;
    elements.xpStatus.textContent = `${progress.xp} XP`;
    elements.progressStatus.textContent = `${progress.completed}/50 complete`;
    elements.runtimeStatus.textContent = runtimeMessage(
      state,
      runtimeDiagnostic,
    );
    elements.onboardingHost.hidden = state.onboardingComplete;
    elements.levelShell.hidden = !state.onboardingComplete;
    elements.runButton.textContent =
      state.runtime.status === "failed" ? "Retry Python" : "Run";
    elements.runButton.disabled =
      state.runtime.status !== "ready" &&
      state.runtime.status !== "failed";
  }

  function dispatch(action) {
    const nextState = reduce(state, action);
    if (nextState !== state) {
      state = nextState;
      render();
    }
    return state;
  }

  function completeOnboarding() {
    const before = state;
    dispatch({ type: ACTIONS.ONBOARDING_COMPLETED });
    if (state !== before) {
      saveProgress(storage, state);
      void startRuntime();
    }
  }

  function diagnosticFor(error) {
    const wasm =
      typeof WebAssembly === "object" ? "available" : "missing";
    const workerFeature =
      typeof Worker === "function" ? "available" : "missing";
    const detail =
      typeof error?.message === "string"
        ? error.message.replace(/\s+/g, " ").slice(0, 240)
        : "Runtime initialization failed";
    return `Diagnostic: WebAssembly ${wasm}; Worker ${workerFeature}; ${detail}`;
  }

  function startRuntime(retry = false) {
    if (!runtime || runtimeOperation) {
      return runtimeOperation;
    }
    if (!retry && runtime.status === "ready") {
      dispatch({ type: ACTIONS.RUNTIME_STATUS_CHANGED, status: "ready" });
      return Promise.resolve();
    }
    runtimeDiagnostic = null;
    dispatch({ type: ACTIONS.RUNTIME_STATUS_CHANGED, status: "loading" });
    const startMethod = retry
      ? runtime.retry ?? runtime.reset ?? runtime.start
      : runtime.start;
    const operation = Promise.resolve()
      .then(() => startMethod.call(runtime))
      .then(() => {
        if (started) {
          dispatch({
            type: ACTIONS.RUNTIME_STATUS_CHANGED,
            status: "ready",
          });
        }
      })
      .catch((error) => {
        if (started) {
          runtimeDiagnostic = diagnosticFor(error);
          dispatch({
            type: ACTIONS.RUNTIME_STATUS_CHANGED,
            status: "failed",
          });
        }
      })
      .finally(() => {
        if (runtimeOperation === operation) {
          runtimeOperation = null;
        }
      });
    runtimeOperation = operation;
    return operation;
  }

  function retryRuntime() {
    if (state.runtime.status === "failed") {
      void startRuntime(true);
    }
  }

  function start() {
    if (started) {
      return;
    }
    started = true;
    elements.startButton.addEventListener("click", completeOnboarding);
    elements.runButton.addEventListener("click", retryRuntime);
    renderOnboarding(elements);
    render();
    if (state.onboardingComplete) {
      void startRuntime();
    }
  }

  function destroy() {
    if (!started) {
      return;
    }
    started = false;
    elements.startButton.removeEventListener("click", completeOnboarding);
    elements.runButton.removeEventListener("click", retryRuntime);
    runtime?.destroy?.();
  }

  return { start, destroy, dispatch, getState: () => state };
}
