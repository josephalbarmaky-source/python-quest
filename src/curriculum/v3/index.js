import {
  UNITS,
  getLevelKind,
  getLevelReward,
  getUnitForLevel,
  CURRICULUM_VERSION,
} from "../structure.js";
import { freezeDeep } from "./manifest.js";
import { authoredMissions } from "./registry.js";
import { assertCurriculumV3 } from "./schema.js";
import { shelves } from "./shelves.js";
import { symbolsFor, toolsFor } from "./syntax.js";
const OUTPUT_TYPES = ["stdoutExact", "stdoutNumeric"];
const CALL_TYPES = ["callReturn", "callStdout", "classScenario"];
const validationsList = [];

// Practice should never be the task again with the same numbers.
function practiceCaseFor(m) {
  const sample = m.cases.find((c) => c.visibility === "visible");
  const other = m.cases.find((c) => c.visibility === "hidden");
  const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const same =
    equal(sample.inputs, m.practiceCase.inputs) &&
    // Project step 2 differs only in where its first function comes from.
    (m.id === 154 || equal(m.practice.steps ?? m.steps, m.steps));
  return other && same && sample.inputs.length
    ? { ...other, id: "visible", visibility: "visible" }
    : m.practiceCase;
}

// What the learner sees before running: the inputs, the files that matter for
// this exercise, the printed output, and any file the program has to create.
function sampleFor(testCase, steps) {
  const text = steps.join(" ");
  const ownWrites = testCase.assertions.findIndex((a) =>
    CALL_TYPES.includes(a.type),
  );
  const direct =
    ownWrites === -1
      ? testCase.assertions
      : testCase.assertions.slice(0, ownWrites);
  return {
    inputs: testCase.inputs,
    stdout: testCase.assertions.find((a) => OUTPUT_TYPES.includes(a.type))
      .value,
    seedFiles: Object.fromEntries(
      Object.entries(testCase.seedFiles).filter(([path]) =>
        text.includes(path),
      ),
    ),
    outputFiles: Object.fromEntries(
      direct
        .filter(
          (a) =>
            a.type === "fileExact" && testCase.seedFiles[a.path] !== a.value,
        )
        .map((a) => [a.path, a.value]),
    ),
  };
}

const seenFeatures = new Set();
export const levels = freezeDeep(
  authoredMissions.map((m, index) => {
    const introduced = [...new Set(m.sourceFeatures)].filter(
      (feature) => !seenFeatures.has(feature),
    );
    for (const feature of m.sourceFeatures) seenFeatures.add(feature);
    const unit = getUnitForLevel(m.id);
    const taskId = `v3:${m.key}:task`;
    const practiceId = `v3:${m.key}:practice`;
    const learnId = `v3:${m.key}:learn`;
    const imports = m.sourceFeatures.includes("C_IMPORT_MODULE")
      ? ["math"]
      : [];
    if (m.sourceFeatures.includes("C_RANDOM_SEED")) imports.push("random");
    if (m.sourceFeatures.includes("C_IMPORT_FROM_MEAN"))
      imports.push("statistics");
    const practiceCase = practiceCaseFor(m);
    const practiceSteps = m.practice.steps ?? m.steps;
    const policy = {
      // Any program that prints the right output passes. The technique data
      // (sourceFeatures, require) still describes what each mission teaches.
      grading: "output",
      permittedThroughLevel: m.id,
      sourceFeatures: m.sourceFeatures,
      allowedImports: imports,
      fileAccess: m.sourceFeatures.includes("C_WITH_OPEN"),
    };
    for (const [id, cases, require] of [
      [taskId, m.cases, m.require],
      [practiceId, [practiceCase], m.practiceRequire],
      [learnId, [m.teachingCase], []],
    ]) {
      validationsList.push({
        id,
        policy,
        source: { require, forbid: [] },
        cases,
      });
    }
    return {
      id: m.id,
      key: m.key,
      slug: m.slug,
      unitId: unit.id,
      title: m.title,
      objective: m.objective,
      prerequisites: index ? [authoredMissions[index - 1].key] : [],
      kind: getLevelKind(m.id),
      permittedThroughLevel: m.id,
      introducedConcepts: introduced,
      labSource: m.lab,
      lesson: {
        what: m.what,
        symbols: symbolsFor({ ...m, intro: introduced }, unit),
        example: { ...m.example, seedFiles: m.teachingCase.seedFiles },
        validationId: learnId,
      },
      practice: {
        goal: m.practice.goal ?? m.goal,
        steps: practiceSteps,
        starter: m.practice.starter,
        hints: m.hints,
        sample: sampleFor(practiceCase, practiceSteps),
        validationId: practiceId,
      },
      challenge: {
        goal: m.goal,
        steps: m.steps,
        allowedTools: toolsFor(m),
        starter: {
          kind: m.id > 153 ? "carry-forward" : "inline",
          code: m.starter,
          fromLevelId: m.id > 153 ? m.id - 1 : null,
          append:
            m.id > 153
              ? `\n# ${m.title}\n# Keep your functions above. Replace the old test code with the new step.\n`
              : "",
        },
        visibleCaseId: "visible",
        validationId: taskId,
        hints: m.hints,
        feedback: {},
        success: "Correct! Your program works.",
        sample: sampleFor(
          m.cases.find((c) => c.visibility === "visible"),
          m.steps,
        ),
      },
      reward: getLevelReward(m.id),
      estimatedMinutes: getLevelKind(m.id) === "lesson" ? 20 : 35,
    };
  }),
);
export const validations = freezeDeep(validationsList);
export const manifest = freezeDeep({
  version: CURRICULUM_VERSION,
  key: "trailcraft-v3",
  units: UNITS,
  totalMissions: UNITS.at(-1).levelRange.end,
  missionKeys: levels.map((m) => m.key),
  onboarding: {
    title: "Welcome to Trailcraft",
    steps: [
      "Write Python in the editor and select Run.",
      "Read the Example, warm up with Practice, then solve the Task.",
      "Any program that prints the right output passes the Task. Drafts save separately for each tab.",
      "Work for 1–2 hours per week; revisit a mission whenever you need more practice.",
    ],
  },
});

if (import.meta.env?.DEV) {
  assertCurriculumV3({ levels, validations, units: UNITS, shelves, manifest });
}
