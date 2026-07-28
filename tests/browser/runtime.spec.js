import { expect, test } from "@playwright/test";

import { AppDriver } from "./helpers/app-driver.js";

const RUNTIME_ASSETS = new Set([
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
]);

test("loads self-hosted Pyodide after onboarding", async ({
  page,
  baseURL,
}) => {
  const requests = [];
  page.on("request", (request) => {
    requests.push(request.url());
  });
  const app = new AppDriver(page);

  await app.open();
  await expect(app.runtimeStatus).toHaveText(
    "Python engine starts when your quest begins.",
  );
  expect(
    requests.some((requestURL) =>
      requestURL.includes("/assets/pyodide/"),
    ),
  ).toBe(false);

  await app.completeOnboarding();
  await expect(app.runtimeStatus).toHaveText(
    "Loading Python on this device...",
  );
  await expect
    .poll(
      () =>
        requests.filter((requestURL) => {
          const { pathname } = new URL(requestURL);
          return RUNTIME_ASSETS.has(pathname.split("/").at(-1));
        }).length,
      { timeout: 10_000 },
    )
    .toBeGreaterThan(0);
  await expect(app.runtimeStatus).toHaveText("Python ready", {
    timeout: 45_000,
  });

  const appOrigin = new URL(baseURL).origin;
  const runtimeRequests = requests
    .map((requestURL) => new URL(requestURL))
    .filter(({ pathname }) =>
      RUNTIME_ASSETS.has(pathname.split("/").at(-1)),
    );
  expect(runtimeRequests.length).toBeGreaterThan(0);
  for (const runtimeRequest of runtimeRequests) {
    expect(runtimeRequest.origin).toBe(appOrigin);
    expect(runtimeRequest.pathname).toMatch(
      /^\/assets\/pyodide\/(?:pyodide\.asm\.(?:mjs|wasm)|python_stdlib\.zip|pyodide-lock\.json)$/,
    );
  }
  expect(
    requests
      .map((requestURL) => new URL(requestURL))
      .filter(({ origin }) => origin !== appOrigin),
  ).toEqual([]);
});
