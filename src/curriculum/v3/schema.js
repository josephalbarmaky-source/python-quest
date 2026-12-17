import { hasSyntax } from "./syntax.js";

const KNOWN_IMPORTS = Object.freeze(["math", "random", "statistics"]);

// A mission that uses one of these must be allowed to import its module.
const IMPORT_FEATURE_REQUIREMENTS = Object.freeze([
  { feature: "C_MATH_SQRT", module: "math" },
  { feature: "C_MATH_CEIL", module: "math" },
  { feature: "C_RANDOM_RANDINT", module: "random" },
  { feature: "C_IMPORT_FROM_MEAN", module: "statistics" },
]);

// Python only accepts the same quote character inside an f-string from 3.12.
const NESTED_F_STRING_QUOTE = /f"[^"]*\["/;

function walkStrings(value, visit) {
  if (typeof value === "string") {
    visit(value);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const item of Array.isArray(value) ? value : Object.values(value)) {
    walkStrings(item, visit);
  }
}

/**
 * Validate the projected v3 curriculum. Returns a list of human-readable
 * problems; an empty list means the curriculum satisfies every invariant.
 */
export function validateCurriculumV3({
  levels,
  validations,
  units,
  shelves,
  manifest,
}) {
  const errors = [];
  const push = (message) => errors.push(message);
  if (!Array.isArray(levels) || !Array.isArray(validations)) {
    return ["levels and validations must be arrays"];
  }
  if (!Array.isArray(units) || units.length === 0) {
    return ["units must be a non-empty array"];
  }

  const total = units.at(-1)?.levelRange?.end;
  if (manifest?.totalMissions !== total)
    push(`manifest.totalMissions ${manifest?.totalMissions} != ${total}`);
  if (levels.length !== total)
    push(`expected ${total} levels, found ${levels.length}`);

  const keys = new Set();
  const validationById = new Map(validations.map((v) => [v.id, v]));
  const unitFor = (id) =>
    units.find((u) => id >= u.levelRange.start && id <= u.levelRange.end);

  levels.forEach((level, index) => {
    const where = `level ${index + 1} (${level.key ?? "no key"})`;
    if (level.id !== index + 1) push(`${where} is out of order`);
    if (keys.has(level.key)) push(`${where} has a duplicate key`);
    keys.add(level.key);
    const unit = unitFor(level.id);
    if (!unit) push(`${where} is outside every unit`);
    else if (level.unitId !== unit.id) push(`${where} has the wrong unitId`);
    for (const stage of ["lesson", "practice", "challenge"]) {
      if (!level[stage]) push(`${where} is missing ${stage}`);
      else if (!validationById.has(level[stage].validationId))
        push(`${where} has an unknown ${stage} validation`);
    }
    const task = validationById.get(level.challenge?.validationId);
    if (task) {
      if (task.policy.permittedThroughLevel !== level.id)
        push(`${where} policy ceiling does not match its level`);
      const hidden = task.cases.some((c) => c.visibility === "hidden");
      if ((task.source?.require?.length ?? 0) === 0 && !hidden)
        push(
          `${where} can be passed by copied output (no source check, no hidden case)`,
        );
    }
    walkStrings(level, (text) => {
      if (NESTED_F_STRING_QUOTE.test(text))
        push(`${where} uses a nested same-quote f-string`);
    });
  });

  if (validations.length !== levels.length * 3)
    push(
      `expected ${levels.length * 3} validations, found ${validations.length}`,
    );

  for (const unit of units) {
    if (!shelves?.[unit.slug]) push(`unit ${unit.slug} has no Study Shelf`);
  }

  for (const validation of validations) {
    const policy = validation.policy;
    if (!policy) {
      push(`${validation.id} has no policy`);
      continue;
    }
    if (!Number.isInteger(policy.permittedThroughLevel))
      push(`${validation.id} has no integer level ceiling`);
    if (
      !Array.isArray(policy.sourceFeatures) ||
      policy.sourceFeatures.length === 0
    )
      push(`${validation.id} has no source features`);
    for (const feature of policy.sourceFeatures ?? []) {
      if (!hasSyntax(feature))
        push(
          `${validation.id} uses ${feature} with no learner-facing syntax entry`,
        );
    }
    for (const { feature, module } of IMPORT_FEATURE_REQUIREMENTS) {
      if (
        policy.sourceFeatures?.includes(feature) &&
        !policy.allowedImports?.includes(module)
      )
        push(`${validation.id} uses ${feature} without importing ${module}`);
    }
    for (const module of policy.allowedImports ?? []) {
      if (!KNOWN_IMPORTS.includes(module))
        push(`${validation.id} allows an unknown import ${module}`);
    }
    if (policy.fileAccess && !policy.sourceFeatures?.includes("C_WITH_OPEN"))
      push(`${validation.id} has file access without C_WITH_OPEN`);
  }

  if (manifest?.missionKeys?.length !== levels.length)
    push("manifest.missionKeys does not match the level count");

  return errors;
}

export function assertCurriculumV3(curriculum) {
  const errors = validateCurriculumV3(curriculum);
  if (errors.length) {
    throw new Error(
      `Invalid Trailcraft v3 curriculum:\n- ${errors.join("\n- ")}`,
    );
  }
}
