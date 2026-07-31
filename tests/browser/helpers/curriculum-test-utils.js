import { SCHEMA_VERSION } from "../../../src/persistence/defaults.js";
import { levels } from "../../../src/curriculum/index.js";

export const FIXED_TIME = "2026-07-28T10:00:00.000Z";

function isProjectLevel(level) {
  return level.kind === "project" || level.kind === "final";
}

const LEVEL_BY_ID = new Map(levels.map((level) => [level.id, level]));

function canonicalResult(level, referenceSolutions) {
  return referenceSolutions.get(level.id) ?? level.challenge.starter.code;
}

export function resolveStarterCode(
  level,
  referenceSolutions = new Map(),
  seenLevelIds = new Set(),
) {
  const starter = level?.challenge?.starter;
  if (!starter) {
    return "";
  }
  if (starter.kind === "inline") {
    return starter.code;
  }
  if (starter.kind !== "carry-forward") {
    return starter.code;
  }

  const fromLevelId = starter.fromLevelId;
  if (!Number.isInteger(fromLevelId) || seenLevelIds.has(fromLevelId)) {
    return `${starter.code}${starter.append}`;
  }

  if (referenceSolutions.has(fromLevelId)) {
    return `${referenceSolutions.get(fromLevelId)}${starter.append}`;
  }

  const fromLevel = LEVEL_BY_ID.get(fromLevelId);
  if (!fromLevel) {
    return `${starter.code}${starter.append}`;
  }

  const upstreamCode = resolveStarterCode(
    fromLevel,
    referenceSolutions,
    new Set(seenLevelIds).add(fromLevelId),
  );
  return `${upstreamCode}${starter.append}`;
}

const EXAMPLE_INPUTS = Object.freeze({
  11: ["east"],
  12: ["Ari"],
  13: ["7"],
  14: ["green"],
  15: ["15"],
  16: ["yes"],
  17: ["15"],
  18: ["Noa", "3"],
});

const EXAMPLE_SEED_FILES = Object.freeze({});

export function buildProgressThrough(levelId, referenceSolutions = new Map()) {
  const highestUnlockedLevelId = Math.min(Math.max(levelId, 1), levels.length);
  const completed = {};
  const projectSnapshots = {};

  let xp = 0;
  const badges = [];
  for (const level of levels.slice(0, highestUnlockedLevelId - 1)) {
    const passingCode = canonicalResult(level, referenceSolutions);
    const completion = {
      passedAt: FIXED_TIME,
      attemptsAtPass: 1,
      hintsUsed: 0,
      xpAwarded: level.reward.xp,
      passingCode,
    };
    if (isProjectLevel(level)) {
      completion.projectRevision = 1;
      projectSnapshots[level.id] = {
        code: passingCode,
        revision: 1,
        savedAt: FIXED_TIME,
      };
    }
    completed[level.id] = completion;
    xp += level.reward.xp;
    if (level.reward.badgeId) {
      badges.push(level.reward.badgeId);
    }
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    onboardingComplete: true,
    currentLevelId: highestUnlockedLevelId,
    highestUnlockedLevelId,
    completed,
    drafts: {},
    attempts: {},
    revealedHints: {},
    projectSnapshots,
    notes: {},
    xp,
    badges,
    settings: { motion: "system", fontScale: "normal" },
  };
}

export function normalizeStdout(value) {
  return (value ?? "").replace(/\r\n/g, "\n");
}

export function failureSummary(
  level,
  status,
  kind,
  caseName,
  failureCode,
  message = null,
) {
  return `${level.id}/${level.slug} ${kind} ${caseName}: status=${status}, failureCode=${failureCode ?? "-"}, message=${message || "-"}`;
}

