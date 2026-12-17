import { spawnSync } from "node:child_process";
import { describe, expect, test } from "vitest";
import { loadPythonHarness } from "../helpers/python-harness.js";
import { assertMainToWorkerMessage } from "../../src/runtime/protocol.js";
import { describeInputRequests } from "../../src/editor/input-requests.js";

const features = [
  "C_PRINT",
  "C_STRING_LITERAL",
  "C_INTEGER_LITERAL",
  "C_NAME",
  "C_ASSIGNMENT",
  "C_INPUT",
  "C_INT_CONVERSION",
  "C_ADD_SUB",
  "C_MULT_DIV_GROUP",
  "C_DECIMAL_LITERAL",
  "C_FLOAT_CONVERSION",
  "C_MODULO",
  "C_FLOOR_DIVISION",
  "C_POWER",
  "C_PRINT_OPTIONS",
  "C_F_STRING",
  "C_NUMBER_FORMAT",
  "C_ROUND",
  "C_NEWLINE_ESCAPE",
];

function payload(
  code,
  { inputs = [], assertions = [], sourceFeatures = features } = {},
) {
  return {
    requestId: "numeric-test",
    code,
    level: { id: 1 },
    validation: {
      policy: {
        permittedThroughLevel: 100,
        allowedImports: [],
        fileAccess: false,
        sourceFeatures,
      },
      source: { require: [], forbid: [] },
    },
    case: {
      id: "visible",
      visibility: "visible",
      inputs,
      seedFiles: {},
      setup: [],
      assertions,
    },
  };
}

