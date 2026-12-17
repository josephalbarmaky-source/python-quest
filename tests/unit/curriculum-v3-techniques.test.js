import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getValidation } from "../../src/curriculum/index.js";
import { loadPythonHarness } from "../helpers/python-harness.js";

test("explicit storage and structural tasks cannot pass by printing copied results", () => {
  const selected = levels.filter(
    (level) =>
      [1, 6, 7].includes(level.id) ||
      (level.id >= 57 && level.id <= 66) ||
      (level.id >= 75 && level.id <= 138),
  );
  const jobs = selected.map((level) => ({
    level,
    validation: getValidation(level.challenge.validationId),
    code: `print(${JSON.stringify(level.challenge.samples[0].stdout)})`,
  }));
  const script = `${loadPythonHarness}
import sys
jobs = _pq_json.load(sys.stdin)
accepted = [job['level']['key'] for job in jobs if _pq_analyze_source(job)['ok']]
print(_pq_json.dumps(accepted))
`;
  const result = spawnSync("python3", ["-c", script], {
    input: JSON.stringify(jobs),
    encoding: "utf8",
    timeout: 20_000,
    maxBuffer: 1024 * 1024,
  });
  expect(result.status, result.error?.message ?? result.stderr).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual([]);
});
