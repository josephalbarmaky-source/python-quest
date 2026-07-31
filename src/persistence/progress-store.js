import { levels as curriculumLevels } from "../curriculum/index.js";
import {
  DEFAULT_SETTINGS,
  FONT_SCALE_VALUES,
  MAX_CODE_BYTES,
  MAX_NOTE_LENGTH,
  MOTION_VALUES,
  SCHEMA_VERSION,
  THEME_VALUES,
  TOTAL_LEVELS,
} from "./defaults.js";
import { migrateProgress } from "./migrations.js";

export const PROGRESS_STORAGE_KEY = "teaching-myself:python-quest:v1";

const REPAIRED_TIMESTAMP = "1970-01-01T00:00:00.000Z";

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isLevelId(value) {
  return Number.isInteger(value) && value >= 1 && value <= TOTAL_LEVELS;
}

function isIsoTimestamp(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/.test(
      value,
    ) &&
    Number.isFinite(Date.parse(value))
  );
}

function normalizeTimestamp(value) {
  return isIsoTimestamp(value) ? value : REPAIRED_TIMESTAMP;
}

function isBoundedCode(value) {
  return (
    typeof value === "string" &&
    new TextEncoder().encode(value).length <= MAX_CODE_BYTES
  );
}

function createDefaults() {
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
  };
}

function repairNotes(rawNotes, highestUnlockedLevelId) {
  if (!isRecord(rawNotes)) {
    return {};
  }

  const notes = {};
  for (const [key, rawNote] of Object.entries(rawNotes)) {
    const levelId = Number(key);
    if (
      !isLevelId(levelId) ||
      levelId > highestUnlockedLevelId ||
      !isRecord(rawNote) ||
      typeof rawNote.text !== "string" ||
      rawNote.text.length > MAX_NOTE_LENGTH
    ) {
      continue;
    }
    notes[levelId] = {
      text: rawNote.text,
      updatedAt: normalizeTimestamp(rawNote.updatedAt),
    };
  }
  return notes;
}

function levelMap(levels) {
  return new Map(levels.map((level) => [level.id, level]));
}

function isProjectLevel(level) {
  return level.kind === "project" || level.kind === "final";
}

function repairedCompletion(rawCompletion, level) {
  if (!isRecord(rawCompletion) || !isBoundedCode(rawCompletion.passingCode)) {
    return null;
  }

  const projectRevision = isProjectLevel(level)
    ? rawCompletion.projectRevision
    : null;
  if (
    isProjectLevel(level) &&
    (!Number.isInteger(projectRevision) || projectRevision < 1)
  ) {
    return null;
  }
  if (
    !isProjectLevel(level) &&
    rawCompletion.projectRevision !== undefined &&
    rawCompletion.projectRevision !== null
  ) {
    return null;
  }

  return {
    passedAt: normalizeTimestamp(rawCompletion.passedAt),
    attemptsAtPass:
      Number.isInteger(rawCompletion.attemptsAtPass) &&
      rawCompletion.attemptsAtPass >= 0
        ? rawCompletion.attemptsAtPass
        : 0,
    hintsUsed:
      Number.isInteger(rawCompletion.hintsUsed) && rawCompletion.hintsUsed >= 0
        ? rawCompletion.hintsUsed
        : 0,
    xpAwarded: level.reward.xp,
    passingCode: rawCompletion.passingCode,
    projectRevision,
  };
}

function repairCompleted(rawCompleted, levelsById) {
  const completed = {};
  let lastCompleted = 0;

  for (let levelId = 1; levelId <= TOTAL_LEVELS; levelId += 1) {
    const level = levelsById.get(levelId);
    const completion = repairedCompletion(rawCompleted?.[levelId], level);
    if (!completion) {
      break;
    }
    completed[levelId] = completion;
    lastCompleted = levelId;
  }

  return { completed, lastCompleted };
}

function repairAttempts(rawAttempts, highestUnlockedLevelId) {
  if (!isRecord(rawAttempts)) {
    return {};
  }

  const attempts = {};
  for (const [key, value] of Object.entries(rawAttempts)) {
    const levelId = Number(key);
    if (
      isLevelId(levelId) &&
      levelId <= highestUnlockedLevelId &&
      Number.isInteger(value) &&
      value >= 0
    ) {
      attempts[levelId] = value;
    }
  }
  return attempts;
}

function repairRevealedHints(rawHints, highestUnlockedLevelId) {
  if (!isRecord(rawHints)) {
    return {};
  }

  const revealedHints = {};
  for (const [key, value] of Object.entries(rawHints)) {
    const levelId = Number(key);
    if (
      isLevelId(levelId) &&
      levelId <= highestUnlockedLevelId &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 3
    ) {
      revealedHints[levelId] = value;
    }
  }
  return revealedHints;
}

