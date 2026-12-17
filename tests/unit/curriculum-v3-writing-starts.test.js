import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { levels, getLevel } from "../../src/curriculum/index.js";
import {
  createInitialState,
  reduce,
  ACTIONS,
} from "../../src/state/reducer.js";
import { selectResolvedStarter } from "../../src/state/selectors.js";
import {
  repairProgress,
  serializeProgress,
} from "../../src/persistence/progress-store.js";

test("fresh exercise editors contain short comments and no executable answer", () => {
  const state = createInitialState();
  const starts = levels.flatMap((level) =>
    ["practice", "task"].map((stage) => ({
      key: `${level.key}:${stage}`,
      code: selectResolvedStarter(state, level, stage).code,
    })),
  );
  const result = spawnSync(
    "python3",
    [
      "-c",
      `
import ast, json, sys
starts = json.load(sys.stdin)
violations = []
for start in starts:
    lines = [line for line in start["code"].splitlines() if line.strip()]
    if not 1 <= len(lines) <= 3 or any(not line.startswith("# ") for line in lines) or ast.parse(start["code"]).body:
        violations.append(start["key"])
print(json.dumps(violations))
`,
    ],
    { input: JSON.stringify(starts), encoding: "utf8" },
  );
  expect(result.status, result.stderr).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual([]);
});

test.each(["practice", "task"])(
  "%s drafts survive replacement defaults, persistence and stage navigation",
  (stage) => {
    const field = stage === "practice" ? "practiceDrafts" : "drafts";
    const level = getLevel(1);
    const oldStarter =
      "revenue = 71000\ncosts = 27000\nprofit = revenue + costs\nprint(profit)";
    for (const code of [
      "",
      "# My unfinished work\nrevenue = 123",
      oldStarter,
    ]) {
      const saved = {
        ...createInitialState(),
        [field]: {
          1: {
            code,
            updatedAt: "2026-09-25T00:00:00.000Z",
            baseSnapshot: null,
          },
        },
      };
      const persisted = JSON.parse(JSON.stringify(serializeProgress(saved)));
      let restored = { ...createInitialState(), ...repairProgress(persisted) };
      for (const next of [stage, "learn", stage]) {
        restored = reduce(restored, {
          type: ACTIONS.SELECT_STAGE,
          stage: next,
        });
      }
      expect(selectResolvedStarter(restored, level, stage).code).toBe(code);
      expect(restored[field][1].code).toBe(code);
    }
  },
);

test("project continuation retains learner helpers while leaving the next milestone unwritten", () => {
  const level = getLevel(154);
  const previous =
    "# My passing helper\ndef parse_amount(text):\n    return (True, float(text))\n";
  const state = {
    ...createInitialState(),
    projectSnapshots: {
      153: { code: previous, revision: 1, savedAt: "2026-09-25T00:00:00.000Z" },
    },
  };
  const resolved = selectResolvedStarter(state, level, "task");
  expect(resolved.code.startsWith(previous)).toBe(true);
  expect(resolved.code).not.toContain("def parse_expense");
  expect(resolved.baseSnapshot).toEqual({ levelId: 153, revision: 1 });
});
