import { expect, test } from "@playwright/test";

import { fixtures } from "../fixtures/v3/index.js";

import { getLevel } from "../../src/curriculum/index.js";
import { AppDriver } from "./helpers/app-driver.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const CSP_NONCE = "python-quest-codemirror";
const EXPECTED_CSP_DIRECTIVES = {
  "default-src": ["'self'"],
  "script-src": ["'self'", "'wasm-unsafe-eval'"],
  "worker-src": ["'self'"],
  // The chat may only reach a model server on the learner's own computer.
  "connect-src": ["'self'", "http://127.0.0.1:*", "http://localhost:*"],
  "style-src": ["'self'", `'nonce-${CSP_NONCE}'`],
  "font-src": ["'self'"],
  "img-src": ["'self'", "data:"],
  "object-src": ["'none'"],
  "base-uri": ["'none'"],
  "frame-ancestors": ["'none'"],
  "form-action": ["'none'"],
};
const referenceLevelOne = fixtures.find(
  ({ levelId }) => levelId === 1,
).reference;

function parseCsp(value) {
  return Object.fromEntries(
    value
      .split(";")
      .map((directive) => directive.trim())
      .filter(Boolean)
      .map((directive) => {
        const [name, ...sources] = directive.split(/\s+/);
        return [name, sources];
      }),
  );
}

async function verifySameOriginRuntime({
  context,
  page,
  baseURL,
  expectProductionBuild,
}) {
  const origin = new URL(baseURL).origin;
  const observedRequests = [];
  const blockedRequests = [];
  const consoleErrors = [];

  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  await context.addInitScript(() => {
    globalThis.__pythonQuestCspViolations = [];
    globalThis.addEventListener("securitypolicyviolation", (event) => {
      globalThis.__pythonQuestCspViolations.push({
        directive: event.effectiveDirective,
        blockedURI: event.blockedURI,
      });
    });
  });
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("request", (request) => {
    observedRequests.push({
      url: request.url(),
      resourceType: request.resourceType(),
    });
  });
  await context.route("**/*", async (route) => {
    const requestURL = new URL(route.request().url());
    if (
      ["http:", "https:"].includes(requestURL.protocol) &&
      requestURL.origin !== origin
    ) {
      blockedRequests.push(requestURL.href);
      await route.abort("blockedbyclient");
      return;
    }
    await route.continue();
  });

  const response = await page.goto("/");
  expect(response).not.toBeNull();
  const headers = await response.headers();
  expect(parseCsp(headers["content-security-policy"])).toEqual(
    EXPECTED_CSP_DIRECTIVES,
  );
  expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
  expect(headers["cross-origin-embedder-policy"]).toBe("require-corp");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("no-referrer");

  const app = new AppDriver(page);
  await app.startCourse();
  await app.waitForPython();
  await app.goToStage("task");
  await app.setEditorCode(referenceLevelOne);
  expect(await app.runCode()).toMatchObject({ status: "passed" });

  expect(blockedRequests).toEqual([]);
  expect(
    observedRequests
      .filter(({ url }) => ["http:", "https:"].includes(new URL(url).protocol))
      .every(({ url }) => new URL(url).origin === origin),
  ).toBe(true);
  expect(
    observedRequests.some(({ url }) =>
      url.includes("/assets/pyodide/pyodide.asm.wasm"),
    ),
  ).toBe(true);
  const generatedStyles = await page.evaluate(() =>
    [...document.querySelectorAll("style")].map((style) => ({
      nonce: style.nonce,
      rules: style.sheet?.cssRules.length ?? 0,
    })),
  );
  expect(generatedStyles.length).toBeGreaterThan(0);
  expect(
    generatedStyles.every(
      ({ nonce, rules }) => nonce === CSP_NONCE && rules > 0,
    ),
  ).toBe(true);
  expect(
    await page.evaluate(() => globalThis.__pythonQuestCspViolations),
  ).toEqual([]);
  expect(consoleErrors).toEqual([]);

  if (expectProductionBuild) {
    expect(
      observedRequests.some(({ url }) =>
        new URL(url).pathname.startsWith("/src/"),
      ),
    ).toBe(false);
    expect(
      observedRequests.some(
        ({ url, resourceType }) =>
          resourceType === "script" &&
          /^\/assets\/index-[A-Za-z0-9_-]+\.js$/.test(new URL(url).pathname),
      ),
    ).toBe(true);
  }
}