function repairProjectSnapshots(completed, levelsById) {
  const snapshots = {};
  for (const [key, completion] of Object.entries(completed)) {
    const levelId = Number(key);
    const level = levelsById.get(levelId);
    if (!isProjectLevel(level)) {
      continue;
    }
    snapshots[levelId] = {
      code: completion.passingCode,
      revision: completion.projectRevision,
      savedAt: completion.passedAt,
    };
  }
  return snapshots;
}

function repairDrafts(
  rawDrafts,
  highestUnlockedLevelId,
  levelsById,
  projectSnapshots,
) {
  if (!isRecord(rawDrafts)) {
    return {};
  }

  const drafts = {};
  for (const [key, rawDraft] of Object.entries(rawDrafts)) {
    const levelId = Number(key);
    const level = levelsById.get(levelId);
    if (
      !isLevelId(levelId) ||
      levelId > highestUnlockedLevelId ||
      !isRecord(rawDraft) ||
      !isBoundedCode(rawDraft.code)
    ) {
      continue;
    }

    let baseSnapshot = null;
    const starter = level.challenge.starter;
    if (starter.kind === "carry-forward" && rawDraft.baseSnapshot !== null) {
      const expectedLevelId = starter.fromLevelId;
      const upstream = projectSnapshots[expectedLevelId];
      const candidate = rawDraft.baseSnapshot;
      const validLineage =
        isRecord(candidate) &&
        candidate.levelId === expectedLevelId &&
        Number.isInteger(candidate.revision) &&
        candidate.revision > 0 &&
        upstream &&
        candidate.revision <= upstream.revision;
      baseSnapshot = validLineage
        ? { levelId: candidate.levelId, revision: candidate.revision }
        : { levelId: expectedLevelId, revision: 0 };
    }

    drafts[levelId] = {
      code: rawDraft.code,
      updatedAt: normalizeTimestamp(rawDraft.updatedAt),
      baseSnapshot,
    };
  }
  return drafts;
}

export function recomputeRewards(completed, levels) {
  const levelsById = levelMap(levels);
  let xp = 0;
  const badges = [];

  for (const key of Object.keys(completed)) {
    const level = levelsById.get(Number(key));
    if (!level) {
      continue;
    }
    xp += level.reward.xp;
    if (level.reward.badgeId) {
      badges.push(level.reward.badgeId);
    }
  }

  return { xp, badges };
}

export function repairProgress(raw, levels) {
  const migrated = migrateProgress(raw);
  if (!migrated || !Array.isArray(levels) || levels.length !== TOTAL_LEVELS) {
    return createDefaults();
  }

  const levelsById = levelMap(levels);
  const { completed, lastCompleted } = repairCompleted(
    migrated.completed,
    levelsById,
  );
  const highestUnlockedLevelId = Math.min(
    TOTAL_LEVELS,
    Math.max(1, lastCompleted + 1),
  );
  const currentLevelId =
    isLevelId(migrated.currentLevelId) &&
    migrated.currentLevelId <= highestUnlockedLevelId
      ? migrated.currentLevelId
      : highestUnlockedLevelId;
  const projectSnapshots = repairProjectSnapshots(completed, levelsById);
  const { xp, badges } = recomputeRewards(completed, levels);

  return {
    schemaVersion: SCHEMA_VERSION,
    onboardingComplete: migrated.onboardingComplete === true,
    currentLevelId,
    highestUnlockedLevelId,
    completed,
    drafts: repairDrafts(
      migrated.drafts,
      highestUnlockedLevelId,
      levelsById,
      projectSnapshots,
    ),
    attempts: repairAttempts(migrated.attempts, highestUnlockedLevelId),
    revealedHints: repairRevealedHints(
      migrated.revealedHints,
      highestUnlockedLevelId,
    ),
    projectSnapshots,
    notes: repairNotes(migrated.notes, highestUnlockedLevelId),
    xp,
    badges,
    settings: {
      motion: MOTION_VALUES.includes(migrated.settings?.motion)
        ? migrated.settings.motion
        : DEFAULT_SETTINGS.motion,
      fontScale: FONT_SCALE_VALUES.includes(migrated.settings?.fontScale)
        ? migrated.settings.fontScale
        : DEFAULT_SETTINGS.fontScale,
      theme: THEME_VALUES.includes(migrated.settings?.theme)
        ? migrated.settings.theme
        : DEFAULT_SETTINGS.theme,
    },
  };
}

export function loadProgress(storage, levels) {
  try {
    const raw = storage?.getItem(PROGRESS_STORAGE_KEY);
    if (raw === null || raw === undefined) {
      return repairProgress(null, levels);
    }
    return repairProgress(JSON.parse(raw), levels);
  } catch {
    return repairProgress(null, levels);
  }
}

export function saveProgress(storage, state) {
  try {
    const canonical = repairProgress(state, curriculumLevels);
    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(canonical));
    return { ok: true };
  } catch (error) {
    return { ok: false, error };
  }
}
