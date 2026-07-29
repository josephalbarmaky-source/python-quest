import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { tmpdir } from "node:os";

import { afterEach, expect, test } from "vitest";

import { analyzeBuildBudget } from "../../scripts/check-build-budgets.mjs";

const temporaryDirectories = [];

function fixture() {
  const distDirectory = mkdtempSync(join(tmpdir(), "python-quest-budget-"));
  temporaryDirectories.push(distDirectory);
  mkdirSync(join(distDirectory, "assets"));
  const files = {
    "assets/index.js": "console.log('app shell');\n",
    "assets/shared.js": "export const shared = true;\n",
    "assets/codemirror-A1.js": "export const editor = true;\n",
    "assets/codemirror-app-A2.js": "export const authoredLookalike = true;\n",
    "assets/pyodide-A3-bC_9x.js": "export const runtimeWorker = true;\n",
    "assets/pyodide-worker-A3.js":
      "export const authoredLookalikeWorker = true;\n",
    "assets/index.css": "body { color: navy; }\n",
  };
  for (const [file, contents] of Object.entries(files)) {
    writeFileSync(join(distDirectory, file), contents);
  }
  const manifest = {
    "index.html": {
      file: "assets/index.js",
      name: "index",
      isEntry: true,
      imports: ["_shared.js", "_codemirror.js", "_codemirror-app.js"],
      css: ["assets/index.css"],
    },
    "_shared.js": {
      file: "assets/shared.js",
      name: "shared",
      css: ["assets/index.css"],
    },
    "_codemirror.js": {
      file: "assets/codemirror-A1.js",
      name: "codemirror",
    },
    "_codemirror-app.js": {
      file: "assets/codemirror-app-A2.js",
      name: "codemirror-app",
    },
  };
  return { distDirectory, files, manifest };
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("recursively counts unique manifest chunks and excludes only explicitly authorized names", () => {
  const { distDirectory, files, manifest } = fixture();

  const report = analyzeBuildBudget({ distDirectory, manifest });

  expect(report.javascript.counted.map(({ file }) => file)).toEqual([
    "assets/codemirror-app-A2.js",
    "assets/index.js",
    "assets/pyodide-worker-A3.js",
    "assets/shared.js",
  ]);
  expect(report.javascript.excluded.map(({ file }) => file)).toEqual([
    "assets/codemirror-A1.js",
    "assets/pyodide-A3-bC_9x.js",
  ]);
  expect(report.javascript.gzipBytes).toBe(
    [
      "assets/codemirror-app-A2.js",
      "assets/index.js",
      "assets/pyodide-worker-A3.js",
      "assets/shared.js",
    ].reduce(
      (total, file) =>
        total + gzipSync(readFileSync(join(distDirectory, file))).byteLength,
      0,
    ),
  );
  expect(report.css).toEqual({
    counted: [
      {
        file: "assets/index.css",
        bytes: Buffer.byteLength(files["assets/index.css"]),
      },
    ],
    bytes: Buffer.byteLength(files["assets/index.css"]),
  });
});

test("fails closed when an entry references a missing manifest chunk", () => {
  const { distDirectory, manifest } = fixture();
  manifest["index.html"].imports.push("_missing.js");

  expect(() => analyzeBuildBudget({ distDirectory, manifest })).toThrow(
    /missing manifest chunk.*_missing\.js/i,
  );
});
