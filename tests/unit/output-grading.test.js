import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getLevel, getValidation } from "../../src/curriculum/index.js";
import { loadPythonHarness } from "../helpers/python-harness.js";
import { fixtures } from "../fixtures/v3/index.js";

function gradePrograms(programs, stage = "practice") {
  const jobs = programs.map(({ id, code }) => {
    const level = getLevel(id);
    return {
      level,
      validation: getValidation(level[stage].validationId),
      code,
    };
  });
  const result = spawnSync(
    "python3",
    [
      "-c",
      `${loadPythonHarness}
import sys
reports = []
for job in _pq_json.load(sys.stdin):
    policy = _pq_analyze_source(job)
    cases = []
    if policy["ok"]:
        for case in job["validation"]["cases"]:
            cases.append(_pq_run_case(dict(job, requestId="practice-techniques", case=case)))
    reports.append({"id": job["level"]["id"], "passed": policy["ok"] and all(case["outcome"] == "passed" for case in cases), "policy": policy, "cases": cases})
print(_pq_json.dumps(reports))
`,
    ],
    {
      input: JSON.stringify(jobs),
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
      timeout: 60_000,
    },
  );
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  const reports = JSON.parse(result.stdout);
  expect(
    reports
      .flatMap((report) => report.cases)
      .filter((result) => result.outcome === "harness_error"),
  ).toEqual([]);
  return reports;
}

const printed = (text) =>
  text
    .split("\n")
    .map((line) => `print(${JSON.stringify(line)})`)
    .join("\n");
const passedIds = (reports) =>
  reports.filter((report) => report.passed).map((report) => report.id);

test("copying the sample output never passes a mission that reads input", () => {
  const withInput = levels.filter(
    ({ challenge }) => challenge.sample.inputs.length,
  );
  expect(withInput.length).toBeGreaterThan(80);
  const reports = gradePrograms(
    withInput.map((level) => ({
      id: level.id,
      code: [
        ...level.challenge.sample.inputs.map(() => "input()"),
        printed(level.challenge.sample.stdout),
      ].join("\n"),
    })),
    "challenge",
  );
  expect(passedIds(reports)).toEqual([]);
}, 65_000);

test("any code that prints the right output passes, whatever it uses", () => {
  const programs = [
    { id: 1, code: "print(98456 - 45000)" },
    {
      id: 21,
      code: 'numbers = [float(input()) for _ in range(2)]\nprint(f"Mean: {sum(numbers) / len(numbers):.2f}")',
    },
    {
      id: 21,
      code: 'from statistics import mean\nprint("Mean: %.2f" % mean([float(input("First? ")), float(input("Second? "))]))',
    },
  ];
  expect(passedIds(gradePrograms(programs, "challenge"))).toEqual([1, 21, 21]);
});

test("the page stays protected even though any technique is allowed", () => {
  const blocked = [
    "import os",
    "import js",
    'eval("1")',
    "print.__globals__",
    'open("/etc/passwd")',
  ].map((code) => ({
    id: 1,
    code: `${code}\n${printed(getLevel(1).challenge.sample.stdout)}`,
  }));
  expect(passedIds(gradePrograms(blocked, "challenge"))).toEqual([]);
});

test("Practice accepts equivalent arithmetic, ordinary variable names and repeated calls in a loop", () => {
  const practice = (id) =>
    fixtures.find((fixture) => fixture.levelId === id).practice;
  const reports = gradePrograms([
    {
      id: 1,
      code: "earnings = 71000\nexpenses = 27000\nprint(earnings - expenses)",
    },
    { id: 7, code: practice(7).replace("/ 5", "* 0.2") },
    { id: 11, code: practice(11).replace("/ 4", "* 0.25") },
    { id: 21, code: practice(21).replace("/ 2", "* 0.5") },
    {
      id: 27,
      code: practice(27).replace(
        "temperature >= 10 and temperature <= 30",
        "10 <= temperature <= 30",
      ),
    },
    {
      id: 52,
      code: "n = int(input())\nfor value in range(2, n + 1, 2):\n    print(value)",
    },
    {
      id: 73,
      code: practice(73).replaceAll("message = message +", "message +="),
    },
    {
      id: 65,
      code: 'items = ["rope", "map", "water"]\ntarget = input()\nfound = False\nfor item in items:\n    found = found or item == target\nprint("Found:", found)',
    },
    {
      id: 75,
      code: practice(75).replace(
        "signal()\nsignal()",
        "for repetition in range(2):\n    signal()",
      ),
    },
    {
      id: 129,
      code: 'class Explorer:\n    def __init__(self):\n        print("Guide created")\nfor repetition in range(2):\n    Explorer()',
    },
  ]);
  expect(reports.filter((report) => !report.passed)).toEqual([]);
});
