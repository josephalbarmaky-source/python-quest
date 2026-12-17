import { CURRICULUM_VERSION, TOTAL_LEVELS } from "../curriculum/structure.js";
import { createActivity } from "../state/activity.js";

// Persistence changes independently of lesson content and ordering.
export const SCHEMA_VERSION = 4;
export { CURRICULUM_VERSION, TOTAL_LEVELS };
export const MAX_CODE_BYTES = 20 * 1024;
export const MAX_NOTE_LENGTH = 5000;
export const STAGES = Object.freeze(["learn", "practice", "task"]);
export const PAGES = Object.freeze([
  "home",
  "learn",
  "trail",
  "shelf",
  "notes",
  "mastery",
  "portfolio",
  "settings",
  "archive",
]);

export const DEFAULT_SETTINGS = Object.freeze({
  motion: "system",
  fontScale: "normal",
  theme: "dark",
});

export const MOTION_VALUES = Object.freeze(["system", "full", "reduced"]);
export const FONT_SCALE_VALUES = Object.freeze(["normal", "large"]);
export const THEME_VALUES = Object.freeze(["dark", "light", "decoder"]);
export const RUNTIME_STATUSES = Object.freeze([
  "idle",
  "loading",
  "ready",
  "running",
  "stopping",
  "restarting",
  "failed",
]);

export function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    curriculumVersion: CURRICULUM_VERSION,
    onboardingComplete: false,
    currentLevelId: 1,
    currentPage: "home",
    currentStage: "learn",
    highestUnlockedLevelId: 1,
    completed: {},
    drafts: {},
    practiceDrafts: {},
    attempts: {},
    practiceAttempts: {},
    learningRuns: {},
    revealedHints: {},
    practiceHints: {},
    projectSnapshots: {},
    notes: {},
    activity: createActivity(),
    xp: 0,
    badges: [],
    legacyRewards: { xp: 0, badges: [], sourceCurriculumVersion: null },
    archive: null,
    migration: null,
    settings: { ...DEFAULT_SETTINGS },
    runtime: { status: "idle", progress: null, result: null },
  };
}
