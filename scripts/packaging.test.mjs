import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, test } from "vitest";
import * as budgets from "./check-build-budgets.mjs";

const directories = [];
function buildFixture() {
  const distDirectory = mkdtempSync(join(tmpdir(), "trailcraft-packaging-"));
  directories.push(distDirectory);
  mkdirSync(join(distDirectory, "assets"));
  mkdirSync(join(distDirectory, "art"));
  mkdirSync(join(distDirectory, ".vite"));
  const manifest = {
    "index.html": { file: "assets/app.js", name: "index", isEntry: true },
  };
  writeFileSync(
    join(distDirectory, ".vite/manifest.json"),
    JSON.stringify(manifest),
  );
  writeFileSync(
    join(distDirectory, "assets/app.js"),
    'console.log("Trailcraft");',
  );
  return { distDirectory, manifest };
}
afterEach(() => {
  for (const directory of directories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});

test("budgets every emitted artwork file while keeping existing JavaScript and CSS limits", () => {
  const { distDirectory, manifest } = buildFixture();
  writeFileSync(join(distDirectory, "art/mountains.webp"), Buffer.alloc(400));
  writeFileSync(
    join(distDirectory, "assets/icon.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg"/>',
  );
  const report = budgets.analyzeBuildBudget({ distDirectory, manifest });
  expect(report.art?.counted.map(({ file }) => file)).toEqual([
    "art/mountains.webp",
    "assets/icon.svg",
  ]);
  expect(report.art.bytes).toBe(441);
  expect(budgets.ART_BUDGET_BYTES).toBe(512 * 1024);
  expect(budgets.APP_SHELL_GZIP_BUDGET_BYTES).toBe(220 * 1024);
  expect(budgets.CSS_BUDGET_BYTES).toBe(80 * 1024);
});

test("fails the build gate when total artwork exceeds 512 KiB", () => {
  const { distDirectory } = buildFixture();
  writeFileSync(
    join(distDirectory, "art/oversized.webp"),
    Buffer.alloc(512 * 1024 + 1),
  );
  expect(() => budgets.checkBuildBudgets({ distDirectory })).toThrow(
    /artwork exceeds/i,
  );
});

async function checkProduction(distDirectory) {
  const module = await import("./check-production-artifacts.mjs").catch(
    () => ({}),
  );
  expect(module.checkProductionArtifacts).toBeTypeOf("function");
  return module.checkProductionArtifacts({ distDirectory });
}

test("accepts ordinary authored curriculum examples and runtime assets", async () => {
  const { distDirectory } = buildFixture();
  writeFileSync(
    join(distDirectory, "assets/app.js"),
    'const lesson={example:{code:"print(1)"},practice:{starter:"# Try"}};',
  );
  expect((await checkProduction(distDirectory)).checkedFiles).toBeGreaterThan(
    0,
  );
});

test.each([
  "Trailcraft development QA",
  "trailcraft:qa:walkthrough:",
  "mistakeReason:",
])("rejects leaked development payload marker %s", async (marker) => {
  const { distDirectory } = buildFixture();
  writeFileSync(join(distDirectory, "assets/leaked.js"), marker);
  await expect(checkProduction(distDirectory)).rejects.toThrow(
    /development QA or fixture/i,
  );
});

test("rejects QA or answer fixtures emitted as separately named files", async () => {
  const { distDirectory } = buildFixture();
  mkdirSync(join(distDirectory, "tests/fixtures"), { recursive: true });
  writeFileSync(join(distDirectory, "tests/fixtures/answers.json"), "{}");
  await expect(checkProduction(distDirectory)).rejects.toThrow(
    /development QA or fixture/i,
  );
});

test("default verification does not invoke a browser automation runner", () => {
  const { scripts } = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  );
  const commands = [];
  const visit = (name) => {
    const command = scripts[name];
    expect(command).toBeTypeOf("string");
    commands.push(command);
    for (const [, child] of command.matchAll(/npm run ([\w:-]+)/g))
      visit(child);
  };
  visit("verify");
  expect(commands.join("\n")).not.toMatch(
    /playwright|test:browser|test:offline/,
  );
  expect(scripts["test:curriculum"]).toContain("runtime-v3-fixtures.test.js");
  expect(scripts["verify:static"]).toContain("check:production");
});
