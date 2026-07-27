import { expect, test } from "vitest";
import { CSP_NONCE } from "../../src/app/security.js";
import { PYODIDE_ASSETS, PYODIDE_VERSION } from "../../vite.config.js";

const expectedAssets = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

test("exposes pinned pyodide runtime constants", () => {
  expect(PYODIDE_VERSION).toBe("314.0.3");
  expect(CSP_NONCE).toBe("python-quest-codemirror");
  expect(PYODIDE_ASSETS).toEqual(expectedAssets);
});
