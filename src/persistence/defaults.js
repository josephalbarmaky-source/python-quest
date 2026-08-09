// Version 3 adds local notes and the 100-level Trailcraft course.
export const SCHEMA_VERSION = 3;
export const TOTAL_LEVELS = 100;
export const MAX_CODE_BYTES = 20 * 1024;
export const MAX_NOTE_LENGTH = 5000;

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
    onboardingComplete: false,
    currentLevelId: 1,
    highestUnlockedLevelId: 1,
    completed: {},
    drafts: {},
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    notes: {},
    xp: 0,
    badges: [],
    settings: { ...DEFAULT_SETTINGS },
    runtime: { status: "idle", progress: null, result: null },
  };
}
