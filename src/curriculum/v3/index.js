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
const validationsList = [];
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
    const policy = {
      permittedThroughLevel: m.id,
      sourceFeatures: m.sourceFeatures,
      allowedImports: imports,
      fileAccess: m.sourceFeatures.includes("C_WITH_OPEN"),
    };
    for (const [id, cases, require] of [
      [taskId, m.cases, m.require],
      [practiceId, [m.practiceCase], m.practiceRequire],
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
        why: `You can now ${m.objective.charAt(0).toLowerCase() + m.objective.slice(1)} Use the same steps with another set of values to check that the idea transfers.`,
        validationId: learnId,
      },
      practice: { ...m.practice, validationId: practiceId },
      challenge: {
        brief: m.task,
        allowedTools: toolsFor(m),
        successCriteria: m.criteria,
        constraints: [
          "Use the techniques taught so far. Input prompts are optional and are not graded.",
        ],
        starter: {
          kind: m.id > 153 ? "carry-forward" : "inline",
          code: m.starter,
          fromLevelId: m.id > 153 ? m.id - 1 : null,
          append:
            m.id > 153
              ? `\n# ${m.title}\n# Keep existing helper definitions. Replace the previous demonstration section.\n# ${m.objective}\n`
              : "",
        },
        visibleCaseId: "visible",
        validationId: taskId,
        hints: m.hints,
        feedback: {
          "Check your code":
            "Compare the required calculation and sample output. Try a different input to check your reasoning.",
        },
        success: `${m.title} complete`,
        samples: m.cases
          .filter((c) => c.visibility === "visible")
          .map((c) => ({
            inputs: c.inputs,
            stdout: c.assertions.find((assertion) =>
              ["stdoutExact", "stdoutNumeric"].includes(assertion.type),
            ).value,
            seedFiles: c.seedFiles,
          })),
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
      "Start with Learn, complete Practice, then solve Your task.",
      "Only passing Your task earns completion. Drafts save separately for each stage.",
      "Work for 1–2 hours per week; revisit a mission whenever you need more practice.",
    ],
  },
});

if (import.meta.env?.DEV) {
  assertCurriculumV3({ levels, validations, units: UNITS, shelves, manifest });
}