test("blocked runtime stays readable and editable, persists work, and retries cleanly", async ({
  page,
}) => {
  test.setTimeout(150_000);
  const blockedAsset = "**/assets/pyodide/pyodide.asm.wasm";
  await page.route(blockedAsset, (route) => route.abort("failed"));

  const app = new AppDriver(page);
  await app.open();
  await app.startCourse();
  await expect(app.runtimeStatus).toHaveText("Python did not start", {
    timeout: 45_000,
  });
  const draft = 'print("kept while Python is unavailable")\n';
  const hint = page.locator(".hint-card");
  await app.goToStage("task");
  await expect(app.missionTitle).toHaveText(getLevel(1).title);
  await expect(app.editor).toBeEditable();
  await app.setEditorCode(draft);
  await app.showHint();
  await expect(hint).toBeVisible();

  await app.openPage("Settings");
  await page.getByLabel("Less motion", { exact: true }).check();
  await app.openPage("Learn");
  await page.waitForTimeout(450);

  const retry = page.getByRole("button", { name: "Retry Python" });
  await expect(retry).toBeVisible();
  const diagnostic = page.locator(".runtime-diagnostic");
  await expect(diagnostic).toBeVisible();
  await diagnostic.getByText("Technical diagnostic").click();
  await expect(diagnostic.locator(".runtime-diagnostic-text")).toContainText(
    "Browser:",
  );
  await expect(diagnostic.locator(".runtime-diagnostic-text")).toContainText(
    "WebAssembly:",
  );
  await expect(diagnostic.locator(".runtime-diagnostic-text")).toContainText(
    "Worker:",
  );
  await expect(diagnostic.locator(".runtime-diagnostic-text")).toContainText(
    "Asset error:",
  );
  const blockedProgress = await page.evaluate((key) => {
    const saved = JSON.parse(localStorage.getItem(key));
    return {
      completed: saved.completed,
      draft: saved.drafts["variables-input/profit"].code,
      hints: saved.revealedHints,
      settings: saved.settings,
    };
  }, STORAGE_KEY);
  expect(blockedProgress).toEqual({
    completed: {},
    draft,
    hints: { "variables-input/profit": 1 },
    settings: { motion: "reduced", fontScale: "normal", theme: "dark" },
  });

  await page.reload();
  await expect(app.runtimeStatus).toHaveText("Python did not start", {
    timeout: 45_000,
  });
  await expect(app.editor).toContainText("kept while Python is unavailable");
  await expect(hint).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");

  await page.unroute(blockedAsset);
  await retry.click();
  await app.waitForPython();
  await expect(app.editor).toContainText("kept while Python is unavailable");

  await app.setEditorCode(referenceLevelOne);
  expect(await app.runCode()).toMatchObject({ status: "passed" });
});

test("same-origin headers and assets support a complete Python run", async ({
  context,
  page,
  baseURL,
}) => {
  test.setTimeout(90_000);
  await verifySameOriginRuntime({
    context,
    page,
    baseURL,
    expectProductionBuild: false,
  });
});

test("offline preview remains same-origin and completes a Python run", async ({
  context,
  page,
  baseURL,
}) => {
  test.skip(
    process.env.PYQUEST_SERVER !== "preview",
    "Runs only against the built Vite preview through npm run test:offline",
  );
  test.setTimeout(90_000);
  await verifySameOriginRuntime({
    context,
    page,
    baseURL,
    expectProductionBuild: true,
  });
});