export function primaryFailureCode(result) {
  const failureCode =
    result?.grading?.feedbackKey ?? result?.grading?.failureCode ?? null;
  if (failureCode) {
    return failureCode;
  }

  const thrownCode = result?.thrown?.code;
  if (thrownCode === "TIMEOUT") {
    return "timeout";
  }
  if (thrownCode === "STOPPED") {
    return "stopped";
  }
  if (typeof thrownCode === "string") {
    return thrownCode.toLowerCase();
  }

  return result?.message ?? "unknown";
}

export async function runCodeWithPolicy(
  page,
  {
    levelId,
    code,
    sourceRequirements = false,
    visibleOnly = false,
    forExample = false,
  } = {},
) {
  return page.evaluate(
    async ({
      requestedLevelId,
      requestedCode,
      useSourceRequirements,
      visibleOnlyRequested,
      useExampleValidation,
      exampleInputsByLevel = {},
      exampleSeedFilesByLevel = {},
    }) => {
      const initialize = async () => {
        if (globalThis.__pythonQuestCurriculumPolicyClient) {
          return globalThis.__pythonQuestCurriculumPolicyClient;
        }
        const { createRunnerClient } =
          await import("/src/runtime/runner-client.js");
        const client = createRunnerClient({
          indexURL: new URL("/assets/pyodide/", globalThis.location.origin)
            .href,
          onProgress: () => {},
        });
        await client.start();
        globalThis.__pythonQuestCurriculumPolicyClient = client;
        return client;
      };

      const { getValidation, getLevel } =
        await import("/src/curriculum/index.js");
      const level = structuredClone(getLevel(requestedLevelId));
      const sourceValidation = structuredClone(
        getValidation(level.challenge.validationId),
      );
      const normalizeStdout = (value = "") =>
        String(value).replace(/\r\n/g, "\n");
      const buildExampleValidation = (levelArg, validation) => {
        const exampleStdout = normalizeStdout(
          levelArg?.lesson?.example?.stdout ?? "",
        );
        const explicitInputs = exampleInputsByLevel[levelArg?.id];
        const authoredInputs = validation.cases.find(
          (testCase) => testCase.visibility === "visible",
        )?.inputs;
        const inheritedInputs = Array.isArray(explicitInputs)
          ? explicitInputs
          : Array.isArray(authoredInputs)
            ? authoredInputs
            : [];
        const explicitSeedFiles = exampleSeedFilesByLevel[levelArg?.id];
        const inheritedSeedFiles = explicitSeedFiles
          ? structuredClone(explicitSeedFiles)
          : {};
        return {
          id: `${validation.id}-example`,
          policy: structuredClone(validation.policy),
          source: { require: [], forbid: [] },
          cases: [
            {
              id: "visible",
              visibility: "visible",
              inputs: inheritedInputs,
              seedFiles: inheritedSeedFiles,
              setup: [],
              assertions: [
                {
                  type: "inputsConsumed",
                  count: inheritedInputs.length,
                },
                {
                  type: "stdoutExact",
                  value: exampleStdout,
                },
              ],
            },
          ],
        };
      };
      const validation = useExampleValidation
        ? buildExampleValidation(level, sourceValidation)
        : sourceValidation;
      if (!useSourceRequirements) {
        validation.source = { require: [], forbid: [] };
      }
      if (visibleOnlyRequested) {
        validation.cases = validation.cases.filter(
          (candidate) => candidate.visibility === "visible",
        );
      }

      try {
        const client = await initialize();
        return await client.run({ level, validation, code: requestedCode });
      } catch (error) {
        return {
          thrown: {
            name: error.name,
            code: error.code ?? null,
            status: error.status ?? null,
            message: error.message,
          },
        };
      }
    },
    {
      requestedLevelId: levelId,
      requestedCode: code,
      useSourceRequirements: sourceRequirements,
      visibleOnlyRequested: visibleOnly,
      useExampleValidation: forExample,
      exampleInputsByLevel: EXAMPLE_INPUTS,
      exampleSeedFilesByLevel: EXAMPLE_SEED_FILES,
    },
  );
}
