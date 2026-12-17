import { TOTAL_LEVELS } from "./legacy-structure.js";
import { profileFor } from "./concepts.js";
import {
  levels as stagedLevels,
  validations as stagedValidations,
} from "./index.js";

export const levels = Object.freeze([...stagedLevels]);
export const validations = Object.freeze([...stagedValidations]);

const levelsById = new Map(levels.map((level) => [level.id, level]));
const validationsById = new Map(
  validations.map((validation) => [validation.id, validation]),
);

export function getLevel(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > TOTAL_LEVELS) {
    throw new Error(`levelId must be an integer between 1 and ${TOTAL_LEVELS}`);
  }
  const level = levelsById.get(levelId);
  if (!level) {
    throw new Error(`unknown level id ${levelId}`);
  }
  return level;
}

export function getValidation(validationId) {
  if (typeof validationId !== "string" || !validationId.trim()) {
    throw new Error("validationId must be a non-empty string");
  }
  const validation = validationsById.get(validationId);
  if (!validation) {
    throw new Error(`unknown validation id ${validationId}`);
  }
  return validation;
}

export function getConceptProfile(levelId) {
  return profileFor(levelId);
}

export default Object.freeze({
  levels,
  validations,
  getLevel,
  getValidation,
  getConceptProfile,
});
