// Builds the course as a page for claude.ai, into dist-claude/.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";
import { build } from "vite";
import { checkProductionArtifacts } from "./check-production-artifacts.mjs";

const ABOUT =
  "Trailcraft, a free Python course for complete beginners with 160 short missions. Read a small task, write Python in a code editor, run it in the page and see your output beside the expected output. It has a trail map, notes, streaks, badges and a tutor chat, and looks like VS Code. Also known as Python Quest, a learn-to-code game.";

// Reads a zip of text files as { path: text }.
export function readZip(bytes) {
  const end = bytes.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  if (end < 0) throw new Error("This is not a zip file.");
  const files = {};
  let at = bytes.readUInt32LE(end + 16);
  for (let left = bytes.readUInt16LE(end + 10); left > 0; left -= 1) {
    const method = bytes.readUInt16LE(at + 10);
    const size = bytes.readUInt32LE(at + 20);
    const nameLength = bytes.readUInt16LE(at + 28);
    const local = bytes.readUInt32LE(at + 42);
    const path = bytes.toString("utf8", at + 46, at + 46 + nameLength);
    at +=
      46 +
      nameLength +
      bytes.readUInt16LE(at + 30) +
      bytes.readUInt16LE(at + 32);
    if (path.endsWith("/")) continue;
    const start =
      local +
      30 +
      bytes.readUInt16LE(local + 26) +
      bytes.readUInt16LE(local + 28);
    const packed = bytes.subarray(start, start + size);
    const data = method === 0 ? packed : inflateRawSync(packed);
    const text = data.toString("utf8");
    if (!Buffer.from(text, "utf8").equals(data))
      throw new Error(`${path} is not a text file.`);
    files[path] = text;
  }
  return files;
}

export async function buildClaude(outDir) {
  await build({
    mode: "claude",
    base: "./",
    logLevel: "warn",
    build: { outDir, emptyOutDir: true, chunkSizeWarningLimit: 1000 },
  });
  checkProductionArtifacts({ distDirectory: outDir });

  const pyodide = join(outDir, "assets", "pyodide");
  const zip = join(pyodide, "python_stdlib.zip");
  mkdirSync(pyodide, { recursive: true });
  writeFileSync(
    join(pyodide, "python_stdlib.json"),
    JSON.stringify(readZip(readFileSync(zip))),
  );
  // These only work on a site of our own.
  for (const name of [
    ".vite",
    "sw.js",
    "manifest.webmanifest",
    "icon-192.png",
    "icon-512.png",
  ])
    rmSync(join(outDir, name), { recursive: true, force: true });
  rmSync(zip);

  const page = join(outDir, "index.html");
  const html = readFileSync(page, "utf8")
    .replace(/^\s*<link rel="manifest".*\n/m, "")
    .replace(
      "</title>",
      `</title>\n    <meta name="claude:search" content="${ABOUT}" />`,
    )
    .replace(
      '<div id="app"></div>',
      '<div id="app"><p class="opening">Opening your course…</p></div>',
    );
  writeFileSync(page, html);
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  const outDir = resolve(dirname(currentFile), "..", "dist-claude");
  await buildClaude(outDir);
  console.log(`Built the claude.ai edition in ${outDir}`);
}
