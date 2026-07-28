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
    globalThis.__pythonQuestProgress = [];
    const client = createRunnerClient({
      indexURL: new URL(
        "/assets/pyodide/",
        globalThis.location.origin,
      ).href,
      onProgress: (message) => {
        globalThis.__pythonQuestProgress.push(structuredClone(message));
      },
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

const runtimeCase = ({
  id = "visible",
  visibility = "visible",
  inputs = [],
  seedFiles = {},
  setup = [],
  assertions = [],
} = {}) => ({
  id,
  visibility,
  inputs,
  seedFiles,
  setup,
  assertions,
});

async function runValidation(page, {
  code,
  cases,
  policy = {
    permittedThroughLevel: 50,
    allowedImports: ["math", "random", "statistics"],
    fileAccess: true,
  },
  source = { require: [], forbid: [] },
  levelId = 50,
} = {}) {
  return page.evaluate(
    async ({
      requestedCode,
      requestedCases,
      requestedPolicy,
      requestedSource,
      requestedLevelId,
    }) => {
      const { getLevel } = await import("/src/curriculum/index.js");
      const level = structuredClone(getLevel(requestedLevelId));
      const validation = {
        id: `task-22-${requestedLevelId}`,
        policy: requestedPolicy,
        source: requestedSource,
        cases: requestedCases,
      };
      globalThis.__pythonQuestProgress.length = 0;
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
      requestedCode: code,
      requestedCases: cases,
      requestedPolicy: policy,
      requestedSource: source,
      requestedLevelId: levelId,
    },
  );
}

async function readProgress(page) {
  return page.evaluate(() =>
    structuredClone(globalThis.__pythonQuestProgress),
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

test("streams normalize output, separate stderr, and enforce input limits", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const normalized = await runValidation(page, {
    code: 'print("alpha\\r\\nbeta\\r")\n',
    cases: [
      runtimeCase({
        assertions: [
          { type: "stdoutExact", value: "alpha\nbeta" },
          { type: "stderrExact", value: "" },
          { type: "inputsConsumed", count: 0 },
        ],
      }),
    ],
  });
  expect(normalized).toMatchObject({
    status: "passed",
    visible: {
      stdout: "alpha\nbeta",
      stderr: "",
      inputs: [],
      error: null,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
    },
  });

  const extraBlankLine = await runValidation(page, {
    code: 'print("ready\\n")\n',
    cases: [
      runtimeCase({
        assertions: [{ type: "stdoutExact", value: "ready" }],
      }),
    ],
  });
  expect(extraBlankLine).toMatchObject({
    status: "failed",
    visible: { stdout: "ready\n", error: null },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      hiddenPassed: false,
      failureCode: "visible_mismatch",
    },
  });

  const transcript = await runValidation(page, {
    code: "first = input()\nsecond = input()\nprint(first + second)\n",
    cases: [
      runtimeCase({
        inputs: ["north", "camp"],
        assertions: [
          { type: "stdoutExact", value: "northcamp" },
          { type: "inputsConsumed", count: 2 },
        ],
      }),
    ],
  });
  expect(transcript).toMatchObject({
    status: "passed",
    visible: {
      stdout: "northcamp",
      inputs: [
        { prompt: "", answer: "north" },
        { prompt: "", answer: "camp" },
      ],
    },
  });

  const exactConsumption = await runValidation(page, {
    code: "print(input())\n",
    cases: [
      runtimeCase({
        inputs: ["used", "unused"],
        assertions: [
          { type: "stdoutExact", value: "used" },
          { type: "inputsConsumed", count: 2 },
        ],
      }),
    ],
  });
  expect(exactConsumption.grading.failureCode).toBe("visible_mismatch");
  expect(exactConsumption.visible.inputs).toEqual([
    { prompt: "", answer: "used" },
  ]);

  const exhaustedInput = await runValidation(page, {
    code: "for number in range(9):\n    print(input())\n",
    cases: [
      runtimeCase({
        inputs: Array.from({ length: 9 }, (_, index) => String(index)),
        assertions: [],
      }),
    ],
  });
  expect(exhaustedInput).toMatchObject({
    status: "error",
    visible: {
      error: {
        type: "EOFError",
        message:
          "The program asked for more input than this mission provides.",
      },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "runtime_exception",
    },
  });
  expect(exhaustedInput.visible.inputs).toHaveLength(8);

  const separateError = await runValidation(page, {
    code: 'print("before")\nprint(1 / 0)\n',
    cases: [runtimeCase()],
  });
  expect(separateError).toMatchObject({
    status: "error",
    visible: {
      stdout: "before",
      error: {
        type: "ZeroDivisionError",
        message: "A number cannot be divided by zero.",
      },
    },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "runtime_exception",
    },
  });
  expect(separateError.visible.stderr).toContain("ZeroDivisionError");
  expect(separateError.visible.error.traceback).toContain("<level-50>");

  const truncated = await runValidation(page, {
    code: 'for number in range(2000):\n    print("0123456789")\n',
    cases: [runtimeCase()],
  });
  expect(truncated).toMatchObject({
    status: "error",
    visible: { truncated: true },
    grading: {
      sourcePassed: true,
      visiblePassed: false,
      failureCode: "output_limit",
    },
  });
  expect(new TextEncoder().encode(truncated.visible.stdout).byteLength)
    .toBeLessThanOrEqual(16 * 1024);

  const repeatedOutput = Array.from(
    { length: 1_200 },
    () => "0123456789",
  ).join("\n");
  const attemptLimited = await runValidation(page, {
    code: 'for number in range(1200):\n    print("0123456789")\n',
    cases: Array.from({ length: 5 }, (_, index) =>
      runtimeCase({
        id: index === 0 ? "visible" : `hidden-${index}`,
        visibility: index === 0 ? "visible" : "hidden",
        assertions: [
          { type: "stdoutExact", value: repeatedOutput },
        ],
      }),
    ),
  });
  expect(attemptLimited).toMatchObject({
    status: "failed",
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: false,
      failureCode: "hidden_mismatch",
    },
  });
});

