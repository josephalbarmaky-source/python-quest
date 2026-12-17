import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

export const APP_SHELL_GZIP_BUDGET_BYTES = 220 * 1024;
export const CSS_BUDGET_BYTES = 80 * 1024;
export const ART_BUDGET_BYTES = 512 * 1024;

const AUTHORIZED_EXCLUSION_NAMES = new Set([
  "codemirror",
  "lezer",
  "pyodide",
  "pyodide-worker",
  "style-mod",
]);
const AUTHORIZED_ORPHAN_CHUNK_PATTERNS = [
  {
    name: "pyodide",
    pattern: /^assets\/pyodide-[A-Za-z0-9_-]{8}\.js$/,
  },
];

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function normalizedPath(file) {
  return file.split(sep).join("/");
}

function assertRelativeBuildFile(file) {
  if (
    typeof file !== "string" ||
    file.length === 0 ||
    isAbsolute(file) ||
    file.split("/").includes("..")
  ) {
    throw new Error(`Invalid emitted build file: ${String(file)}`);
  }
  return file;
}

function emittedFiles(directory) {
  const found = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...emittedFiles(absolute));
    } else if (entry.isFile()) {
      found.push(absolute);
    }
  }
  return found;
}

function isAuthorizedExclusion(chunk) {
  if (chunk.name !== null) {
    return AUTHORIZED_EXCLUSION_NAMES.has(chunk.name);
  }
  return AUTHORIZED_ORPHAN_CHUNK_PATTERNS.some(
    ({ name, pattern }) =>
      AUTHORIZED_EXCLUSION_NAMES.has(name) && pattern.test(chunk.file),
  );
}

function readBuildFile(distDirectory, file) {
  const relativeFile = assertRelativeBuildFile(file);
  const absolute = join(distDirectory, relativeFile);
  let contents;
  try {
    contents = readFileSync(absolute);
  } catch (error) {
    throw new Error(`Missing emitted build file: ${relativeFile}`, {
      cause: error,
    });
  }
  return contents;
}

function collectManifestJavaScript(manifest) {
  if (!isRecord(manifest)) {
    throw new Error("Vite manifest must be an object");
  }
  const entries = Object.entries(manifest)
    .filter(([, chunk]) => isRecord(chunk) && chunk.isEntry === true)
    .map(([key]) => key)
    .sort();
  if (entries.length === 0) {
    throw new Error("Vite manifest contains no JavaScript entry");
  }

  const chunks = new Map();
  const visited = new Set();
  const pending = [...entries];
  while (pending.length > 0) {
    const key = pending.pop();
    if (visited.has(key)) {
      continue;
    }
    visited.add(key);
    const chunk = manifest[key];
    if (!isRecord(chunk)) {
      throw new Error(`Missing manifest chunk referenced by entry: ${key}`);
    }
    if (typeof chunk.file === "string" && chunk.file.endsWith(".js")) {
      chunks.set(chunk.file, {
        file: chunk.file,
        name: typeof chunk.name === "string" ? chunk.name : null,
      });
    }
    for (const dependency of [
      ...(Array.isArray(chunk.imports) ? chunk.imports : []),
      ...(Array.isArray(chunk.dynamicImports) ? chunk.dynamicImports : []),
    ]) {
      if (!Object.hasOwn(manifest, dependency)) {
        throw new Error(
          `Missing manifest chunk referenced by ${key}: ${dependency}`,
        );
      }
      pending.push(dependency);
    }
  }
  return chunks;
}

function collectCssFiles(manifest, distDirectory) {
  const files = new Set();
  for (const chunk of Object.values(manifest)) {
    if (!isRecord(chunk)) {
      continue;
    }
    if (typeof chunk.file === "string" && chunk.file.endsWith(".css")) {
      files.add(chunk.file);
    }
    for (const file of Array.isArray(chunk.css) ? chunk.css : []) {
      if (typeof file === "string" && file.endsWith(".css")) {
        files.add(file);
      }
    }
  }
  for (const absolute of emittedFiles(distDirectory)) {
    if (absolute.endsWith(".css")) {
      files.add(normalizedPath(relative(distDirectory, absolute)));
    }
  }
  return [...files].sort();
}

