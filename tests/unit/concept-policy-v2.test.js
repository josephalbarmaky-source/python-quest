import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import {
  levels as legacyLevels,
  validations as legacyValidations,
} from "../../tests/fixtures/legacy/curriculum/v2/index.js";
import { profileFor as legacyProfileFor } from "../../tests/fixtures/legacy/curriculum/concepts.js";
import {
  conceptMilestones,
  concepts,
  introducedConceptsForLevel,
  knownConceptIds,
  permittedThroughLevelFor,
  profileFor,
  resetConceptProfilesForTests,
} from "../../tests/fixtures/legacy/curriculum/v2/concepts.js";
import { normalizeLevelV2 } from "../../tests/fixtures/legacy/curriculum/v2/schema.js";
import PYTHON_HARNESS_SOURCE from "../../src/runtime/harness.py?raw";
import { loadPythonHarness } from "../helpers/python-harness.js";

const getLevel = (id) => legacyLevels.find((level) => level.id === id);
const getValidation = (id) =>
  legacyValidations.find((validation) => validation.id === id);

const EXPECTED_UNLOCKS = [
  [1, ["C_PRINT", "C_STRING_LITERAL"]],
  [2, ["C_COMMENT"]],
  [3, ["C_INTEGER_LITERAL"]],
  [4, ["C_ADD_SUB"]],
  [5, ["C_MULT_DIV_GROUP"]],
  [7, ["C_NAME", "C_ASSIGNMENT"]],
  [8, ["C_TYPE", "C_STR"]],
  [9, ["C_F_STRING"]],
  [10, ["C_UPPER", "C_LOWER"]],
  [11, ["C_INPUT"]],
  [13, ["C_INT_CONVERSION"]],
  [14, ["C_EQUALITY"]],
  [15, ["C_ORDERING", "C_BOOLEAN_AND", "C_BOOLEAN_OR"]],
  [16, ["C_IF_ELSE"]],
  [17, ["C_ELIF"]],
  [19, ["C_NAME_AUG_ASSIGN"]],
  [20, ["C_WHILE_LOOP"]],
  [21, ["C_FOR_LOOP", "C_RANGE_ONE_ARGUMENT"]],
  [22, ["C_RANGE_MULTI_ARGUMENT"]],
  [25, ["C_LIST_LITERAL"]],
  [26, ["C_LEN"]],
  [27, ["C_LIST_INDEX"]],
  [28, ["C_LIST_UPDATE", "C_LIST_APPEND"]],
  [31, ["C_DICT_LITERAL"]],
  [32, ["C_DICT_LOOKUP"]],
  [33, ["C_DICT_UPDATE"]],
  [34, ["C_DICT_ITERATION"]],
  [35, ["C_TUPLE_UNPACK", "C_DICT_ITEMS"]],
  [37, ["C_TUPLE_LITERAL"]],
  [38, ["C_SET_LITERAL"]],
  [39, ["C_MEMBERSHIP"]],
  [43, ["C_FUNCTION", "C_NO_ARGUMENT_CALL"]],
  [44, ["C_FUNCTION_PARAMETERS"]],
  [45, ["C_POSITIONAL_ARGUMENTS"]],
  [46, ["C_RETURN"]],
  [47, ["C_DEFAULT_PARAMETERS"]],
  [50, ["C_TRY_EXCEPT", "C_ZERO_DIVISION_ERROR"]],
  [51, ["C_VALUE_ERROR"]],
  [55, ["C_WITH_OPEN"]],
  [56, ["C_FILE_WRITE"]],
  [57, ["C_NEWLINE_ESCAPE"]],
  [58, ["C_FILE_READ"]],
  [59, ["C_FILE_ITERATION"]],
  [60, ["C_STRIP"]],
  [62, ["C_IMPORT_MODULE"]],
  [63, ["C_MATH_SQRT"]],
  [64, ["C_MATH_CEIL"]],
  [65, ["C_RANDOM_SEED"]],
  [66, ["C_RANDOM_RANDINT"]],
  [68, ["C_IMPORT_FROM_MEAN"]],
  [69, ["C_IMPORT_ALIAS"]],
  [73, ["C_CLASS_DEF"]],
  [74, ["C_CLASS_INSTANTIATION"]],
  [75, ["C_INIT", "C_SELF"]],
  [76, ["C_PUBLIC_ATTRIBUTE"]],
  [79, ["C_INSTANCE_METHOD"]],
  [82, ["C_ATTRIBUTE_AUG_ASSIGN"]],
  [90, ["C_SPLIT"]],
];

const EXPECTED_CONCEPTS = EXPECTED_UNLOCKS.flatMap(([unlockLevel, ids]) =>
  ids.map((id) => [id, unlockLevel]),
);

const DENIED_NAMES = [
  "js",
  "pyodide",
  "micropip",
  "os",
  "sys",
  "pathlib",
  "subprocess",
  "socket",
  "urllib",
  "requests",
  "webbrowser",
  "__import__",
  "eval",
  "exec",
  "compile",
  "globals",
  "locals",
  "vars",
  "getattr",
  "setattr",
  "delattr",
  "breakpoint",
  "help",
];

function makeLevelOne() {
  return {
    id: 1,
    slug: "show-your-first-text",
    unitId: 1,
    kind: "lesson",
    title: "Show Your First Text",
    objective: "Show one line of text.",
    permittedThroughLevel: 1,
    introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
    lesson: {
      what: "Use one instruction to show text.",
      symbols: [{ code: "print", meaning: "Shows a value." }],
      example: {
        code: 'print("Hello")',
        stdout: "Hello",
        explanation: "The instruction shows the quoted text.",
      },
      why: "Visible results make programs useful.",
    },
    challenge: {
      brief: "Show the requested text.",
      allowedTools: [],
      successCriteria: ["Show one exact line."],
      constraints: ["Require one print call."],
      starter: {
        kind: "inline",
        code: 'print("Trail ready")',
        fromLevelId: null,
        append: "",
      },
      visibleCaseId: "visible",
      validationId: "level-1",
      hints: ["Use print.", "Use quotes.", "Check the text."],
      feedback: { "Check the text": "Match the requested line." },
      success: "First command complete.",
    },
    reward: { xp: 10, badgeId: null },
    estimatedMinutes: 6,
  };
}

