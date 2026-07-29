/**
 * The staged version-two registry deliberately stays separate from the live
 * course until the complete catalog can be activated in one transaction.
 * Unit modules are added here explicitly as they are authored.
 */
import unit01Levels from "./units/unit-01-first-commands.js";
import { validations as unit01Validations } from "./validations/unit-01.js";
import unit02Levels from "./units/unit-02-names-and-messages.js";
import { validations as unit02Validations } from "./validations/unit-02.js";
import unit03Levels from "./units/unit-03-decisions.js";
import unit04Levels from "./units/unit-04-repetition.js";
import unit05Levels from "./units/unit-05-lists.js";
import unit06Levels from "./units/unit-06-dictionaries.js";
import unit07Levels from "./units/unit-07-collection-shapes.js";
import unit08Levels from "./units/unit-08-functions.js";
import unit09Levels from "./units/unit-09-errors-and-safe-values.js";
import unit10Levels from "./units/unit-10-text-files.js";
import unit11Levels from "./units/unit-11-math-and-random.js";
import unit12Levels from "./units/unit-12-selective-imports.js";
import unit13Levels from "./units/unit-13-classes-and-objects.js";
import unit14Levels from "./units/unit-14-methods-and-state.js";
import unit15Levels from "./units/unit-15-final-expedition.js";
import { validations as unit03Validations } from "./validations/unit-03.js";
import { validations as unit04Validations } from "./validations/unit-04.js";
import { validations as unit05Validations } from "./validations/unit-05.js";
import { validations as unit06Validations } from "./validations/unit-06.js";
import { validations as unit07Validations } from "./validations/unit-07.js";
import { validations as unit08Validations } from "./validations/unit-08.js";
import { validations as unit09Validations } from "./validations/unit-09.js";
import { validations as unit10Validations } from "./validations/unit-10.js";
import { validations as unit11Validations } from "./validations/unit-11.js";
import { validations as unit12Validations } from "./validations/unit-12.js";
import { validations as unit13Validations } from "./validations/unit-13.js";
import { validations as unit14Validations } from "./validations/unit-14.js";
import { validations as unit15Validations } from "./validations/unit-15.js";

const UNIT_LEVELS = Object.freeze([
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
  unit11Levels,
  unit12Levels,
  unit13Levels,
  unit14Levels,
  unit15Levels,
]);
const UNIT_VALIDATIONS = Object.freeze([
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
  unit11Validations,
  unit12Validations,
  unit13Validations,
  unit14Validations,
  unit15Validations,
]);

export const levels = Object.freeze(UNIT_LEVELS.flat());
export const validations = Object.freeze(UNIT_VALIDATIONS.flat());

export default Object.freeze({ levels, validations });
