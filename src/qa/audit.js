const ARTIFACTS = [
  "teaching",
  "practice",
  "practice-starter",
  "reference",
  "alternative",
  "mistake",
];

export function buildAuditJobs(levels, fixtures, getValidation) {
  const byKey = new Map(fixtures.map((fixture) => [fixture.key, fixture]));
  return levels.flatMap((level) => {
    const fixture = byKey.get(level.key);
    if (!fixture || fixture.levelId !== level.id) {
      throw new Error(`Missing or mismatched fixture for ${level.key}`);
    }
    return ARTIFACTS.map((kind) => {
      const code =
        kind === "practice-starter" ? level.practice.starter : fixture[kind];
      if (typeof code !== "string" || !code.trim()) {
        throw new Error(`Missing ${kind} artifact for ${level.key}`);
      }
      const stage =
        kind === "teaching"
          ? "learn"
          : kind === "practice" || kind === "practice-starter"
            ? "practice"
            : "task";
      const validationId =
        stage === "learn"
          ? level.lesson.validationId
          : stage === "practice"
            ? level.practice.validationId
            : level.challenge.validationId;
      return {
        id: `${level.key}:${kind}`,
        kind,
        stage,
        level,
        validation: getValidation(validationId),
        code,
        expected:
          kind === "mistake" || kind === "practice-starter"
            ? { rejected: true }
            : { status: "passed" },
        explanation: kind === "mistake" ? fixture.mistakeReason : "",
      };
    });
  });
}

export function buildShelfJobs(levels, units, getValidation) {
  return units.flatMap((unit) => {
    const level = levels.filter((lesson) => lesson.unitId === unit.id).at(-1);
    if (!level) return [];
    return (unit.shelf?.examples ?? []).map((example, index) => {
      const id = `shelf:${unit.slug ?? unit.id}:${index + 1}`;
      if (
        typeof example.code !== "string" ||
        typeof example.stdout !== "string"
      )
        throw new Error(
          `Missing runnable example or expected output for ${id}`,
        );
      return {
        id,
        kind: "shelf",
        stage: "shelf",
        level,
        code: example.code,
        expected: { status: "passed" },
        validation: {
          id,
          policy: getValidation(level.challenge.validationId).policy,
          source: { require: [], forbid: [] },
          cases: [
            {
              id: "visible",
              visibility: "visible",
              inputs: example.inputs ?? [],
              seedFiles: example.seedFiles ?? {},
              setup: [],
              assertions: [
                { type: "stdoutExact", value: example.stdout },
                {
                  type: "inputsConsumed",
                  count: (example.inputs ?? []).length,
                },
              ],
            },
          ],
        },
      };
    });
  });
}

function matchesExpected(result, expected) {
  if (expected.rejected) {
    return (
      ["failed", "error"].includes(result.status) &&
      typeof result.grading?.failureCode === "string" &&
      result.grading?.failureCode !== "harness_error"
    );
  }
  return (
    (!expected.status || result.status === expected.status) &&
    (!expected.failureCode ||
      result.grading?.failureCode === expected.failureCode) &&
    (!expected.errorCode || result.errorCode === expected.errorCode) &&
    (!expected.errorType || result.visible?.error?.type === expected.errorType)
  );
}

export async function runAudit(
  jobs,
  runner,
  {
    onProgress = () => {},
    isCancelled = () => false,
    yieldToBrowser = () => new Promise((resolve) => setTimeout(resolve, 0)),
  } = {},
) {
  const startedAt = new Date().toISOString();
  const report = {
    schemaVersion: 1,
    startedAt,
    finishedAt: null,
    total: jobs.length,
    completed: 0,
    passed: 0,
    failed: 0,
    cancelled: false,
    results: [],
  };
  for (const job of jobs) {
    if (isCancelled()) break;
    const started = performance.now();
    let result;
    let controlTimer;
    try {
      await runner.start();
      if (isCancelled()) break;
      const running = runner.run({
        level: job.level,
        validation: job.validation,
        code: job.code,
        ...(job.previewInputs ? { previewInputs: job.previewInputs } : {}),
      });
      if (job.control === "stop")
        controlTimer = setTimeout(() => runner.stop(), 100);
      if (job.control === "reset")
        controlTimer = setTimeout(() => runner.reset().catch(() => {}), 100);
      result = await running;
    } catch (error) {
      result = {
        status: error.status ?? "error",
        errorCode: error.code ?? "UNKNOWN",
        message: error.message,
      };
    } finally {
      clearTimeout(controlTimer);
    }
    if (isCancelled()) break;
    const entry = {
      id: job.id,
      levelId: job.level.id,
      key: job.level.key ?? null,
      kind: job.kind,
      stage: job.stage ?? null,
      expected: job.expected,
      passed: matchesExpected(result, job.expected),
      durationMs: Math.round(performance.now() - started),
      result,
    };
    report.results.push(entry);
    report.completed += 1;
    report[entry.passed ? "passed" : "failed"] += 1;
    onProgress({ ...report, current: entry });
    await yieldToBrowser();
  }
  report.cancelled = isCancelled();
  report.finishedAt = new Date().toISOString();
  return report;
}