function isDeeplyFrozen(value, seen = new Set()) {
  if (!value || typeof value !== "object" || seen.has(value)) {
    return true;
  }
  seen.add(value);
  return (
    Object.isFrozen(value) &&
    Object.values(value).every((nested) => isDeeplyFrozen(nested, seen))
  );
}

function analyzeCases(cases) {
  const payload = JSON.stringify(
    cases.map(
      ({ code, levelId, legacy = false, policy = {}, source = null }) => ({
        code,
        level: { id: levelId },
        validation: {
          policy: {
            permittedThroughLevel: legacy
              ? levelId
              : permittedThroughLevelFor(levelId),
            allowedImports: policy.allowedImports ?? [],
            fileAccess: policy.fileAccess ?? false,
            ...(legacy
              ? {}
              : { sourceFeatures: profileFor(levelId).sourceFeatures }),
          },
          source: source ?? { require: [], forbid: [] },
        },
      }),
    ),
  );
  const script = `${loadPythonHarness}
import json
import sys
print(json.dumps([_pq_analyze_source(item) for item in json.loads(sys.argv[1])]))
`;
  const result = spawnSync("python3", ["-c", script, payload], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  return JSON.parse(result.stdout);
}

function verifyLevelTwoCompletion(code) {
  const payload = {
    requestId: "level-two-comment-regression",
    code,
    level: { id: 2 },
    validation: {
      policy: {
        permittedThroughLevel: permittedThroughLevelFor(2),
        allowedImports: [],
        fileAccess: false,
        sourceFeatures: profileFor(2).sourceFeatures,
      },
      source: {
        require: [{ kind: "sourceFeature", feature: "comment", min: 1 }],
        forbid: [],
      },
    },
    case: {
      id: "visible",
      visibility: "visible",
      inputs: [],
      seedFiles: {},
      setup: [],
      assertions: [{ type: "stdoutExact", value: "Ready" }],
    },
  };
  const script = `${loadPythonHarness}
import json
import sys
payload = json.loads(sys.argv[1])
analysis = _pq_analyze_source(payload)
result = _pq_run_case(payload) if analysis["ok"] else None
print(json.dumps({"analysis": analysis, "result": result}))
`;
  const result = spawnSync("python3", ["-c", script, JSON.stringify(payload)], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  return JSON.parse(result.stdout);
}

function runAuthoredCase(levelId, code) {
  const level = getLevel(levelId);
  const validation = getValidation(level.challenge.validationId);
  const payload = {
    requestId: `level-${levelId}-fixture-regression`,
    code,
    level,
    validation,
    case: validation.cases.find(
      ({ id }) => id === level.challenge.visibleCaseId,
    ),
  };
  const script = `${loadPythonHarness}
import json
import sys
payload = json.loads(sys.argv[1])
analysis = _pq_analyze_source(payload)
result = _pq_run_case(payload) if analysis["ok"] else None
print(json.dumps({"analysis": analysis, "result": result}))
`;
  const result = spawnSync("python3", ["-c", script, JSON.stringify(payload)], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  return JSON.parse(result.stdout);
}

function expectBoundary(results, offset) {
  expect(results[offset].failureCode).toBe("future_concept");
  expect(results[offset + 1]).toMatchObject({
    ok: true,
    failureCode: null,
  });
}

describe("version-two atomic concept definitions", () => {
  test("matches the exact 70-concept design unlock map", () => {
    expect(concepts).toHaveLength(70);
    expect(concepts.map(({ id, unlockLevel }) => [id, unlockLevel])).toEqual(
      EXPECTED_CONCEPTS,
    );
    expect(conceptMilestones.map(({ unlockLevel }) => unlockLevel)).toEqual(
      EXPECTED_UNLOCKS.map(([level]) => level),
    );
    expect([...knownConceptIds]).toEqual(EXPECTED_CONCEPTS.map(([id]) => id));
    expect(knownConceptIds.has("C_PASS")).toBe(false);
  });

  test("publishes complete, unique, JSON-safe, deeply frozen definitions", () => {
    expect(new Set(concepts.map(({ id }) => id)).size).toBe(concepts.length);
    for (const concept of concepts) {
      expect(Object.keys(concept)).toEqual([
        "id",
        "unlockLevel",
        "label",
        "astMatchers",
        "coachingMessage",
      ]);
      expect(concept.label).not.toBe("");
      expect(concept.astMatchers.length).toBeGreaterThan(0);
      expect(JSON.parse(JSON.stringify(concept.astMatchers))).toEqual(
        concept.astMatchers,
      );
      expect(isDeeplyFrozen(concept)).toBe(true);
    }
    expect(isDeeplyFrozen(concepts)).toBe(true);
    expect(isDeeplyFrozen(conceptMilestones)).toBe(true);
  });

  test("provides the exact schema-hook lookups for every one of 100 levels", () => {
    for (let levelId = 1; levelId <= 100; levelId += 1) {
      const expectedIntroduced =
        EXPECTED_UNLOCKS.find(([level]) => level === levelId)?.[1] ?? [];
      const expectedBoundary = EXPECTED_UNLOCKS.filter(
        ([level]) => level <= levelId,
      ).at(-1)[0];
      expect(introducedConceptsForLevel(levelId)).toEqual(expectedIntroduced);
      expect(permittedThroughLevelFor(levelId)).toBe(expectedBoundary);
    }

    expect(
      normalizeLevelV2(makeLevelOne(), {
        conceptPolicy: {
          introducedConceptsForLevel,
          knownConceptIds,
          permittedThroughLevelFor,
        },
      }).introducedConcepts,
    ).toEqual(["C_PRINT", "C_STRING_LITERAL"]);
  });

  test.each([
    ["introducedConceptsForLevel", introducedConceptsForLevel],
    ["permittedThroughLevelFor", permittedThroughLevelFor],
    ["profileFor", profileFor],
  ])("%s rejects invalid level IDs", (_name, lookup) => {
    for (const invalid of [0, 101, 1.5, "1", null]) {
      expect(() => lookup(invalid)).toThrow(
        "levelId must be between 1 and 100",
      );
    }
  });
});

describe("authored input fixtures", () => {
  test.each([11, 12, 13, 14, 15, 16, 17, 18])(
    "runs Level %i reference code with sufficient authored input",
    (levelId) => {
      const code = readFileSync(
        `tests/fixtures/v2/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
        "utf8",
      );
      const result = runAuthoredCase(levelId, code);

      expect(result.analysis).toMatchObject({ ok: true, failureCode: null });
      expect(result.result).toMatchObject({ outcome: "passed" });
    },
  );

  test.each([11, 12, 13, 14, 15, 16, 17, 18])(
    "rejects Level %i reference code when its input calls are replaced",
    (levelId) => {
      const reference = readFileSync(
        `tests/fixtures/v2/reference-solutions/level-${String(levelId).padStart(2, "0")}.py`,
        "utf8",
      );
      const noInput = reference.replaceAll(/input\([^)]*\)/g, '"fixed"');
      const result = runAuthoredCase(levelId, noInput);

      expect(result.analysis).toMatchObject({
        ok: false,
        failureCode: "missing_requirement",
      });
    },
  );

  test("runs Level 11 with its authored sample input", () => {
    const valid = runAuthoredCase(
      11,
      'name = input("What is your name? ")\nprint(f"Hello, {name}")',
    );
    const missingInput = runAuthoredCase(11, 'print("Hello, Mira")');
    const wrongGreeting = runAuthoredCase(
      11,
      'name = input("What is your name? ")\nprint(f"Hi, {name}")',
    );

    expect(valid.analysis).toMatchObject({ ok: true, failureCode: null });
    expect(valid.result).toMatchObject({
      outcome: "passed",
      visible: { stdout: "Hello, Mira" },
    });
    expect(missingInput.analysis.failureCode).toBe("missing_requirement");
    expect(missingInput.result).toBeNull();
    expect(wrongGreeting.analysis).toMatchObject({
      ok: true,
      failureCode: null,
    });
    expect(wrongGreeting.result).toMatchObject({
      outcome: "assertion_failed",
      visible: { stdout: "Hi, Mira" },
    });
  });
});

describe("version-two cumulative profiles", () => {
  test("are cached, resettable, deeply frozen, and closed through level 100", () => {
    resetConceptProfilesForTests();
    const profile = profileFor(100);
    expect(profileFor(100)).toBe(profile);
    expect(profile.deniedNames).toEqual(DENIED_NAMES);
    expect(profile.statements).not.toContain("Pass");
    expect(profile.sourceFeatures).not.toContain("C_PASS");
    expect(profile.rangeArgCounts).toEqual([1, 2]);
    expect(isDeeplyFrozen(profile)).toBe(true);

    resetConceptProfilesForTests();
    expect(profileFor(100)).not.toBe(profile);
    expect(profileFor(100)).toEqual(profile);
  });

  test("changes syntax only at concept unlocks and explicit bounded applications", () => {
    const applicationFeatureLevels = [29, 77, 80, 81];
    const changeLevels = new Set([
      ...EXPECTED_UNLOCKS.map(([level]) => level),
      ...applicationFeatureLevels,
    ]);

    for (let levelId = 2; levelId <= 100; levelId += 1) {
      const previous = profileFor(levelId - 1);
      const current = profileFor(levelId);
      if (!changeLevels.has(levelId)) {
        expect({ ...current, levelId: previous.levelId }).toEqual(previous);
      }
    }

    expect(profileFor(28).sourceFeatures).not.toContain("F_LIST_ITERATION");
    expect(profileFor(29).sourceFeatures).toContain("F_LIST_ITERATION");
    expect(profileFor(76).sourceFeatures).not.toContain("F_ATTRIBUTE_READ");
    expect(profileFor(77).sourceFeatures).toContain("F_ATTRIBUTE_READ");
    expect(profileFor(79).sourceFeatures).not.toContain(
      "F_INSTANCE_METHOD_PARAMETERS",
    );
    expect(profileFor(80).sourceFeatures).toContain(
      "F_INSTANCE_METHOD_PARAMETERS",
    );
    expect(profileFor(80).sourceFeatures).not.toContain(
      "F_INSTANCE_METHOD_RETURN",
    );
    expect(profileFor(81).sourceFeatures).toContain("F_INSTANCE_METHOD_RETURN");
  });

  test("keeps sibling descriptors separate at their first-use levels", () => {
    expect(profileFor(7).calls).not.toContain("type");
    expect(profileFor(8).calls).toEqual(
      expect.arrayContaining(["type", "str"]),
    );
    expect(profileFor(9).methods).not.toContain("upper");
    expect(profileFor(10).methods).toEqual(
      expect.arrayContaining(["upper", "lower"]),
    );
    expect(profileFor(4).operators).toEqual(["UAdd", "USub", "Add", "Sub"]);
    expect(profileFor(4).operators).not.toContain("Mult");
    expect(profileFor(5).operators).toEqual([
      "UAdd",
      "USub",
      "Add",
      "Sub",
      "Mult",
      "Div",
      "Parenthesized",
    ]);
    expect(profileFor(14).operators.slice(-2)).toEqual(["Eq", "NotEq"]);
    expect(profileFor(14).operators).not.toContain("Lt");
    expect(profileFor(15).operators.slice(-8)).toEqual([
      "Eq",
      "NotEq",
      "Lt",
      "LtE",
      "Gt",
      "GtE",
      "And",
      "Or",
    ]);
    expect(profileFor(15).operators).toEqual(
      expect.arrayContaining(["And", "Or"]),
    );
    expect(profileFor(16).sourceFeatures).not.toContain("C_ELIF");
    expect(profileFor(17).sourceFeatures).toContain("C_ELIF");
    expect(profileFor(35).sourceFeatures).toContain("C_TUPLE_UNPACK");
    expect(profileFor(35).sourceFeatures).not.toContain("C_TUPLE_LITERAL");
    expect(profileFor(37).sourceFeatures).toContain("C_TUPLE_LITERAL");
    expect(profileFor(21).rangeArgCounts).toEqual([1]);
    expect(profileFor(22).rangeArgCounts).toEqual([1, 2]);
    expect(profileFor(27).assignments).not.toContain("Subscript");
    expect(profileFor(28).assignments).toContain("Subscript");
  });

  test("keeps file, import, random, and object capabilities atomic", () => {
    const expectedFirstUses = [
      [55, "C_WITH_OPEN"],
      [56, "C_FILE_WRITE"],
      [57, "C_NEWLINE_ESCAPE"],
      [58, "C_FILE_READ"],
      [59, "C_FILE_ITERATION"],
      [60, "C_STRIP"],
      [62, "C_IMPORT_MODULE"],
      [63, "C_MATH_SQRT"],
      [64, "C_MATH_CEIL"],
      [65, "C_RANDOM_SEED"],
      [66, "C_RANDOM_RANDINT"],
      [68, "C_IMPORT_FROM_MEAN"],
      [69, "C_IMPORT_ALIAS"],
      [73, "C_CLASS_DEF"],
      [74, "C_CLASS_INSTANTIATION"],
      [75, "C_INIT"],
      [75, "C_SELF"],
      [76, "C_PUBLIC_ATTRIBUTE"],
      [77, "F_ATTRIBUTE_READ"],
      [79, "C_INSTANCE_METHOD"],
      [80, "F_INSTANCE_METHOD_PARAMETERS"],
      [81, "F_INSTANCE_METHOD_RETURN"],
      [82, "C_ATTRIBUTE_AUG_ASSIGN"],
    ];
    for (const [levelId, feature] of expectedFirstUses) {
      expect(profileFor(levelId - 1).sourceFeatures).not.toContain(feature);
      expect(profileFor(levelId).sourceFeatures).toContain(feature);
    }
  });
});

describe("backward-compatible harness feature gates", () => {
  test("rejects each future sibling and accepts it at first use", () => {
    const boundaryCases = [
      ["value = 7\nprint(type(value))\nprint(str(value))", 7, 8],
      [
        'signal = "Trail Ready"\nprint(signal.upper())\nprint(signal.lower())',
        9,
        10,
      ],
      ["print(2 * 3)", 4, 5],
      ["print((2 + 3))", 4, 5],
      ["print(2 < 3)", 14, 15],
      ["print(2 < 3 and 4 > 1)", 14, 15],
      ["print(2 > 3 or 4 > 1)", 14, 15],
      ['items = ["rope", "water"]\nitems[0] = "map"\nprint(items)', 27, 28],
      [
        'if 1 == 0:\n    print("a")\nelif 1 == 1:\n    print("b")\nelse:\n    print("c")',
        16,
        17,
      ],
      ['def greet(name="Mira"):\n    print(name)', 46, 47],
      ['pair = {"a": 1}.items()\nkey, value = pair', 34, 35],
      ["pair = (1, 2)", 36, 37],
      [
        'with open("scores.txt", "w") as file:\n    print("ready")',
        54,
        55,
        {
          fileAccess: true,
        },
      ],
      [
        'with open("scores.txt", "w") as file:\n    file.write("4")',
        55,
        56,
        { fileAccess: true },
      ],
      [
        'with open("scores.txt", "w") as file:\n    file.write("4\\n")',
        56,
        57,
        { fileAccess: true },
      ],
      [
        'with open("scores.txt", "r") as file:\n    text = file.read()',
        57,
        58,
        { fileAccess: true },
      ],
      [
        'with open("scores.txt", "r") as file:\n    for line in file:\n        print(line)',
        58,
        59,
        { fileAccess: true },
      ],
      ['line = "4\\n"\nprint(line.strip())', 59, 60],
      ["import math", 61, 62, { allowedImports: ["math"] }],
      [
        "import math\nprint(math.sqrt(16))",
        62,
        63,
        { allowedImports: ["math"] },
      ],
      ["import random\nrandom.seed(4)", 64, 65, { allowedImports: ["random"] }],
      [
        "import random\nprint(random.randint(1, 6))",
        65,
        66,
        { allowedImports: ["random"] },
      ],
      [
        "from statistics import mean",
        67,
        68,
        { allowedImports: ["statistics"] },
      ],
      [
        "from statistics import mean as average",
        68,
        69,
        { allowedImports: ["statistics"] },
      ],
      ['class Explorer:\n    label = "guide"', 72, 73],
      ['class Explorer:\n    label = "guide"\nexplorer = Explorer()', 73, 74],
      [
        'class Explorer:\n    def __init__(self):\n        print("ready")\nexplorer = Explorer()',
        74,
        75,
      ],
      [
        "class Explorer:\n    def __init__(self, name):\n        self.name = name",
        75,
        76,
      ],
      [
        'class Explorer:\n    def __init__(self, name):\n        self.name = name\nexplorer = Explorer("Mira")\nprint(explorer.name)',
        76,
        77,
      ],
      [
        'class Explorer:\n    def greet(self):\n        print("hello")\nexplorer = Explorer()\nexplorer.greet()',
        78,
        79,
      ],
      [
        "class Explorer:\n    def greet(self, name):\n        print(name)",
        79,
        80,
      ],
      [
        "class Explorer:\n    def score(self):\n        return self.points",
        80,
        81,
      ],
      ["class Explorer:\n    def add(self):\n        self.points += 1", 81, 82],
    ];
    const cases = boundaryCases.flatMap(
      ([code, previousLevel, ownLevel, policy = {}]) => [
        { code, levelId: previousLevel, policy },
        { code, levelId: ownLevel, policy },
      ],
    );
    const results = analyzeCases(cases);
    for (let index = 0; index < results.length; index += 2) {
      expectBoundary(results, index);
    }
  });

  test("gates comments and list iteration and removes pass", () => {
    const [commentBefore, commentAt, listBefore, listAt, passAtEnd] =
      analyzeCases([
        { code: '# note\nprint("ready")', levelId: 1 },
        { code: '# note\nprint("ready")', levelId: 2 },
        {
          code: 'items = ["rope"]\nfor item in items:\n    print(item)',
          levelId: 28,
        },
        {
          code: 'items = ["rope"]\nfor item in items:\n    print(item)',
          levelId: 29,
        },
        { code: "pass", levelId: 89 },
      ]);

    expect(commentBefore.failureCode).toBe("future_concept");
    expect(commentAt.ok).toBe(true);
    expect(listBefore.failureCode).toBe("future_concept");
    expect(listAt.ok).toBe(true);
    expect(passAtEnd.failureCode).toBe("unsafe_capability");
  });

  test("requires a real source comment for the Level 2 completion checker", () => {
    const withComment = verifyLevelTwoCompletion('# Get ready\nprint("Ready")');
    const withoutComment = verifyLevelTwoCompletion('print("Ready")');

    expect(withComment.analysis).toMatchObject({ ok: true, failureCode: null });
    expect(withComment.result).toMatchObject({
      outcome: "passed",
      visible: { stdout: "Ready" },
    });
    expect(withoutComment.analysis.failureCode).toBe("missing_requirement");
    expect(withoutComment.result).toBeNull();

    const [commentForbidden, noCommentAllowed] = analyzeCases([
      {
        code: '# Get ready\nprint("Ready")',
        levelId: 2,
        source: {
          require: [],
          forbid: [{ kind: "sourceFeature", feature: "comment", min: 1 }],
        },
      },
      {
        code: 'print("Ready")',
        levelId: 2,
        source: {
          require: [],
          forbid: [{ kind: "sourceFeature", feature: "comment", min: 1 }],
        },
      },
    ]);
    expect(commentForbidden.failureCode).toBe("forbidden_requirement");
    expect(noCommentAllowed).toMatchObject({ ok: true, failureCode: null });

    const [commentWhenForbiddenByMaximum, noCommentWhenForbiddenByMaximum] =
      analyzeCases([
        {
          code: '# Get ready\nprint("Ready")',
          levelId: 2,
          source: {
            require: [],
            forbid: [{ kind: "sourceFeature", feature: "comment", max: 0 }],
          },
        },
        {
          code: 'print("Ready")',
          levelId: 2,
          source: {
            require: [],
            forbid: [{ kind: "sourceFeature", feature: "comment", max: 0 }],
          },
        },
      ]);
    expect(commentWhenForbiddenByMaximum.failureCode).toBe(
      "forbidden_requirement",
    );
    expect(noCommentWhenForbiddenByMaximum).toMatchObject({
      ok: true,
      failureCode: null,
    });
  });

  test("gates inferred list, dictionary, and text-file iteration aliases", () => {
    const listVariants = [
      'for item in ["rope"]:\n    print(item)',
      'items = ["rope"]\nfor item in items:\n    print(item)',
      'items = ["rope"]\ncopy = items\nfor item in copy:\n    print(item)',
      'items = ["rope"]\ncopy = items\nagain = copy\nfor item in again:\n    print(item)',
    ];
    const dictionaryVariants = [
      'for key in {"rope": 1}:\n    print(key)',
      'items = {"rope": 1}\nfor key in items:\n    print(key)',
      'items = {"rope": 1}\ncopy = items\nfor key in copy:\n    print(key)',
      'items = {"rope": 1}\ncopy = items\nagain = copy\nfor key in again:\n    print(key)',
    ];
    const fileVariants = [
      'with open("notes.txt", "r") as file:\n    for line in file:\n        print(line)',
      'with open("notes.txt", "r") as file:\n    copy = file\n    for line in copy:\n        print(line)',
      'with open("notes.txt", "r") as file:\n    copy = file\n    again = copy\n    for line in again:\n        print(line)',
    ];
    const cases = [
      ...listVariants.flatMap((code) => [
        { code, levelId: 28 },
        { code, levelId: 29 },
      ]),
      ...dictionaryVariants.flatMap((code) => [
        { code, levelId: 33 },
        { code, levelId: 34 },
      ]),
      ...fileVariants.flatMap((code) => [
        { code, levelId: 58, policy: { fileAccess: true } },
        { code, levelId: 59, policy: { fileAccess: true } },
      ]),
    ];

    const results = analyzeCases(cases);
    for (let index = 0; index < results.length; index += 2) {
      expectBoundary(results, index);
    }
  });

  test("gates inferred dictionary literal and alias subscripts", () => {
    const variants = [
      'print({"rope": 1}["rope"])',
      'items = {"rope": 1}\nprint(items["rope"])',
      'items = {"rope": 1}\ncopy = items\nprint(copy["rope"])',
      'items = {"rope": 1}\ncopy = items\nagain = copy\nprint(again["rope"])',
    ];
    const results = analyzeCases(
      variants.flatMap((code) => [
        { code, levelId: 31 },
        { code, levelId: 32 },
      ]),
    );

    for (let index = 0; index < results.length; index += 2) {
      expectBoundary(results, index);
    }
  });

  test("snapshots alias types before later source rebindings", () => {
    const variants = [
      {
        code: 'items = ["rope"]\ncopy = items\nitems = 0\nfor item in copy:\n    print(item)',
        previousLevel: 28,
        ownLevel: 29,
        policy: {},
      },
      {
        code: 'items = {"rope": 1}\ncopy = items\nitems = 0\nfor key in copy:\n    print(key)',
        previousLevel: 33,
        ownLevel: 34,
        policy: {},
      },
      {
        code: 'with open("notes.txt", "r") as file:\n    copy = file\n    file = "closed"\n    for line in copy:\n        print(line)',
        previousLevel: 58,
        ownLevel: 59,
        policy: { fileAccess: true },
      },
      {
        code: 'items = {"rope": 1}\ncopy = items\nitems = 0\nprint(copy["rope"])',
        previousLevel: 31,
        ownLevel: 32,
        policy: {},
      },
    ];
    const results = analyzeCases(
      variants.flatMap(({ code, previousLevel, ownLevel, policy }) => [
        { code, levelId: previousLevel, policy },
        { code, levelId: ownLevel, policy },
      ]),
    );

    for (let index = 0; index < results.length; index += 2) {
      expectBoundary(results, index);
    }
  });

  test("resolves use-site types before later assignments", () => {
    const code =
      'items = ["rope"]\nfor item in items:\n    print(item)\nitems = 0';
    const results = analyzeCases([
      { code, levelId: 28 },
      { code, levelId: 29 },
    ]);

    expectBoundary(results, 0);
  });

  test("resolves assignment cycles through their earlier snapshots", () => {
    const code =
      'items = ["rope"]\ncopy = items\nitems = copy\nfor item in items:\n    print(item)';
    const results = analyzeCases([
      { code, levelId: 28 },
      { code, levelId: 29 },
    ]);

    expectBoundary(results, 0);
  });

  test("does not authorize module attributes from later instance bindings", () => {
    const [result] = analyzeCases([
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\nvalue = math\nprint(value.pi)\nvalue = Explorer()',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
    ]);

    expect(result.failureCode).toBe("unsafe_capability");
  });

  test("treats import-bound names as unknown shadowing bindings", () => {
    const variants = [
      {
        code: 'class Explorer:\n    label = "guide"\nmath = Explorer()\nimport math\nprint(math.pi)',
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\nmodule = Explorer()\nimport math as module\nprint(module.pi)',
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\nmean = Explorer()\nfrom statistics import mean\nprint(mean.pi)',
        policy: { allowedImports: ["statistics"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\naverage = Explorer()\nfrom statistics import mean as average\nprint(average.pi)',
        policy: { allowedImports: ["statistics"] },
      },
    ];
    const results = analyzeCases(
      variants.flatMap(({ code, policy }) => [
        { code, levelId: 77, policy },
        { code, levelId: 89, policy },
      ]),
    );

    for (const result of results) {
      expect(result.failureCode).toBe("unsafe_capability");
    }
  });

  test("treats non-self positional parameters as unknown shadows", () => {
    const [functionParameter, methodParameter] = analyzeCases([
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef show(guide):\n    print(guide.name)',
        levelId: 77,
      },
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\nclass Viewer:\n    def reveal(self, guide):\n        print(guide.name)',
        levelId: 80,
      },
    ]);

    expect(functionParameter.failureCode).toBe("unsafe_capability");
    expect(methodParameter.failureCode).toBe("unsafe_capability");
  });

  test("skips class-body bindings when resolving method names", () => {
    const [classShadow, nestedFunctionBinding] = analyzeCases([
      {
        code: 'import math\nclass Token:\n    label = "token"\nvalue = math\nclass Explorer:\n    value = Token()\n    def __init__(self):\n        print(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Token:\n    label = "token"\nclass Explorer:\n    def __init__(self):\n        value = Token()\n        def nested():\n            print(value.label)',
        levelId: 77,
      },
    ]);

    expect(classShadow.failureCode).toBe("unsafe_capability");
    expect(nestedFunctionBinding.ok).toBe(true);
  });

  test("treats loop and unpack targets as unknown shadows", () => {
    const [loopBody, afterLoop, afterUnpack] = analyzeCases([
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\nvalue = Explorer()\nfor value in [math]:\n    print(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\nvalue = Explorer()\nfor value in [math]:\n    print("ready")\nprint(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\nvalue = Explorer()\nvalue, other = (math, 1)\nprint(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
    ]);

    for (const result of [loopBody, afterLoop, afterUnpack]) {
      expect(result.failureCode).toBe("unsafe_capability");
    }
  });

  test("activates for targets after evaluating the iterable", () => {
    const variants = [
      {
        code: 'items = ["rope"]\nfor items in items:\n    print(items)',
        previousLevel: 28,
        ownLevel: 29,
        policy: {},
      },
      {
        code: 'items = {"rope": 1}\nfor items in items:\n    print(items)',
        previousLevel: 33,
        ownLevel: 34,
        policy: {},
      },
      {
        code: 'with open("notes.txt", "r") as items:\n    for items in items:\n        print(items)',
        previousLevel: 58,
        ownLevel: 59,
        policy: { fileAccess: true },
      },
    ];
    const results = analyzeCases(
      variants.flatMap(({ code, previousLevel, ownLevel, policy }) => [
        { code, levelId: previousLevel, policy },
        { code, levelId: ownLevel, policy },
      ]),
    );

    for (let index = 0; index < results.length; index += 2) {
      expectBoundary(results, index);
    }
  });

  test("activates assignment targets after evaluating the right-hand side", () => {
    const code = 'items = {"rope": 1}\nitems = items["rope"]\nprint(items)';
    const results = analyzeCases([
      { code, levelId: 31 },
      { code, levelId: 32 },
    ]);

    expectBoundary(results, 0);
  });

  test("requires an active learner-class binding for instance inference", () => {
    const [shadowedClass] = analyzeCases([
      {
        code: 'class mean:\n    label = "guide"\nfrom statistics import mean\nvalue = mean()\nprint(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["statistics"] },
      },
    ]);

    expect(shadowedClass.failureCode).toBe("unsafe_capability");
  });

  test("treats a function definition as shadowing a learner class", () => {
    const [result] = analyzeCases([
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\ndef Explorer():\n    return math\nvalue = Explorer()\nprint(value.pi)',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
    ]);

    expect(result.failureCode).toBe("unsafe_capability");
  });

  test("uses deferred outer bindings inside function bodies", () => {
    const [recursiveShadow, validConstruction] = analyzeCases([
      {
        code: 'import math\nclass Explorer:\n    label = "guide"\ndef Explorer():\n    print(Explorer().pi)\n    return math',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\ndef build():\n    explorer = Explorer()\n    print(explorer.label)',
        levelId: 77,
      },
    ]);

    expect(recursiveShadow.failureCode).toBe("unsafe_capability");
    expect(validConstruction.ok).toBe(true);
  });

  test("activates parameters after evaluating default expressions", () => {
    const [defaultExpression, bodyParameter] = analyzeCases([
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef show(guide=guide.label):\n    print(guide)',
        levelId: 77,
      },
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef show(guide):\n    print(guide.label)',
        levelId: 77,
      },
    ]);

    expect(defaultExpression.ok).toBe(true);
    expect(bodyParameter.failureCode).toBe("unsafe_capability");
  });

  test("activates parameters before the first bare body expression", () => {
    const [result] = analyzeCases([
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef show(guide):\n    guide.label',
        levelId: 77,
      },
    ]);

    expect(result.failureCode).toBe("unsafe_capability");
  });

  test("evaluates function definition expressions in their enclosing scope", () => {
    const [defaultExpression, annotationExpression] = analyzeCases([
      {
        code: 'import math\nguide = math\ndef show(value=guide.pi):\n    print(value)\nclass Explorer:\n    label = "guide"\nguide = Explorer()',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'import math\nguide = math\ndef show(value: guide.pi):\n    print(value)\nclass Explorer:\n    label = "guide"\nguide = Explorer()',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
    ]);

    expect(defaultExpression.failureCode).toBe("unsafe_capability");
    expect(annotationExpression.failureCode).toBe("unsafe_capability");
  });

  test("resolves local self assignments before the declared receiver", () => {
    const [reassignedSelf, validSelf, validSelfAlias] = analyzeCases([
      {
        code: "import math\nclass Explorer:\n    def __init__(self):\n        self = math\n        print(self.pi)",
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\n        print(self.name)',
        levelId: 77,
      },
      {
        code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\n        explorer = self\n        print(explorer.name)',
        levelId: 77,
      },
    ]);

    expect(reassignedSelf.failureCode).toBe("unsafe_capability");
    expect(validSelf.ok).toBe(true);
    expect(validSelfAlias.ok).toBe(true);
  });

  test("recognizes self only as the declared receiver of a direct method", () => {
    const [validMethod, classBody, globalName, nestedFunction, wrongReceiver] =
      analyzeCases([
        {
          code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\n        print(self.name)',
          levelId: 77,
        },
        {
          code: "class Explorer:\n    print(self.name)",
          levelId: 77,
        },
        {
          code: 'class Explorer:\n    label = "guide"\nself = Explorer()\nprint(self.name)',
          levelId: 77,
        },
        {
          code: "class Explorer:\n    def __init__(self):\n        def nested(self):\n            print(self.name)",
          levelId: 77,
        },
        {
          code: "class Explorer:\n    def __init__(guide):\n        print(self.name)",
          levelId: 77,
        },
      ]);

    expect(validMethod.ok).toBe(true);
    for (const result of [
      classBody,
      globalName,
      nestedFunction,
      wrongReceiver,
    ]) {
      expect(result.failureCode).toBe("unsafe_capability");
    }
  });

  test("resolves method signature self in the enclosing scope", () => {
    const [moduleDefault, moduleAnnotation, safeDefault, methodBodySelf] =
      analyzeCases([
        {
          code: "import math\nself = math\nclass Explorer:\n    def show(self=self.pi):\n        print(self)",
          levelId: 79,
          policy: { allowedImports: ["math"] },
        },
        {
          code: "import math\nself = math\nclass Explorer:\n    def show(self: self.pi):\n        print(self)",
          levelId: 79,
          policy: { allowedImports: ["math"] },
        },
        {
          code: 'class Explorer:\n    def show(self="guide"):\n        print(self)',
          levelId: 79,
        },
        {
          code: "class Explorer:\n    def show(self):\n        self.label",
          levelId: 79,
        },
      ]);

    expect(moduleDefault.failureCode).toBe("unsafe_capability");
    expect(moduleAnnotation.failureCode).toBe("unsafe_capability");
    expect(safeDefault.ok).toBe(true);
    expect(methodBodySelf.ok).toBe(true);
  });

  test("fails closed for nested signatures with mixed outer rebindings", () => {
    const [
      moduleBeforeLearner,
      learnerBeforeModule,
      topLevelSignature,
      methodSignature,
      nestedBody,
    ] = analyzeCases([
      {
        code: 'import math\nguide = math\ndef outer():\n    def nested(value=guide.pi):\n        print(value)\nclass Explorer:\n    label = "guide"\nguide = Explorer()',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef outer():\n    def nested(value=guide.label):\n        print(value)\nimport math\nguide = math',
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef show(value=guide.label):\n    print(value)',
        levelId: 77,
      },
      {
        code: 'class Guide:\n    label = "guide"\nguide = Guide()\nclass Explorer:\n    def show(self, value=guide.label):\n        print(value)',
        levelId: 80,
      },
      {
        code: 'class Explorer:\n    label = "guide"\nguide = Explorer()\ndef outer():\n    def nested():\n        print(guide.label)',
        levelId: 77,
      },
    ]);

    expect(moduleBeforeLearner.failureCode).toBe("unsafe_capability");
    expect(learnerBeforeModule.failureCode).toBe("unsafe_capability");
    expect(topLevelSignature.ok).toBe(true);
    expect(methodSignature.ok).toBe(true);
    expect(nestedBody.ok).toBe(true);
  });

  test("permits open only as one named with item", () => {
    const [
      standaloneAtWith,
      standaloneAtRead,
      standaloneAtEnd,
      unnamedWith,
      multipleWithItems,
      exactWith,
    ] = analyzeCases([
      {
        code: 'file = open("notes.txt", "w")',
        levelId: 55,
        policy: { fileAccess: true },
      },
      {
        code: 'file = open("notes.txt", "r")',
        levelId: 58,
        policy: { fileAccess: true },
      },
      {
        code: 'file = open("notes.txt", "r")',
        levelId: 89,
        policy: { fileAccess: true },
      },
      {
        code: 'with open("notes.txt", "w"):\n    print("ready")',
        levelId: 89,
        policy: { fileAccess: true },
      },
      {
        code: 'with open("notes.txt", "w") as file, open("other.txt", "w") as other:\n    print("ready")',
        levelId: 89,
        policy: { fileAccess: true },
      },
      {
        code: 'with open("notes.txt", "w") as file:\n    print("ready")',
        levelId: 55,
        policy: { fileAccess: true },
      },
    ]);

    for (const result of [
      standaloneAtWith,
      standaloneAtRead,
      standaloneAtEnd,
      unnamedWith,
      multipleWithItems,
    ]) {
      expect(result.failureCode).toBe("unsafe_capability");
    }
    expect(exactWith.ok).toBe(true);
  });

  test("allows only learner-instance attribute reads and exact module calls", () => {
    const [
      instanceRead,
      instanceAliasRead,
      selfRead,
      mathAtImport,
      mathAtAttributes,
      mathAtEnd,
      sqrt,
      ceil,
    ] = analyzeCases([
      {
        code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\n        print(self.name)\nexplorer = Explorer()\nprint(explorer.name)',
        levelId: 77,
      },
      {
        code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\nexplorer = Explorer()\ncopy = explorer\nprint(copy.name)',
        levelId: 77,
      },
      {
        code: 'class Explorer:\n    def __init__(self):\n        self.name = "Mira"\n        print(self.name)',
        levelId: 77,
      },
      {
        code: "import math\nprint(math.pi)",
        levelId: 63,
        policy: { allowedImports: ["math"] },
      },
      {
        code: "import math\nprint(math.pi)",
        levelId: 77,
        policy: { allowedImports: ["math"] },
      },
      {
        code: "import math\nprint(math.pi)",
        levelId: 89,
        policy: { allowedImports: ["math"] },
      },
      {
        code: "import math\nprint(math.sqrt(16))",
        levelId: 63,
        policy: { allowedImports: ["math"] },
      },
      {
        code: "import math\nprint(math.ceil(1))",
        levelId: 64,
        policy: { allowedImports: ["math"] },
      },
    ]);

    expect(instanceRead.ok).toBe(true);
    expect(instanceAliasRead.ok).toBe(true);
    expect(selfRead.ok).toBe(true);
    for (const result of [mathAtImport, mathAtAttributes, mathAtEnd]) {
      expect(result.failureCode).toBe("unsafe_capability");
    }
    expect(sqrt.ok).toBe(true);
    expect(ceil.ok).toBe(true);
  });

  test("preserves global denials, call/import/file rules, and harness limits", () => {
    const [deniedCall, deniedImport, unsafePath, badCallArity] = analyzeCases([
      { code: 'eval("1 + 1")', levelId: 89 },
      {
        code: "import requests",
        levelId: 89,
        policy: { allowedImports: ["requests"] },
      },
      {
        code: 'with open("../secret.txt", "w") as file:\n    print("x")',
        levelId: 89,
        policy: { fileAccess: true },
      },
      { code: 'int("10", 2)', levelId: 89 },
    ]);
    for (const result of [deniedCall, deniedImport, unsafePath, badCallArity]) {
      expect(result.failureCode).toBe("unsafe_capability");
    }

    expect(PYTHON_HARNESS_SOURCE).toContain(
      "_PQ_CASE_STDOUT_BYTES = 16 * 1024",
    );
    expect(PYTHON_HARNESS_SOURCE).toContain(
      "_PQ_ATTEMPT_STDOUT_BYTES = 64 * 1024",
    );
    expect(PYTHON_HARNESS_SOURCE).toContain("_PQ_MAX_INPUT_CALLS = 16");
    expect(PYTHON_HARNESS_SOURCE).toContain("_PQ_MAX_FILES = 8");
    expect(PYTHON_HARNESS_SOURCE).toContain("_PQ_MAX_FILE_BYTES = 32 * 1024");
  });

  test("leaves legacy profile serialization and numeric harness behavior unchanged", () => {
    const serialized = JSON.stringify(
      Array.from({ length: 50 }, (_, index) => legacyProfileFor(index + 1)),
    );
    expect(createHash("sha256").update(serialized).digest("hex")).toBe(
      "52ca2c3a752d54439f2d41e98ed362c0366a74ad09d190e81b87244c5117f4b5",
    );

    const legacyResults = analyzeCases([
      { code: "print(2 * 3)", levelId: 2, legacy: true },
      {
        code: 'if 1 == 1:\n    print("yes")\nelse:\n    print("no")',
        levelId: 9,
        legacy: true,
      },
      { code: "def ready():\n    pass\nready()", levelId: 26, legacy: true },
      { code: "pair = (1, 2)", levelId: 23, legacy: true },
      {
        code: 'items = ["rope"]\nitems[0] = "map"\nprint(items)',
        levelId: 22,
        legacy: true,
      },
      {
        code: "import random\nrandom.seed(4)\nprint(random.randint(1, 6))",
        levelId: 38,
        legacy: true,
        policy: { allowedImports: ["random"] },
      },
      {
        code: 'class Explorer:\n    label = "guide"\nexplorer = Explorer()',
        levelId: 41,
        legacy: true,
      },
    ]);
    expect(legacyResults.every(({ ok }) => ok)).toBe(true);
  });
});
