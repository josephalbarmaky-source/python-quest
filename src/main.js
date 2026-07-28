import { bootstrap } from "./app/bootstrap.js";
import { createRunnerClient } from "./runtime/runner-client.js";
import "./styles/editor.css";

const indexURL = new URL(
  import.meta.env.BASE_URL + "assets/pyodide/",
  location.origin,
).href;
const runtime = createRunnerClient({ indexURL });

bootstrap({ runtime });
