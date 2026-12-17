import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";
import { loadPythonHarness } from "../helpers/python-harness.js";

test("fresh practice and task drafts require learner-written code before passing", () => {
  const jobs = levels.flatMap((level) =>
    ["practice", "task"].map((stage) => ({
      level,
      stage,
      code:
        stage === "practice"
          ? level.practice.starter
          : level.challenge.starter.code,
      validation: getValidation(
        stage === "practice"
          ? level.practice.validationId
          : level.challenge.validationId,
      ),
    })),
  );
  const result = spawnSync(
    "python3",
    [
      "-c",
      `${loadPythonHarness}
import sys
jobs = _pq_json.load(sys.stdin)
passing = []
harness_errors = []
for job in jobs:
    analysis = _pq_analyze_source(job)
    if analysis['ok']:
        results = [_pq_run_case(dict(job,requestId='practice-draft-audit',case=case)) for case in job['validation']['cases']]
        if any(result['outcome'] == 'harness_error' for result in results):
            harness_errors.append(job['level']['key'] + ':' + job['stage'])
        if all(result['outcome'] == 'passed' for result in results):
            passing.append(job['level']['key'] + ':' + job['stage'])
print(_pq_json.dumps({'passing': passing, 'harnessErrors': harness_errors}))
`,
    ],
    {
      input: JSON.stringify(jobs),
      encoding: "utf8",
      timeout: 60_000,
      maxBuffer: 2 * 1024 * 1024,
    },
  );
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual({ passing: [], harnessErrors: [] });
}, 65000);
