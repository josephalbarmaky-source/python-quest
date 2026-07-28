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

function runtimeMessage(state) {
  if (state.runtime.status === "failed") {
    return "Python engine is unavailable. Retry Python.";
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
    elements.runtimeStatus.textContent = runtime?.status === "failed"
      ? "Python engine is unavailable. Retry Python."
      : runtimeMessage(state);
    elements.onboardingHost.hidden = state.onboardingComplete;
    elements.levelShell.hidden = !state.onboardingComplete;
    elements.runButton.disabled = true;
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
    }
  }

  function start() {
    if (started) {
      return;
    }
    started = true;
    elements.startButton.addEventListener("click", completeOnboarding);
    renderOnboarding(elements);
    render();
  }

  function destroy() {
    if (!started) {
      return;
    }
    started = false;
    elements.startButton.removeEventListener("click", completeOnboarding);
  }

  return { start, destroy, dispatch, getState: () => state };
}
