export const CURRICULUM_VERSION = 3;
export const UNIT_PLAN = [
  ["variables-input", "Variables and Input", 5, "First Calculations"],
  ["expressions", "Data and Expressions", 5, "Expression Explorer"],
  ["numeric-calculations", "Numeric Calculations", 8, "Numeric Navigator"],
  ["foundations", "Foundations Practice", 6, "Careful Thinker"],
  ["comparisons", "Comparisons and Logic", 7, "Logic Lens"],
  ["decisions", "Decisions", 9, "Path Chooser"],
  ["while-loops", "While Loops", 8, "Loop Keeper"],
  ["for-loops", "For Loops and Ranges", 8, "Range Ranger"],
  ["lists", "Lists", 10, "List Keeper"],
  ["text", "Working with Text", 8, "Text Crafter"],
  ["functions", "Functions", 12, "Function Builder"],
  ["records", "Dictionaries and Records", 10, "Record Keeper"],
  ["tuples-sets", "Tuples and Sets", 6, "Collection Scout"],
  ["safe-input", "Errors and Safe Input", 8, "Careful Reader"],
  ["files", "Text Files", 10, "File Keeper"],
  ["modules", "Useful Modules", 6, "Module Scout"],
  ["classes", "Basic Classes", 12, "Object Builder"],
  ["automation", "Practical Data Automation", 14, "Trail Automator"],
  ["project", "Final Practical Project", 8, "Python Trailblazer"],
];
export function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeDeep);
    Object.freeze(value);
  }
  return value;
}
