import { bootstrap } from "./app/bootstrap.js";
import { createRunnerClient } from "./runtime/runner-client.js";
import "./styles/editor.css";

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

app = bootstrap({ runtime });
