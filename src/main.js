import { bootstrap } from "./app/bootstrap.js";
import { createRunnerClient } from "./runtime/runner-client.js";

const indexURL = new URL(
  import.meta.env.BASE_URL + "assets/pyodide/",
  location.origin,
).href;
let app = null;
const runtime = createRunnerClient({
  indexURL,
  onStateChange(snapshot) {
    app?.handleRuntimeState(snapshot);
  },
  onProgress(progress) {
    app?.handleRuntimeProgress(progress);
  },
});

if (import.meta.env.DEV && new URLSearchParams(location.search).has("qa")) {
  const { startQa } = await import("./qa/harness.js");
  await startQa(document.querySelector("#app"));
} else {
  let storage;
  const scenario = import.meta.env.DEV
    ? new URLSearchParams(location.search).get("walkthrough")
    : null;
  if (scenario) {
    const { prepareWalkthrough } = await import("./qa/scenarios.js");
    storage = prepareWalkthrough(scenario, window);
  }
  app = bootstrap({ runtime, storage });
  if (scenario) {
    const banner = document.createElement("p");
    banner.className = "qa-workspace-banner";
    banner.textContent = `QA walkthrough — isolated sample progress (${scenario}). Your real saved work is untouched.`;
    document.querySelector(".app-header").after(banner);
  }
}

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .catch(() => {
        // Offline support is an enhancement; the app still runs online.
      });
  });
}