test("filesystem quotas and isolation keep each case and attempt separate", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const seeded = await runValidation(page, {
    code:
      'with open("seed.txt") as source:\n' +
      "    content = source.read()\n" +
      'with open("copy.txt", "w") as destination:\n' +
      "    destination.write(content)\n" +
      "print(content.strip())\n",
    cases: [
      runtimeCase({
        seedFiles: { "seed.txt": "ready\n" },
        assertions: [
          { type: "stdoutExact", value: "ready" },
          { type: "fileExact", path: "copy.txt", value: "ready\n" },
          { type: "fileAbsent", path: "missing.txt" },
          { type: "fileCountAtMost", count: 2 },
        ],
      }),
    ],
  });
  expect(seeded.status).toBe("passed");

  const caseIsolation = await runValidation(page, {
    code:
      "mode = input()\n" +
      'if mode == "write":\n' +
      '    with open("case-only.txt", "w") as file:\n' +
      '        file.write("visible")\n',
    cases: [
      runtimeCase({
        inputs: ["write"],
        assertions: [
          {
            type: "fileExact",
            path: "case-only.txt",
            value: "visible",
          },
        ],
      }),
      runtimeCase({
        id: "hidden-fresh-files",
        visibility: "hidden",
        inputs: ["skip"],
        assertions: [
          { type: "fileAbsent", path: "case-only.txt" },
        ],
      }),
    ],
  });
  expect(caseIsolation.status).toBe("passed");

  const firstAttempt = await runValidation(page, {
    code:
      "secret = 7\n" +
      'with open("attempt-only.txt", "w") as file:\n' +
      '    file.write("temporary")\n',
    cases: [
      runtimeCase({
        assertions: [
          {
            type: "fileExact",
            path: "attempt-only.txt",
            value: "temporary",
          },
        ],
      }),
    ],
  });
  expect(firstAttempt.status).toBe("passed");

  const freshNamespace = await runValidation(page, {
    code: "print(secret)\n",
    cases: [runtimeCase()],
  });
  expect(freshNamespace.visible.error.type).toBe("NameError");

  const cleanAfterError = await runValidation(page, {
    code: 'print("clean")\n',
    cases: [
      runtimeCase({
        assertions: [
          { type: "stdoutExact", value: "clean" },
          { type: "fileAbsent", path: "attempt-only.txt" },
        ],
      }),
    ],
  });
  expect(cleanAfterError.status).toBe("passed");

  for (const code of [
    'with open("large.txt", "w") as file:\n    file.write("x" * 33000)\n',
    'for index in range(3):\n    with open(f"chunk-{index}.txt", "w") as file:\n        file.write("x" * 25000)\n',
    'for index in range(9):\n    with open(f"file-{index}.txt", "w") as file:\n        file.write("x")\n',
  ]) {
    const limited = await runValidation(page, {
      code,
      cases: [runtimeCase()],
    });
    expect(limited).toMatchObject({
      status: "error",
      visible: { error: { type: "ResourceLimitError" } },
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        failureCode: "runtime_exception",
      },
    });
  }

  const symlinkCapability = await runValidation(page, {
    code:
      'import os\nos.symlink("target.txt", "link.txt")\n',
    cases: [runtimeCase()],
  });
  expect(symlinkCapability.grading).toMatchObject({
    sourcePassed: false,
    failureCode: "unsafe_capability",
  });
});

