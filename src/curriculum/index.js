import {
  normalizeLevel,
  normalizeValidation,
  validateCurriculum,
} from "./schema.js";
import { profileFor } from "./concepts.js";

import unit01Levels from "./units/unit-01-base-camp.js";
import unit02Levels from "./units/unit-02-forked-path.js";
import unit03Levels from "./units/unit-03-looping-trail.js";
import unit04Levels from "./units/unit-04-supply-pack.js";
import unit05Levels from "./units/unit-05-map-room.js";
import unit06Levels from "./units/unit-06-function-forge.js";
import unit07Levels from "./units/unit-07-safety-cabin.js";
import unit08Levels from "./units/unit-08-module-observatory.js";
import unit09Levels from "./units/unit-09-workshop.js";
import unit10Levels from "./units/unit-10-final-expedition.js";

import { validations as unit01Validations } from "./validations/unit-01.js";
import { validations as unit02Validations } from "./validations/unit-02.js";
import { validations as unit03Validations } from "./validations/unit-03.js";
import { validations as unit04Validations } from "./validations/unit-04.js";
import { validations as unit05Validations } from "./validations/unit-05.js";
import { validations as unit06Validations } from "./validations/unit-06.js";
import { validations as unit07Validations } from "./validations/unit-07.js";
import { validations as unit08Validations } from "./validations/unit-08.js";
import { validations as unit09Validations } from "./validations/unit-09.js";
import { validations as unit10Validations } from "./validations/unit-10.js";

function normalizeEntries(rawEntries, normalizer, getLabel) {
  const normalized = [];
  const errors = [];

  rawEntries.forEach((entry, index) => {
    try {
      normalized.push(normalizer(entry));
    } catch (error) {
      errors.push(`${getLabel(entry, index)}: ${error.message}`);
    }
  });

  return { normalized, errors };
}

const UNIT_LEVELS = [
  unit01Levels,
  unit02Levels,
  unit03Levels,
  unit04Levels,
  unit05Levels,
  unit06Levels,
  unit07Levels,
  unit08Levels,
  unit09Levels,
  unit10Levels,
];

const UNIT_VALIDATIONS = [
  unit01Validations,
  unit02Validations,
  unit03Validations,
  unit04Validations,
  unit05Validations,
  unit06Validations,
  unit07Validations,
  unit08Validations,
  unit09Validations,
  unit10Validations,
];

const rawLevels = UNIT_LEVELS.flat();
const rawValidations = UNIT_VALIDATIONS.flat();

const { normalized: normalizedLevels, errors: levelErrors } = normalizeEntries(
  rawLevels,
  normalizeLevel,
  (_level, index) => `level index ${index + 1}`,
);

const { normalized: normalizedValidations, errors: validationErrors } =
  normalizeEntries(rawValidations, normalizeValidation, (validation, index) => {
    const label = validation?.id ?? `index ${index + 1}`;
    return `validation ${label}`;
  });

const errors = [...levelErrors, ...validationErrors];

if (errors.length === 0) {
  const { ok, errors: curriculumErrors } = validateCurriculum(
    normalizedLevels,
    normalizedValidations,
    {
      requireContiguous: true,
      requireAllLevels: true,
    },
  );
  if (!ok) {
    errors.push(...curriculumErrors);
  }
}

const shouldThrowOnInvalid =
  import.meta.env?.DEV ||
  import.meta.env?.MODE === "test" ||
  (typeof process !== "undefined" && process.env?.NODE_ENV === "test");

if (shouldThrowOnInvalid && errors.length > 0) {
  throw new Error(`curriculum index invalid:\n${errors.join("\n")}`);
}

const levelsById = new Map();
for (const level of normalizedLevels) {
  if (!levelsById.has(level.id)) {
    levelsById.set(level.id, level);
  }
}

const validationsById = new Map();
for (const validation of normalizedValidations) {
  if (!validationsById.has(validation.id)) {
    validationsById.set(validation.id, validation);
  }
}

export const levels = Object.freeze([...normalizedLevels]);
export const validations = Object.freeze([...normalizedValidations]);

export function getLevel(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > 50) {
    throw new Error("levelId must be an integer between 1 and 50");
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

export default {
  levels,
  validations,
  getLevel,
  getValidation,
  getConceptProfile,
};
