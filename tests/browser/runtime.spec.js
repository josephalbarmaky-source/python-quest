import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

import { AppDriver } from "./helpers/app-driver.js";
import { nearMisses as unit06NearMisses } from "../fixtures/near-misses/unit-06.js";
import { nearMisses as unit07NearMisses } from "../fixtures/near-misses/unit-07.js";
import { nearMisses as unit08NearMisses } from "../fixtures/near-misses/unit-08.js";
import { nearMisses as unit09NearMisses } from "../fixtures/near-misses/unit-09.js";

const RUNTIME_ASSETS = new Set([
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
]);

const referenceSolutions = new Map(
  await Promise.all(
    Array.from({ length: 50 }, async (_, index) => {
      const levelId = index + 1;
      const code = await readFile(
        new URL(
          `../fixtures/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      );
      return [levelId, code];
    }),
  ),
);

async function startPolicyRuntime(page) {
  await page.evaluate(async () => {
    const { createRunnerClient } = await import(
      "/src/runtime/runner-client.js"
    );
    const client = createRunnerClient({
      indexURL: new URL(
        "/assets/pyodide/",
        globalThis.location.origin,
      ).href,
    });
    await client.start();
    globalThis.__pythonQuestPolicyClient = client;
  });
}

async function checkSource(
  page,
  levelId,
  code,
  { sourceRequirements = false } = {},
) {
  return page.evaluate(
    async ({ requestedLevelId, requestedCode, useSourceRequirements }) => {
      const { getLevel, validations } = await import(
        "/src/curriculum/index.js"
      );
      const level = structuredClone(getLevel(requestedLevelId));
      const validation = structuredClone(
        validations.find(
          ({ id }) => id === level.challenge.validationId,
        ),
      );
      if (!useSourceRequirements) {
        validation.source = { require: [], forbid: [] };
      }
      try {
        return await globalThis.__pythonQuestPolicyClient.run({
          level,
          validation,
          code: requestedCode,
        });
      } catch (error) {
        return {
          thrown: {
            name: error.name,
            code: error.code ?? null,
            message: error.message,
          },
        };
      }
    },
    {
      requestedLevelId: levelId,
      requestedCode: code,
      useSourceRequirements: sourceRequirements,
    },
  );
}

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

test("source policy enforces exact cumulative concept boundaries", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const boundaries = [
    {
      label: "dict.items",
      before: 22,
      after: 23,
      code: 'hero = {"name": "Mira"}\nprint(hero.items())\n',
    },
    {
      label: "multi-argument range",
      before: 12,
      after: 13,
      code: "for number in range(1, 4):\n    print(number)\n",
    },
    {
      label: "pass",
      before: 25,
      after: 26,
      code: "pass\n",
    },
    {
      label: "math import",
      before: 35,
      after: 36,
      code: "import math\nprint(math.sqrt(81))\n",
    },
    {
      label: "random import",
      before: 37,
      after: 38,
      code: "import random\nprint(random.randint(1, 6))\n",
    },
    {
      label: "statistics import",
      before: 38,
      after: 39,
      code: "from statistics import mean\nprint(mean([1, 2]))\n",
    },
    {
      label: "class",
      before: 40,
      after: 41,
      code: "class Beacon:\n    pass\n\nbeacon = Beacon()\n",
    },
  ];

  for (const boundary of boundaries) {
    const rejected = await checkSource(
      page,
      boundary.before,
      boundary.code,
    );
    const accepted = await checkSource(
      page,
      boundary.after,
      boundary.code,
    );
    expect(
      rejected.grading,
      `${boundary.label} must be rejected before its unlock`,
    ).toMatchObject({
      sourcePassed: false,
      failureCode: "future_concept",
      feedbackKey: "future_concept",
    });
    expect(
      rejected.visible.error.traceback,
      `${boundary.label} must include a source location`,
    ).toMatch(/^Line \d+, column \d+$/);
    expect(
      accepted.grading.sourcePassed,
      `${boundary.label} must be accepted at its unlock`,
    ).toBe(true);
  }
});

test("source policy accepts all references and enforces canonical source matchers", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const referenceFailures = [];

  for (const [levelId, code] of referenceSolutions) {
    const result = await checkSource(page, levelId, code, {
      sourceRequirements: true,
    });
    if (!result.grading?.sourcePassed) {
      referenceFailures.push({
        levelId,
        failureCode: result.grading?.failureCode,
        error: result.visible?.error,
        thrown: result.thrown,
      });
    }
  }
  expect(referenceFailures).toEqual([]);

  const structuralNearMisses = [
    unit06NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "define-without-call",
    ),
    unit06NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "hard-coded-parameter-output",
    ),
    unit07NearMisses.find(
      ({ expectedFailure }) => expectedFailure === "bare-except",
    ),
    unit08NearMisses.find(
      ({ expectedFailure }) => expectedFailure === "missing-average-alias",
    ),
    unit09NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "assigning-class-not-instance",
    ),
  ];
  for (const nearMiss of structuralNearMisses) {
    const result = await checkSource(
      page,
      nearMiss.levelId,
      nearMiss.code,
      { sourceRequirements: true },
    );
    expect(
      result.grading.sourcePassed,
      `level ${nearMiss.levelId} ${nearMiss.expectedFailure}`,
    ).toBe(false);
    expect(
      result.grading.failureCode,
      `level ${nearMiss.levelId} ${nearMiss.expectedFailure}`,
    ).toMatch(
      /^(?:missing_requirement|forbidden_requirement)$/,
    );
  }
});

test("denies global capabilities without scanning comments or strings", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const denied = [
    "import js\n",
    "import pyodide\n",
    "import micropip\n",
    "import os\n",
    'eval("1 + 1")\n',
    'exec("print(1)")\n',
    'compile("1", "<text>", "exec")\n',
    "globals()\n",
    "locals()\n",
    "vars()\n",
    'getattr(object(), "name")\n',
    'setattr(object(), "name", 1)\n',
    'delattr(object(), "name")\n',
    "breakpoint()\n",
    "help()\n",
    'print(__import__("math"))\n',
    "print((1).__class__)\n",
  ];
  for (const code of denied) {
    const result = await checkSource(page, 50, code);
    expect(result.grading).toMatchObject({
      sourcePassed: false,
      failureCode: "unsafe_capability",
      feedbackKey: "unsafe_capability",
    });
  }

  for (const code of [
    'with open("/tmp/escape.txt", "w") as file:\n    file.write("x")\n',
    'with open("../escape.txt", "w") as file:\n    file.write("x")\n',
    'with open("folder\\\\escape.txt", "w") as file:\n    file.write("x")\n',
  ]) {
    const result = await checkSource(page, 49, code);
    expect(result.grading.failureCode).toBe("unsafe_capability");
  }

  const prose = await checkSource(
    page,
    1,
    '# eval, exec, import js\nprint("eval import js is text")\n',
  );
  expect(prose.grading.sourcePassed).toBe(true);

  const oversized = await checkSource(
    page,
    50,
    `#${"x".repeat(20 * 1024)}\n`,
  );
  expect(oversized.thrown).toMatchObject({
    name: "RuntimeProtocolError",
    code: "INVALID_PROTOCOL",
  });
  expect(oversized.thrown.message).toContain("20 KiB");
});
