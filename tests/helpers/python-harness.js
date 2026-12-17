import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Keep python3 -c below the Linux runner's per-argument limit. The harness
// alone is over 128 KiB. stdin remains available for the test's JSON payload.
const path = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../src/runtime/harness.py",
);
export const loadPythonHarness = `with open(${JSON.stringify(path)}, "rb") as _pq_source:
    exec(compile(_pq_source.read(), _pq_source.name, "exec"))
del _pq_source`;
