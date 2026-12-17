import { CURRICULUM_VERSION, UNIT_PLAN, freezeDeep } from "./v3/manifest.js";
import { shelves } from "./v3/shelves.js";
export { CURRICULUM_VERSION };
let start = 1;
export const UNITS = freezeDeep(
  UNIT_PLAN.map(([slug, title, count, badgeId], index) => {
    const unit = {
      id: index + 1,
      slug,
      title,
      levelRange: { start, end: start + count - 1 },
      checkpointLevelId: start + count - 1,
      badgeId,
      shelf: shelves[slug],
    };
    start += count;
    return unit;
  }),
);
export const TOTAL_UNITS = UNITS.length;
export const TOTAL_LEVELS = UNITS.at(-1).levelRange.end;
export const CHECKPOINT_LEVEL_IDS = Object.freeze(
  UNITS.map((unit) => unit.checkpointLevelId),
);
export function getUnitById(unitId) {
  return UNITS.find((unit) => unit.id === unitId);
}
export function getUnitForLevel(levelId) {
  return UNITS.find(
    (unit) =>
      Number.isInteger(levelId) &&
      levelId >= unit.levelRange.start &&
      levelId <= unit.levelRange.end,
  );
}
export function getLevelKind(levelId) {
  if (!getUnitForLevel(levelId))
    throw new RangeError(
      `levelId must be an integer from 1 through ${TOTAL_LEVELS}`,
    );
  if (levelId === TOTAL_LEVELS) return "final";
  if (levelId >= 153) return "project";
  return CHECKPOINT_LEVEL_IDS.includes(levelId) ? "checkpoint" : "lesson";
}
export function getLevelReward(levelId) {
  const kind = getLevelKind(levelId);
  return Object.freeze({
    xp: kind === "final" ? 50 : kind === "checkpoint" ? 30 : 10,
    badgeId: ["final", "checkpoint"].includes(kind)
      ? getUnitForLevel(levelId).badgeId
      : null,
  });
}
