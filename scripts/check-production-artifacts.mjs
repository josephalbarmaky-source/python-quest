import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DEVELOPMENT_PATH =
  /(?:^|\/)(?:qa|fixtures|reference-solutions)(?:\/|[.-])|tests\/fixtures|src\/qa/i;
const DEVELOPMENT_PAYLOAD =
  /Trailcraft development QA|Run curriculum audit|trailcraft:qa:walkthrough:|qa-walkthrough|mistakeReason|tests\/fixtures\/v3|reference-solutions/;

function filesBelow(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory()
      ? filesBelow(file)
      : entry.isFile()
        ? [file]
        : [];
  });
}

export function checkProductionArtifacts({
  distDirectory = resolve("dist"),
} = {}) {
  const root = resolve(distDirectory);
  const manifestPath = join(root, ".vite", "manifest.json");
  if (!statSync(manifestPath).isFile())
    throw new Error("A production build manifest is required.");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const failures = Object.keys(manifest)
    .filter((key) => DEVELOPMENT_PATH.test(key))
    .map((key) => `manifest module ${key}`);
  const files = filesBelow(root);
  let checkedFiles = 0;
  for (const absolute of files) {
    const name = relative(root, absolute).split(sep).join("/");
    if (DEVELOPMENT_PATH.test(name)) failures.push(`emitted file ${name}`);
    if (!/\.(?:[cm]?js|html|json|map)$/i.test(name)) continue;
    checkedFiles += 1;
    const match = readFileSync(absolute, "utf8").match(DEVELOPMENT_PAYLOAD);
    if (match) failures.push(`${name}: ${match[0]}`);
  }
  if (failures.length)
    throw new Error(
      `Production contains development QA or fixture artifacts:\n${failures.join("\n")}`,
    );
  return { checkedFiles, emittedFiles: files.length };
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  try {
    const report = checkProductionArtifacts({
      distDirectory: resolve(dirname(currentFile), "..", "dist"),
    });
    console.log(
      `Production artifact check passed: ${report.checkedFiles} text files scanned; no development QA routes or fixture payload markers.`,
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
