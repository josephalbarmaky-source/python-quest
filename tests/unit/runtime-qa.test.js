import { describe, expect, test } from "vitest";

const module = await import("../../src/qa/audit.js").catch(() => ({}));

const level = {
  id: 1,
  key: "hello",
  title: "Hello",
  lesson: { validationId: "learn" },
  practice: { validationId: "practice", starter: 'print("unfinished")' },
  challenge: { validationId: "task" },
};
const fixture = {
  levelId: 1,
  key: "hello",
  teaching: 'print("learn")',
  practice: 'print("practice")',
  reference: 'print("task")',
  alternative: 'print("task")',
  mistake: 'print("wrong")',
  mistakeReason: "Wrong text",
};
const getValidation = (id) => ({ id });

describe("development curriculum audit", () => {
  test("requires five fixtures plus a failing practice starter with independent stage validations", () => {
    expect(module.buildAuditJobs).toBeTypeOf("function");
    const jobs = module.buildAuditJobs([level], [fixture], getValidation);
    expect(jobs.map(({ kind, validation }) => [kind, validation.id])).toEqual([
      ["teaching", "learn"],
      ["practice", "practice"],
      ["practice-starter", "practice"],
      ["reference", "task"],
      ["alternative", "task"],
      ["mistake", "task"],
    ]);
    expect(() => module.buildAuditJobs([level], [], getValidation)).toThrow(
      "hello",
    );
    expect(() =>
      module.buildAuditJobs(
        [level],
        [{ ...fixture, alternative: "" }],
        getValidation,
      ),
    ).toThrow("alternative");
  });

  test("records every failed positive and accepted mistake without losing later cases", async () => {
    expect(module.runAudit).toBeTypeOf("function");
    const jobs = module.buildAuditJobs([level], [fixture], getValidation);
    let index = 0;
    const statuses = [
      "passed",
      "failed",
      "passed",
      "passed",
      "passed",
      "passed",
    ];
    const runner = {
      start: async () => {},
      run: async () => ({
        status: statuses[index++],
        grading: { failureCode: null },
        visible: { stdout: "", error: null },
      }),
    };
    const progress = [];
    const report = await module.runAudit(jobs, runner, {
      onProgress: (snapshot) => progress.push(snapshot.completed),
      yieldToBrowser: async () => {},
    });
    expect(report).toMatchObject({
      total: 6,
      completed: 6,
      passed: 3,
      failed: 3,
      cancelled: false,
    });
    expect(
      report.results.filter(({ passed }) => !passed).map(({ kind }) => kind),
    ).toEqual(["practice", "practice-starter", "mistake"]);
    expect(progress).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("cancellation is incomplete coverage and never credits an interrupted mistake", async () => {
    expect(module.runAudit).toBeTypeOf("function");
    let cancelled = false;
    const jobs = module
      .buildAuditJobs([level], [fixture], getValidation)
      .slice(-1);
    const runner = {
      start: async () => {},
      run: async () => {
        cancelled = true;
        throw Object.assign(new Error("Stopped"), { code: "STOPPED" });
      },
    };
    const report = await module.runAudit(jobs, runner, {
      isCancelled: () => cancelled,
      yieldToBrowser: async () => {},
    });
    expect(report).toMatchObject({
      total: 1,
      completed: 0,
      cancelled: true,
      passed: 0,
    });
  });

  test("requires the intended rejection class for targeted runtime safety checks", async () => {
    expect(module.runAudit).toBeTypeOf("function");
    const job = {
      id: "denial",
      kind: "safety",
      level,
      validation: {},
      code: "import os",
      expected: { status: "failed", failureCode: "unsafe_capability" },
    };
    const runner = {
      start: async () => {},
      run: async () => ({
        status: "error",
        grading: { failureCode: "harness_error" },
      }),
    };
    const report = await module.runAudit([job], runner, {
      yieldToBrowser: async () => {},
    });
    expect(report.failed).toBe(1);
  });

  test("never treats a broken Worker as a successful targeted mistake rejection", async () => {
    const jobs = module
      .buildAuditJobs([level], [fixture], getValidation)
      .slice(-1);
    const runner = {
      start: async () => {},
      run: async () => {
        throw Object.assign(new Error("Worker crashed"), {
          code: "WORKER_ERROR",
          status: "error",
        });
      },
    };
    const report = await module.runAudit(jobs, runner, {
      yieldToBrowser: async () => {},
    });
    expect(report.failed).toBe(1);
    expect(report.passed).toBe(0);
  });
});
