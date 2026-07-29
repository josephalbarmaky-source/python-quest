import { getLevelKind, getLevelReward, getUnitForLevel } from "../structure.js";

export function authoredLevel({
  id,
  title,
  objective,
  introducedConcepts = [],
  what,
  symbols,
  example,
  why,
  brief,
  starter,
  criteria,
  hints,
  success,
  allowedTools = [],
}) {
  const kind = getLevelKind(id);
  return {
    id,
    slug: title
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    unitId: getUnitForLevel(id).id,
    kind,
    title,
    objective,
    permittedThroughLevel: id,
    introducedConcepts,
    lesson: { what, symbols, example, why },
    challenge: {
      brief,
      allowedTools,
      successCriteria: criteria,
      constraints: ["Use the code idea this mission is teaching."],
      starter: { kind: "inline", code: starter, fromLevelId: null, append: "" },
      visibleCaseId: "visible",
      validationId: `level-${String(id).padStart(2, "0")}`,
      hints,
      feedback: {
        "Check your code":
          "Use the named values instead of typing a copied answer.",
      },
      success,
    },
    reward: getLevelReward(id),
    estimatedMinutes: { lesson: 6, checkpoint: 15, project: 12, final: 30 }[
      kind
    ],
  };
}

export function authoredValidation(id, stdout, require = []) {
  return {
    id: `level-${String(id).padStart(2, "0")}`,
    policy: {
      permittedThroughLevel: id,
      allowedImports: [],
      fileAccess: false,
    },
    source: { require, forbid: [] },
    cases: [
      {
        id: "visible",
        visibility: "visible",
        inputs: [],
        seedFiles: {},
        setup: [],
        assertions: [{ type: "stdoutExact", value: stdout }],
      },
    ],
  };
}
