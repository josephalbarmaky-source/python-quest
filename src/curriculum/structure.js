const UNIT_DEFINITIONS = [
  {
    id: 1,
    slug: "first-commands",
    title: "First Commands",
    levelRange: { start: 1, end: 6 },
    checkpointLevelId: 6,
    badgeId: "First Signal",
  },
  {
    id: 2,
    slug: "names-and-messages",
    title: "Names and Messages",
    levelRange: { start: 7, end: 12 },
    checkpointLevelId: 12,
    badgeId: "Message Maker",
  },
  {
    id: 3,
    slug: "decisions",
    title: "Decisions",
    levelRange: { start: 13, end: 18 },
    checkpointLevelId: 18,
    badgeId: "Path Chooser",
  },
  {
    id: 4,
    slug: "repetition",
    title: "Repetition",
    levelRange: { start: 19, end: 24 },
    checkpointLevelId: 24,
    badgeId: "Loop Ranger",
  },
  {
    id: 5,
    slug: "lists",
    title: "Lists",
    levelRange: { start: 25, end: 30 },
    checkpointLevelId: 30,
    badgeId: "List Keeper",
  },
  {
    id: 6,
    slug: "dictionaries",
    title: "Dictionaries",
    levelRange: { start: 31, end: 36 },
    checkpointLevelId: 36,
    badgeId: "Dictionary Decoder",
  },
  {
    id: 7,
    slug: "collection-shapes",
    title: "More Collection Shapes",
    levelRange: { start: 37, end: 42 },
    checkpointLevelId: 42,
    badgeId: "Collection Cartographer",
  },
  {
    id: 8,
    slug: "functions",
    title: "Functions",
    levelRange: { start: 43, end: 48 },
    checkpointLevelId: 48,
    badgeId: "Function Smith",
  },
  {
    id: 9,
    slug: "errors-and-safe-values",
    title: "Errors and Safe Values",
    levelRange: { start: 49, end: 54 },
    checkpointLevelId: 54,
    badgeId: "Safe Scripter",
  },
  {
    id: 10,
    slug: "text-files",
    title: "Text Files",
    levelRange: { start: 55, end: 61 },
    checkpointLevelId: 61,
    badgeId: "File Keeper",
  },
  {
    id: 11,
    slug: "math-and-random",
    title: "Math and Random Tools",
    levelRange: { start: 62, end: 67 },
    checkpointLevelId: 67,
    badgeId: "Module Scout",
  },
  {
    id: 12,
    slug: "selective-imports",
    title: "Selective Imports",
    levelRange: { start: 68, end: 72 },
    checkpointLevelId: 72,
    badgeId: "Import Navigator",
  },
  {
    id: 13,
    slug: "classes-and-objects",
    title: "Classes and Objects",
    levelRange: { start: 73, end: 78 },
    checkpointLevelId: 78,
    badgeId: "Object Starter",
  },
  {
    id: 14,
    slug: "methods-and-state",
    title: "Methods and State",
    levelRange: { start: 79, end: 84 },
    checkpointLevelId: 84,
    badgeId: "Object Builder",
  },
  {
    id: 15,
    slug: "final-expedition",
    title: "Final Expedition",
    levelRange: { start: 85, end: 89 },
    checkpointLevelId: 89,
    badgeId: "Python Trailblazer",
  },
  {
    id: 16,
    slug: "applied-data-automation",
    title: "Applied Data & Automation",
    levelRange: { start: 90, end: 100 },
    checkpointLevelId: 100,
    badgeId: "Trail Automator",
  },
];

function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeDeep);
    Object.freeze(value);
  }
  return value;
}

export const UNITS = freezeDeep(UNIT_DEFINITIONS);
export const TOTAL_UNITS = UNITS.length;
export const TOTAL_LEVELS = UNITS.at(-1).levelRange.end;
export const CHECKPOINT_LEVEL_IDS = Object.freeze(
  UNITS.map(({ checkpointLevelId }) => checkpointLevelId),
);

const CHECKPOINT_LEVEL_ID_SET = new Set(CHECKPOINT_LEVEL_IDS);
const LESSON_REWARD = Object.freeze({ xp: 10, badgeId: null });

function assertLevelId(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > TOTAL_LEVELS) {
    throw new RangeError(
      `levelId must be an integer from 1 through ${TOTAL_LEVELS}`,
    );
  }
}

export function getUnitById(unitId) {
  if (!Number.isInteger(unitId)) {
    return undefined;
  }
  return UNITS.find(({ id }) => id === unitId);
}

export function getUnitForLevel(levelId) {
  if (!Number.isInteger(levelId)) {
    return undefined;
  }
  return UNITS.find(
    ({ levelRange }) =>
      levelId >= levelRange.start && levelId <= levelRange.end,
  );
}

export function getLevelKind(levelId) {
  assertLevelId(levelId);
  if (levelId === 89 || levelId === TOTAL_LEVELS) {
    return "final";
  }
  if ((levelId >= 85 && levelId <= 88) || levelId === 99) {
    return "project";
  }
  if (CHECKPOINT_LEVEL_ID_SET.has(levelId)) {
    return "checkpoint";
  }
  return "lesson";
}

export function getLevelReward(levelId) {
  const kind = getLevelKind(levelId);
  if (kind === "final") {
    return Object.freeze({
      xp: 50,
      badgeId: getUnitForLevel(levelId).badgeId,
    });
  }
  if (kind === "checkpoint") {
    return Object.freeze({
      xp: 30,
      badgeId: getUnitForLevel(levelId).badgeId,
    });
  }
  return LESSON_REWARD;
}
