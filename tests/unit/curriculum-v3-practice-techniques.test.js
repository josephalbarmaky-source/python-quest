import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getLevel, getValidation } from "../../src/curriculum/index.js";
import { loadPythonHarness } from "../helpers/python-harness.js";
import { fixtures } from "../fixtures/v3/index.js";

function gradePrograms(programs) {
  const jobs = programs.map(({ id, code }) => {
    const level = getLevel(id);
    return {
      level,
      validation: getValidation(level.practice.validationId),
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

test("copying only the displayed Practice output never completes an exercise", () => {
  const reports = gradePrograms(
    levels.map((level) => ({
      id: level.id,
      code: level.practice.example.stdout
        .split("\n")
        .map((line) => `print(${JSON.stringify(line)})`)
        .join("\n"),
    })),
  );
  expect(
    reports.filter((report) => report.passed).map((report) => report.id),
  ).toEqual([]);
}, 65_000);

test("reading and discarding the sample inputs does not replace the mission technique", () => {
  const ids = [3, 12, 26, 34, 43, 54, 65, 69, 78, 90, 99, 104, 121, 139, 154];
  const reports = gradePrograms(
    ids.map((id) => {
      const level = getLevel(id);
      return {
        id,
        code: [
          ...level.practice.example.inputs.map(() => "input()"),
          ...level.practice.example.stdout
            .split("\n")
            .map((line) => `print(${JSON.stringify(line)})`),
        ].join("\n"),
      };
    }),
  );
  expect(
    reports.filter((report) => report.passed).map((report) => report.id),
  ).toEqual([]);
});

test("class and project Practices require their declared interfaces and real processing", () => {
  const reports = gradePrograms([
    {
      id: 127,
      code: 'class Trail:\n    unrelated = "running"\nprint("running")',
    },
    {
      id: 154,
      code: 'def parse_expense(text):\n    return {"category": "food", "amount": 8.5}\ninput()\nprint("food: 8.50")',
    },
    {
      id: 160,
      code: 'with open("report.txt", "w") as file:\n    file.write("Accepted: 3\\nRejected: 1\\ntravel: 8.00\\nfood: 2.00\\nTotal: 10.00\\n")\nprint("Accepted: 3\\nRejected: 1\\ntravel: 8.00\\nfood: 2.00\\nTotal: 10.00")',
    },
  ]);
  expect(
    reports.filter((report) => report.passed).map((report) => report.id),
  ).toEqual([]);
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
