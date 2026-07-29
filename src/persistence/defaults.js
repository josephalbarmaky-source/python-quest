// Version 2 records the 89-level course. Version 1 saves are upgraded locally.
export const SCHEMA_VERSION = 2;
export const TOTAL_LEVELS = 89;
export const MAX_CODE_BYTES = 20 * 1024;

export const DEFAULT_SETTINGS = Object.freeze({
  motion: "system",
  fontScale: "normal",
});

export const MOTION_VALUES = Object.freeze(["system", "full", "reduced"]);
export const FONT_SCALE_VALUES = Object.freeze(["normal", "large"]);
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
    xp: 0,
    badges: [],
    settings: { ...DEFAULT_SETTINGS },
    runtime: { status: "idle", progress: null, result: null },
  };
}
