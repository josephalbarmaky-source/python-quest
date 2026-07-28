import "../styles/fonts.css";
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/components.css";
import "../styles/motion.css";

import { levels } from "../curriculum/index.js";
import { loadProgress } from "../persistence/progress-store.js";
import { createInitialState } from "../state/reducer.js";
import { createHashRouter } from "./routing.js";
import { createController } from "./controller.js";
import { createAppShell } from "../ui/app-shell.js";

function browserStorage(window) {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function bootstrap({ root, storage, runtime = null, window = globalThis.window } = {}) {
  const appRoot = root ?? window?.document?.querySelector("#app");
  if (!appRoot) {
    throw new Error("Python Quest requires an #app root");
  }

  const progressStorage = storage ?? browserStorage(window);
  const repaired = loadProgress(progressStorage, levels);
  const initialState = { ...createInitialState(), ...repaired };
  const elements = createAppShell(appRoot);
  const controller = createController({
    elements,
    initialState,
    storage: progressStorage,
    runtime,
  });
  const router = window
    ? createHashRouter({
      window,
      getState: controller.getState,
      dispatch: controller.dispatch,
    })
    : null;

  controller.setNavigate((levelId) => router?.navigate(levelId));
  controller.start();
  router?.start();

  return {
    ...controller,
    elements,
    runtime,
    destroy() {
      router?.destroy();
      controller.destroy();
    },
  };
}