export function analyzeBuildBudget({ distDirectory, manifest }) {
  const resolvedDist = resolve(distDirectory);
  const javascriptChunks = collectManifestJavaScript(manifest);
  for (const absolute of emittedFiles(resolvedDist)) {
    if (!absolute.endsWith(".js")) {
      continue;
    }
    const file = normalizedPath(relative(resolvedDist, absolute));
    if (!javascriptChunks.has(file)) {
      javascriptChunks.set(file, { file, name: null });
    }
  }

  const counted = [];
  const excluded = [];
  for (const chunk of [...javascriptChunks.values()].sort((left, right) =>
    left.file.localeCompare(right.file),
  )) {
    const gzipBytes = gzipSync(
      readBuildFile(resolvedDist, chunk.file),
    ).byteLength;
    const record = { file: chunk.file, gzipBytes };
    if (isAuthorizedExclusion(chunk)) {
      excluded.push(record);
    } else {
      counted.push(record);
    }
  }

  const cssCounted = collectCssFiles(manifest, resolvedDist).map((file) => ({
    file,
    bytes: statSync(join(resolvedDist, file)).size,
  }));
  const artCounted = emittedFiles(resolvedDist)
    .filter((file) => /\.(?:png|jpe?g|webp|avif|gif|svg)$/i.test(file))
    .map((absolute) => ({
      file: normalizedPath(relative(resolvedDist, absolute)),
      bytes: statSync(absolute).size,
    }))
    .sort((left, right) => left.file.localeCompare(right.file));
  return {
    javascript: {
      counted,
      excluded,
      gzipBytes: counted.reduce((total, file) => total + file.gzipBytes, 0),
      excludedGzipBytes: excluded.reduce(
        (total, file) => total + file.gzipBytes,
        0,
      ),
    },
    css: {
      counted: cssCounted,
      bytes: cssCounted.reduce((total, file) => total + file.bytes, 0),
    },
    art: {
      counted: artCounted,
      bytes: artCounted.reduce((total, file) => total + file.bytes, 0),
    },
  };
}

function kibibytes(bytes) {
  return `${(bytes / 1024).toFixed(2)} KiB`;
}

function printFiles(label, files, byteKey) {
  console.log(label);
  if (files.length === 0) {
    console.log("  (none)");
    return;
  }
  for (const file of files) {
    console.log(`  ${file.file}: ${kibibytes(file[byteKey])}`);
  }
}

export function checkBuildBudgets({
  distDirectory = resolve("dist"),
  manifestPath = join(distDirectory, ".vite", "manifest.json"),
} = {}) {
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (error) {
    throw new Error(`Production Vite manifest is required at ${manifestPath}`, {
      cause: error,
    });
  }

  const report = analyzeBuildBudget({ distDirectory, manifest });
  printFiles(
    "Counted app-shell JavaScript:",
    report.javascript.counted,
    "gzipBytes",
  );
  printFiles(
    "Excluded authorized JavaScript:",
    report.javascript.excluded,
    "gzipBytes",
  );
  console.log(
    `App-shell JavaScript subtotal: ${kibibytes(report.javascript.gzipBytes)} / ${kibibytes(APP_SHELL_GZIP_BUDGET_BYTES)} gzip`,
  );
  console.log(
    `Authorized JavaScript exclusions subtotal: ${kibibytes(report.javascript.excludedGzipBytes)} gzip`,
  );
  printFiles("Counted CSS:", report.css.counted, "bytes");
  console.log(
    `CSS subtotal: ${kibibytes(report.css.bytes)} / ${kibibytes(CSS_BUDGET_BYTES)} uncompressed`,
  );
  printFiles("Counted artwork:", report.art.counted, "bytes");
  console.log(
    `Artwork subtotal: ${kibibytes(report.art.bytes)} / ${kibibytes(ART_BUDGET_BYTES)} uncompressed`,
  );

  const failures = [];
  if (report.javascript.gzipBytes > APP_SHELL_GZIP_BUDGET_BYTES) {
    failures.push(
      `app shell exceeds ${kibibytes(APP_SHELL_GZIP_BUDGET_BYTES)} gzip`,
    );
  }
  if (report.css.bytes > CSS_BUDGET_BYTES) {
    failures.push(`CSS exceeds ${kibibytes(CSS_BUDGET_BYTES)} uncompressed`);
  }
  if (report.art.bytes > ART_BUDGET_BYTES) {
    failures.push(
      `artwork exceeds ${kibibytes(ART_BUDGET_BYTES)} uncompressed`,
    );
  }
  if (failures.length > 0) {
    throw new Error(`Build budget failed: ${failures.join("; ")}`);
  }
  return report;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === resolve(currentFile)) {
  try {
    checkBuildBudgets({
      distDirectory: resolve(dirname(currentFile), "..", "dist"),
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