function check(cases) {
  const script = `${loadPythonHarness}\nimport sys\nitems = _pq_json.load(sys.stdin)\nresults = []\nfor item in items:\n    policy = _pq_analyze_source(item)\n    results.append({"policy": policy, "result": _pq_run_case(item) if policy["ok"] else None})\nprint(_pq_json.dumps(results))\n`;
  const result = spawnSync("python3", ["-c", script], {
    input: JSON.stringify(cases),
    encoding: "utf8",
    maxBuffer: 1024 * 1024,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  return JSON.parse(result.stdout);
}

describe("lab numeric runtime", () => {
  test("a missing declared interface fails an assertion without reporting a broken harness", () => {
    const results = check([
      payload('print("walking")', {
        assertions: [
          { type: "symbolExists", symbol: "Trail", symbolType: "class" },
        ],
      }),
      payload("Trail = 3", {
        assertions: [
          { type: "symbolExists", symbol: "Trail", symbolType: "class" },
        ],
      }),
      payload('print("walking")', {
        assertions: [
          { type: "symbolExists", symbol: "__dict__", symbolType: "class" },
        ],
      }),
    ]);
    expect(results[0].result).toMatchObject({ outcome: "assertion_failed" });
    expect(results[1].result).toMatchObject({ outcome: "assertion_failed" });
    expect(results[2].result).toMatchObject({ outcome: "harness_error" });
  });
  test("reads public attributes on a learner-defined class while denying private and unknown receivers", () => {
    const sourceFeatures = [...features, "C_CLASS_DEF"];
    const code =
      'class Trail:\n    category = "walking"\nprint(Trail.category)';
    const cases = check([
      payload(code, {
        sourceFeatures,
        assertions: [{ type: "stdoutExact", value: "walking" }],
      }),
      payload(code, { sourceFeatures: features }),
      payload('class Trail:\n    category = "walking"\nprint(Trail.__dict__)', {
        sourceFeatures,
      }),
      payload(
        'class Trail:\n    category = "walking"\nTrail = input()\nprint(Trail.category)',
        { sourceFeatures },
      ),
      payload("print(str.upper)", { sourceFeatures }),
    ]);
    expect(cases[0].policy).toMatchObject({ ok: true });
    expect(cases[0].result).toMatchObject({ outcome: "passed" });
    expect(cases[1].policy).toMatchObject({
      ok: false,
      failureCode: "future_concept",
    });
    for (const entry of cases.slice(2))
      expect(entry.policy).toMatchObject({
        ok: false,
        failureCode: "unsafe_capability",
      });
  });

  test("executes decimal input and the three numeric operators", () => {
    const [entry] = check([
      payload(
        "amount = float(input())\nprint(amount + 0.5, 7 % 3, 7 // 3, 2 ** 3)",
        {
          inputs: ["2.25"],
          assertions: [{ type: "stdoutExact", value: "2.75 1 2 8" }],
        },
      ),
    ]);
    expect(entry.policy).toMatchObject({ ok: true });
    expect(entry.result).toMatchObject({ outcome: "passed" });
  });

  test("supports bounded fixed/scientific formatting, round, and print separators", () => {
    const [entry] = check([
      payload(
        'print(f"{1.256:.2f}", format(0.00000457, ".2e"), sep=" | ")\nprint(round(1.256, 2), end="!")',
        {
          assertions: [
            { type: "stdoutExact", value: "1.26 | 4.57e-06\n1.26!" },
          ],
        },
      ),
    ]);
    expect(entry.policy).toMatchObject({ ok: true });
    expect(entry.result).toMatchObject({ outcome: "passed" });
  });

  test.each([
    ["C_DECIMAL_LITERAL", "print(1.5)"],
    ["C_FLOAT_CONVERSION", 'print(float("1"))'],
    ["C_MODULO", "print(7 % 2)"],
    ["C_FLOOR_DIVISION", "print(7 // 2)"],
    ["C_POWER", "print(2 ** 3)"],
    ["C_NUMBER_FORMAT", 'print(f"{12:.2f}")'],
    ["C_PRINT_OPTIONS", 'print(1, end="!")'],
    ["C_ROUND", "print(round(1))"],
  ])("gates %s separately from the legacy level ceiling", (feature, code) => {
    const [entry] = check([
      payload(code, {
        sourceFeatures: features.filter((id) => id !== feature),
      }),
    ]);
    expect(entry.policy).toMatchObject({
      ok: false,
      failureCode: "future_concept",
    });
  });

  test("keeps advanced and denied capabilities closed during numeric lessons", () => {
    const snippets = [
      "import os",
      "print(eval('1'))",
      "print((1).__class__)",
      "values = [1]",
      "if 1 == 1:\n    print(1)",
      "for n in range(2):\n    print(n)",
      "def f():\n    return 1",
      'print(f"{1:100000000f}")',
      "print(format(1, input()))",
      "print(1, file=input())",
    ];
    expect(
      check(snippets.map((code) => payload(code))).every(
        ({ policy }) => !policy.ok,
      ),
    ).toBe(true);
  });

  test("unlocks Boolean literals and not only when each is taught", () => {
    const [denied, allowed] = check([
      payload("print(not True)"),
      payload("print(not True)", {
        sourceFeatures: [...features, "C_BOOLEAN_LITERAL", "C_BOOLEAN_NOT"],
      }),
    ]);
    expect(denied.policy.ok).toBe(false);
    expect(allowed.policy.ok).toBe(true);
    expect(allowed.result.visible.stdout).toBe("False");
  });

  test("compares numeric stdout within explicit tolerance while preserving labels and lines", () => {
    const assertion = {
      type: "stdoutNumeric",
      value: "Total: 0.3\nRate: 0.00000457",
      absoluteTolerance: 1e-9,
      relativeTolerance: 1e-9,
    };
    const snippets = [
      'print("Total:", 0.1 + 0.2)\nprint("Rate: 4.57e-6")',
      'print("Total: 0.31\\nRate: 4.57e-6")',
      'print("Wrong: 0.3\\nRate: 4.57e-6")',
      'print("Total: 0.3 Rate: 4.57e-6")',
      'print("Total: nan\\nRate: 4.57e-6")',
    ];
    expect(
      check(
        snippets.map((code) => payload(code, { assertions: [assertion] })),
      ).map(({ result }) => result?.outcome),
    ).toEqual([
      "passed",
      "assertion_failed",
      "assertion_failed",
      "assertion_failed",
      "assertion_failed",
    ]);
  });

  test("does not change exact-output grading", () => {
    const [entry] = check([
      payload("print(0.1 + 0.2)", {
        assertions: [{ type: "stdoutExact", value: "0.3" }],
      }),
    ]);
    expect(entry.result.outcome).toBe("assertion_failed");
  });

  test("accepts sixteen input values and rejects a seventeenth call", () => {
    const code = Array.from(
      { length: 16 },
      (_, i) => `answer_${i} = input()`,
    ).join("\n");
    const [sixteen, seventeen] = check([
      payload(code, {
        inputs: Array(16).fill("1"),
        assertions: [{ type: "inputsConsumed", count: 16 }],
      }),
      payload(`${code}\ninput()`, { inputs: Array(17).fill("1") }),
    ]);
    expect(sixteen.result.outcome).toBe("passed");
    expect(seventeen.result).toMatchObject({
      outcome: "runtime_error",
      visible: { error: { type: "EOFError" } },
    });
  });

  test("protocol and input metadata share the sixteen-value boundary", () => {
    const { case: ignoredCase, ...run } = payload("input()");
    expect(ignoredCase.id).toBe("visible");
    const message = { type: "run", ...run, previewInputs: Array(16).fill("1") };
    expect(assertMainToWorkerMessage(message)).toBe(message);
    expect(() =>
      assertMainToWorkerMessage({
        ...message,
        previewInputs: Array(17).fill("1"),
      }),
    ).toThrow("sixteen");
    expect(describeInputRequests("input()", 16)).toHaveLength(16);
    expect(() => describeInputRequests("input()", 17)).toThrow("16");
  });

  test("permits taught append mode and counts existing bytes against the file quota", () => {
    const fileFeatures = [
      ...features,
      "C_WITH_OPEN",
      "C_FILE_WRITE",
      "C_FILE_APPEND",
      "C_FILE_READ",
    ];
    const makeFileCase = (seed) => {
      const item = payload(
        'with open("notes.txt", "a") as handle:\n    handle.write("new")',
        {
          sourceFeatures: fileFeatures,
          assertions: [
            { type: "fileExact", path: "notes.txt", value: `${seed}new` },
          ],
        },
      );
      item.validation.policy.fileAccess = true;
      item.case.seedFiles = { "notes.txt": seed };
      return item;
    };
    const [appended, exceeded] = check([
      makeFileCase("old"),
      makeFileCase("x".repeat(32768)),
    ]);
    expect(appended.policy.ok).toBe(true);
    expect(appended.result.outcome).toBe("passed");
    expect(exceeded.result).toMatchObject({
      outcome: "runtime_error",
      visible: { error: { type: "ResourceLimitError" } },
    });
  });
});
