import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { getLevel } from "../../src/curriculum/index.js";
import { AppDriver } from "./helpers/app-driver.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const CSP_NONCE = "python-quest-codemirror";
const EXPECTED_CSP_DIRECTIVES = {
  "default-src": ["'self'"],
  "script-src": ["'self'", "'wasm-unsafe-eval'"],
  "worker-src": ["'self'"],
  "connect-src": ["'self'"],
  "style-src": ["'self'", `'nonce-${CSP_NONCE}'`],
  "font-src": ["'self'"],
  "img-src": ["'self'", "data:"],
  "object-src": ["'none'"],
  "base-uri": ["'none'"],
  "frame-ancestors": ["'none'"],
  "form-action": ["'none'"],
};
const referenceLevelOne = await readFile(
  new URL("../fixtures/reference-solutions/level-01.py", import.meta.url),
  "utf8",
);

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

  await page.getByRole("button", { name: "Start level 1" }).click();
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 45_000,
  });
  const app = new AppDriver(page);
  await app.editor.click();
  await app.editor.press("ControlOrMeta+A");
  await app.editor.pressSequentially(referenceLevelOne);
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

  await page.goto("/");
  await page.getByRole("button", { name: "Start level 1" }).click();
  await expect(page.locator(".runtime-status")).toHaveText(
    "Python engine is unavailable. Retry Python.",
    { timeout: 45_000 },
  );

  const draft = 'print("kept while Python is unavailable")\n';
  const editor = page.locator(".cm-content");
  const app = new AppDriver(page);
  await expect(page.getByRole("heading", { name: /Level 1:/ })).toBeVisible();
  await expect(editor).toBeEditable();
  await app.setEditorCode(draft);
  await page.locator("[data-action='show-hint']").click();
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Reduced motion", { exact: true }).check();
  await page.getByRole("button", { name: "Close" }).click();
  await page.waitForTimeout(450);

  await expect(
    page.getByRole("button", { name: "Run", exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Retry Python" }),
  ).toBeVisible();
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
      draft: saved.drafts["1"].code,
      hints: saved.revealedHints,
      settings: saved.settings,
    };
  }, STORAGE_KEY);
  expect(blockedProgress).toEqual({
    completed: {},
    draft,
    hints: { 1: 1 },
    settings: { motion: "reduced", fontScale: "normal", theme: "dark" },
  });

  await page.reload();
  await expect(page.locator(".runtime-status")).toHaveText(
    "Python engine is unavailable. Retry Python.",
    { timeout: 45_000 },
  );
  await expect(editor).toContainText("kept while Python is unavailable");
  await expect(
    page.locator(".lesson-anatomy").getByText(getLevel(1).challenge.hints[0]),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");

  await page.unroute(blockedAsset);
  await page.getByRole("button", { name: "Retry Python" }).click();
  await expect(page.locator(".runtime-status")).toHaveText("Python ready", {
    timeout: 45_000,
  });
  await expect(editor).toContainText("kept while Python is unavailable");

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
