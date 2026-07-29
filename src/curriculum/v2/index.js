/**
 * The staged version-two registry deliberately stays separate from the live
 * course until the complete catalog can be activated in one transaction.
 * Unit modules are added here explicitly as they are authored.
 */
import unit01Levels from "./units/unit-01-first-commands.js";
import { validations as unit01Validations } from "./validations/unit-01.js";

const UNIT_LEVELS = Object.freeze([unit01Levels]);
const UNIT_VALIDATIONS = Object.freeze([unit01Validations]);

export const levels = Object.freeze(UNIT_LEVELS.flat());
export const validations = Object.freeze(UNIT_VALIDATIONS.flat());

export default Object.freeze({ levels, validations });
