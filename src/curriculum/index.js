import { levels, validations, manifest } from "./v3/index.js";
export { levels, validations, manifest };
const levelsById = new Map(levels.map((level) => [level.id, level]));
const levelsByKey = new Map(levels.map((level) => [level.key, level]));
const validationsById = new Map(
  validations.map((validation) => [validation.id, validation]),
);
export function getLevel(id) {
  const level =
    typeof id === "string" ? levelsByKey.get(id) : levelsById.get(id);
  if (!level) throw new Error(`unknown level id or key ${id}`);
  return level;
}
export function getValidation(id) {
  if (typeof id !== "string" || !id.trim())
    throw new Error("validationId must be a non-empty string");
  const validation = validationsById.get(id);
  if (!validation) throw new Error(`unknown validation id ${id}`);
  return validation;
}
export function getConceptProfile(id) {
  const level = getLevel(id);
  return Object.freeze({
    levelId: level.id,
    sourceFeatures: getValidation(level.challenge.validationId).policy
      .sourceFeatures,
  });
}
export default Object.freeze({
  levels,
  validations,
  manifest,
  getLevel,
  getValidation,
  getConceptProfile,
});