test("setup DSL executes every operation and assertion with trusted references", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const code = [
    "import random",
    "",
    "def add(left, right):",
    "    return left + right",
    "",
    "def identity(value):",
    "    return value",
    "",
    "def greet(name):",
    '    print(f"Hi {name}")',
    "",
    "def helper_a():",
    "    return 1",
    "",
    "def helper_b():",
    "    return 2",
    "",
    "def orchestrate():",
    "    helper_a()",
    "    helper_b()",
    '    return "done"',
    "",
    "def roll(seed):",
    "    random.seed(seed)",
    "    return random.randint(1, 6)",
    "",
    "class Counter:",
    "    def __init__(self):",
    "        self.count = 0",
    "",
    "    def add(self, amount):",
    "        self.count += amount",
    "",
    "    def total(self):",
    "        return self.count",
    "",
    "module_value = 5",
    "roll_result = roll(4)",
    'with open("note.txt", "w") as file:',
    '    file.write("ready\\n")',
    'print("module")',
    "",
  ].join("\n");
  const result = await runValidation(page, {
    code,
    cases: [
      runtimeCase({
        setup: [
          {
            op: "bindValue",
            value: { items: [1, 2] },
            bind: "payload",
          },
          {
            op: "construct",
            className: "Counter",
            args: [],
            bind: "counter",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "add",
            args: [2],
            bind: "firstAdd",
          },
          {
            op: "callMethod",
            target: { ref: "counter" },
            method: "total",
            args: [],
            bind: "total",
          },
          {
            op: "callFunction",
            function: "add",
            args: [2, 3],
            bind: "sum",
          },
          {
            op: "callFunction",
            function: "greet",
            args: ["Ada"],
            captureStdoutAs: "greeting",
          },
          {
            op: "snapshot",
            target: { ref: "payload" },
            bind: "before",
          },
          {
            op: "callFunction",
            function: "identity",
            args: [{ ref: "payload" }],
            bind: "samePayload",
          },
          {
            op: "instrumentFunctions",
            names: ["helper_a", "helper_b"],
            bind: "trace",
          },
          {
            op: "callFunction",
            function: "orchestrate",
            args: [],
            bind: "orchestration",
          },
        ],
        assertions: [
          { type: "stdoutExact", value: "module" },
          { type: "stderrExact", value: "" },
          { type: "inputsConsumed", count: 0 },
          {
            type: "symbolExists",
            symbol: "add",
            symbolType: "function",
          },
          {
            type: "namespaceValue",
            path: "module_value",
            value: 5,
          },
          {
            type: "callReturn",
            function: "add",
            args: [4, 5],
            value: 9,
          },
          {
            type: "callReturn",
            function: "roll",
            args: [9],
            reference: "seededRandInt",
          },
          {
            type: "callStdout",
            function: "greet",
            args: ["Bo"],
            value: "Hi Bo",
          },
          {
            type: "classScenario",
            className: "Counter",
            args: [],
            steps: [
              {
                op: "call",
                method: "add",
                args: [4],
                bind: "scenarioAdd",
              },
              {
                op: "call",
                method: "total",
                args: [],
                bind: "scenarioTotal",
              },
              {
                op: "inspectAttribute",
                attribute: "count",
                bind: "scenarioCount",
              },
              {
                op: "inspectReturn",
                actual: { ref: "scenarioTotal" },
              },
            ],
            returns: [
              { actual: { ref: "scenarioTotal" }, value: 4 },
            ],
            attributes: [
              { actual: { ref: "scenarioCount" }, value: 4 },
            ],
          },
          {
            type: "fileExact",
            path: "note.txt",
            value: "ready\n",
          },
          { type: "fileAbsent", path: "absent.txt" },
          { type: "fileCountAtMost", count: 1 },
          {
            type: "bindingValue",
            actual: { ref: "sum" },
            value: 5,
          },
          {
            type: "bindingValue",
            actual: { ref: "greeting" },
            value: "Hi Ada",
          },
          {
            type: "sameIdentity",
            left: { ref: "samePayload" },
            right: { ref: "payload" },
          },
          {
            type: "notMutated",
            actual: { ref: "payload" },
            before: { ref: "before" },
          },
          {
            type: "callOrder",
            trace: { ref: "trace" },
            names: ["helper_a", "helper_b"],
          },
          {
            type: "referenceEqual",
            actualPath: "roll_result",
            reference: "seededRandInt",
            args: [4],
          },
        ],
      }),
    ],
  });
  expect(result).toMatchObject({
    status: "passed",
    visible: {
      stdout: "module",
      stderr: "",
      error: null,
      truncated: false,
    },
    grading: {
      sourcePassed: true,
      visiblePassed: true,
      hiddenPassed: true,
      failureCode: null,
      feedbackKey: null,
    },
  });
});

