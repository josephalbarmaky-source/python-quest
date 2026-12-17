import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";
import { fixtures } from "../fixtures/v3/index.js";
import { buildAuditJobs, buildShelfJobs } from "../../src/qa/audit.js";
import { UNITS } from "../../src/curriculum/structure.js";
import { loadPythonHarness } from "../helpers/python-harness.js";

test("every v3 artifact, unfinished practice and Shelf example agrees with the Python grader", () => {
  const shelfJobs = buildShelfJobs(levels, UNITS, getValidation);
  const jobs = [
    ...buildAuditJobs(levels, fixtures, getValidation),
    ...shelfJobs,
  ];
  const script = `${loadPythonHarness}
import sys
jobs = _pq_json.load(sys.stdin)
failures = []
for job in jobs:
    policy = _pq_analyze_source(job)
    outcomes = []
    if policy["ok"]:
        for case in job["validation"]["cases"]:
            result = _pq_run_case(dict(job, requestId="v3-unit-audit", case=case))
            outcomes.append(result)
    passed = policy["ok"] and all(item["outcome"] == "passed" for item in outcomes)
    expected_pass = not job["expected"].get("rejected", False)
    harness_broken = any(item["outcome"] == "harness_error" for item in outcomes)
    if passed != expected_pass or harness_broken:
        failures.append({"id": job["id"], "policy": policy, "cases": outcomes})
print(_pq_json.dumps({"checked": len(jobs), "failures": failures}))
`;
  const result = spawnSync("python3", ["-c", script], {
    input: JSON.stringify(jobs),
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    timeout: 60_000,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  const report = JSON.parse(result.stdout);
  expect(report.failures, JSON.stringify(report.failures, null, 2)).toEqual([]);
  expect(report.checked).toBe(levels.length * 6 + shelfJobs.length);
}, 65_000);
