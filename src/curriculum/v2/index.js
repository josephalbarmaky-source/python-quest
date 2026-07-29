/**
 * The staged version-two registry deliberately stays separate from the live
 * course until the complete catalog can be activated in one transaction.
 * Unit modules are added here explicitly as they are authored.
 */
import unit01Levels from "./units/unit-01-first-commands.js";
import { validations as unit01Validations } from "./validations/unit-01.js";
import unit02Levels from "./units/unit-02-names-and-messages.js";
import { validations as unit02Validations } from "./validations/unit-02.js";

const UNIT_LEVELS = Object.freeze([unit01Levels, unit02Levels]);
const UNIT_VALIDATIONS = Object.freeze([unit01Validations, unit02Validations]);

export const levels = Object.freeze(UNIT_LEVELS.flat());
export const validations = Object.freeze(UNIT_VALIDATIONS.flat());

export default Object.freeze({ levels, validations });