test("setup DSL rejects unknown operations, bindings, references, and snapshots", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const invalidCases = [
    runtimeCase({
      setup: [{ op: "unknown", bind: "value" }],
    }),
    runtimeCase({
      setup: [
        { op: "bindValue", value: 1, bind: "duplicate" },
        { op: "bindValue", value: 2, bind: "duplicate" },
      ],
    }),
    runtimeCase({
      setup: [
        {
          op: "callFunction",
          function: "identity",
          args: [{ ref: "missing" }],
          bind: "value",
        },
      ],
    }),
    runtimeCase({
      setup: [
        {
          op: "callFunction",
          function: "make_set",
          args: [],
          bind: "items",
        },
        {
          op: "snapshot",
          target: { ref: "items" },
          bind: "snapshot",
        },
      ],
    }),
    runtimeCase({
      assertions: [{ type: "unknown", value: 1 }],
    }),
  ];
  const code = [
    "def identity(value):",
    "    return value",
    "",
    "def make_set():",
    "    return {1, 2}",
    "",
    'print("ok")',
    "",
  ].join("\n");

  for (const testCase of invalidCases) {
    const result = await runValidation(page, {
      code,
      cases: [testCase],
    });
    expect(result).toMatchObject({
      status: "error",
      visible: { error: { type: "HarnessError" } },
      grading: {
        sourcePassed: true,
        visiblePassed: false,
        hiddenPassed: false,
        failureCode: "harness_error",
      },
    });
  }

  const tooManyCases = await runValidation(page, {
    code: 'print("ok")\n',
    cases: Array.from({ length: 7 }, (_, index) =>
      runtimeCase({
        id: index === 0 ? "visible" : `hidden-${index}`,
        visibility: index === 0 ? "visible" : "hidden",
      }),
    ),
  });
  expect(tooManyCases).toMatchObject({
    status: "error",
    visible: { error: { type: "HarnessError" } },
    grading: { failureCode: "harness_error" },
  });
});

test("isolation emits progress only before hidden checking", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);

  const passingCase = (id, visibility) =>
    runtimeCase({
      id,
      visibility,
      assertions: [{ type: "stdoutExact", value: "ok" }],
    });
  const withHidden = await runValidation(page, {
    code: 'print("ok")\n',
    cases: [
      passingCase("visible", "visible"),
      passingCase("hidden-one", "hidden"),
      passingCase("hidden-two", "hidden"),
    ],
  });
  expect(withHidden.status).toBe("passed");
  expect(await readProgress(page)).toEqual([
    {
      type: "progress",
      requestId: withHidden.requestId,
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 3,
    },
  ]);

  const visibleFailure = await runValidation(page, {
    code: 'print("wrong")\n',
    cases: [
      passingCase("visible", "visible"),
      passingCase("hidden-one", "hidden"),
    ],
  });
  expect(visibleFailure.status).toBe("failed");
  expect(await readProgress(page)).toEqual([]);

  const visibleOnly = await runValidation(page, {
    code: 'print("ok")\n',
    cases: [passingCase("visible", "visible")],
  });
  expect(visibleOnly.status).toBe("passed");
  expect(await readProgress(page)).toEqual([]);
});

test("setup DSL preserves Unit 6 and Unit 7 same-node dataflow contracts", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const reviewContracts = [
    unit06NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "decoy-number-use-hard-coded-return",
    ),
    unit06NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "decoy-parameters-hard-coded-return",
    ),
    unit06NearMisses.find(
      ({ expectedFailure }) => expectedFailure === "return-inside-loop",
    ),
    unit07NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "risky-operation-outside-try",
    ),
    unit07NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "decoy-negative-comparison",
    ),
    unit07NearMisses.find(
      ({ expectedFailure }) => expectedFailure === "ignored-read-result",
    ),
    unit07NearMisses.find(
      ({ expectedFailure }) =>
        expectedFailure === "disconnected-file-accumulator",
    ),
  ];

  for (const nearMiss of reviewContracts) {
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

test("isolation executes all 50 reference solutions against real cases", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open();
  await startPolicyRuntime(page);
  const failures = [];

  for (const [levelId, code] of referenceSolutions) {
    const result = await checkSource(page, levelId, code, {
      sourceRequirements: true,
    });
    if (result.status !== "passed") {
      failures.push({
        levelId,
        status: result.status,
        grading: result.grading,
        error: result.visible?.error,
        thrown: result.thrown,
      });
    }
  }
  expect(failures).toEqual([]);
});
