import { levels as curriculumLevels } from "../curriculum/index.js";
import { canAccessLevel, nextRequiredLevelId } from "../state/access.js";
import { repairActivity } from "../state/activity.js";
import {
  CURRICULUM_VERSION,
  DEFAULT_SETTINGS,
  FONT_SCALE_VALUES,
  MAX_NOTE_LENGTH,
  MOTION_VALUES,
  PAGES,
  SCHEMA_VERSION,
  STAGES,
  THEME_VALUES,
  createDefaultState,
} from "./defaults.js";
import {
  isBoundedCode,
  isLegacyProgress,
  isRecord,
  migrateProgress,
  nonnegativeInteger,
  repairLegacyArchive,
} from "./migrations.js";
import { LEGACY_COMPLETION_EQUIVALENCES } from "./legacy-map.js";

export const PROGRESS_STORAGE_KEY = "teaching-myself:python-quest:v1";
export const LEGACY_BACKUP_STORAGE_KEY = `${PROGRESS_STORAGE_KEY}:legacy-original`;
// Keep the save well inside the usual 5 MB localStorage quota. Drafts are
// recoverable work, but a completed mission already stores its passing code.
export const DRAFT_STORAGE_BUDGET_BYTES = 1_500_000;
const REPAIRED_TIMESTAMP = "1970-01-01T00:00:00.000Z";
export const RECORD_FIELDS = [
  "completed",
  "drafts",
  "practiceDrafts",
  "attempts",
  "practiceAttempts",
  "learningRuns",
  "revealedHints",
  "practiceHints",
  "projectSnapshots",
  "notes",
];

function timestamp(value) {
  return typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/.test(
      value,
    ) &&
    Number.isFinite(Date.parse(value))
    ? value
    : REPAIRED_TIMESTAMP;
}
function defaults() {
  const persistent = createDefaultState();
  delete persistent.runtime;
  return persistent;
}
function isProject(level) {
  return level.kind === "project" || level.kind === "final";
}
function levelLookup(levels) {
  return new Map(
    levels.flatMap((level) => [
      [String(level.id), level],
      [level.key ?? String(level.id), level],
    ]),
  );
}
function repairRecords(raw, lookup, repair) {
  if (!isRecord(raw)) return {};
  const result = {};
  for (const [key, value] of Object.entries(raw)) {
    const level = lookup.get(key);
    if (!level) continue;
    const repaired = repair(value, level);
    if (repaired !== null) result[level.id] = repaired;
  }
  return result;
}
function repairCompletion(raw, level) {
  if (!isRecord(raw) || !isBoundedCode(raw.passingCode)) return null;
  const revision = isProject(level)
    ? nonnegativeInteger(raw.projectRevision)
    : null;
  if (isProject(level) && !revision) return null;
  if (
    !isProject(level) &&
    raw.projectRevision !== null &&
    raw.projectRevision !== undefined
  )
    return null;
  const imported =
    raw.importedFrom?.curriculumVersion === "legacy-100" &&
    Number.isInteger(raw.importedFrom?.levelId) &&
    LEGACY_COMPLETION_EQUIVALENCES[raw.importedFrom.levelId] === level.key;
  if (raw.importedFrom && !imported) return null;
  return {
    passedAt: timestamp(raw.passedAt),
    attemptsAtPass: nonnegativeInteger(raw.attemptsAtPass),
    hintsUsed: Math.min(3, nonnegativeInteger(raw.hintsUsed)),
    xpAwarded: imported ? 0 : level.reward.xp,
    passingCode: raw.passingCode,
    projectRevision: revision,
    ...(imported
      ? {
          importedFrom: {
            curriculumVersion: "legacy-100",
            levelId: raw.importedFrom.levelId,
          },
        }
      : {}),
  };
}
function repairDraft(raw, level, snapshots, lookup, practice = false) {
  if (!isRecord(raw) || !isBoundedCode(raw.code)) return null;
  let baseSnapshot = null;
  const starter = level.challenge.starter;
  if (
    !practice &&
    starter.kind === "carry-forward" &&
    raw.baseSnapshot !== null
  ) {
    const expectedLevelId = starter.fromLevelId;
    const upstream = snapshots[expectedLevelId];
    const candidate = raw.baseSnapshot;
    const candidateLevelId = candidate?.lessonKey
      ? lookup.get(candidate.lessonKey)?.id
      : candidate?.levelId;
    const valid =
      isRecord(candidate) &&
      candidateLevelId === expectedLevelId &&
      Number.isInteger(candidate.revision) &&
      candidate.revision > 0 &&
      upstream &&
      candidate.revision <= upstream.revision;
    baseSnapshot = {
      levelId: expectedLevelId,
      revision: valid ? candidate.revision : 0,
    };
  }
  return { code: raw.code, updatedAt: timestamp(raw.updatedAt), baseSnapshot };
}
function repairLegacyRewards(raw) {
  return {
    xp: nonnegativeInteger(raw?.xp),
    badges: [
      ...new Set(
        (Array.isArray(raw?.badges) ? raw.badges : []).filter(
          (badge) => typeof badge === "string" && badge.length <= 100,
        ),
      ),
    ],
    sourceCurriculumVersion: [
      "legacy-100",
      "legacy-schema-1",
      "legacy-schema-2",
    ].includes(raw?.sourceCurriculumVersion)
      ? raw.sourceCurriculumVersion
      : null,
  };
}

export function recomputeRewards(completed, levels) {
  const lookup = levelLookup(levels);
  let xp = 0;
  const badges = [];
  for (const [key, completion] of Object.entries(completed)) {
    const level = lookup.get(key);
    if (!level || completion.importedFrom) continue;
    xp += level.reward.xp;
    if (level.reward.badgeId) badges.push(level.reward.badgeId);
  }
  return { xp, badges: [...new Set(badges)] };
}

export function repairProgress(raw, levels = curriculumLevels) {
  if (!Array.isArray(levels) || levels.length === 0) return defaults();
  const migrated = migrateProgress(raw, levels);
  if (!migrated) return defaults();
  const lookup = levelLookup(levels);
  const completed = repairRecords(migrated.completed, lookup, repairCompletion);
  const highestUnlockedLevelId = nextRequiredLevelId(completed, levels);
  const requested = lookup.get(
    migrated.currentLessonKey ?? String(migrated.currentLevelId),
  );
  const currentLevelId = canAccessLevel(completed, requested, levels)
    ? requested.id
    : highestUnlockedLevelId;
  const projectSnapshots = Object.fromEntries(
    Object.entries(completed)
      .filter(([key]) => isProject(lookup.get(key)))
      .map(([key, completion]) => [
        key,
        {
          code: completion.passingCode,
          revision: completion.projectRevision,
          savedAt: completion.passedAt,
        },
      ]),
  );
  const legacyRewards = repairLegacyRewards(migrated.legacyRewards);
  const earned = recomputeRewards(completed, levels);
  const count = (value) =>
    Number.isSafeInteger(value) && value >= 0 ? value : null;
  return {
    schemaVersion: SCHEMA_VERSION,
    curriculumVersion: CURRICULUM_VERSION,
    onboardingComplete: migrated.onboardingComplete === true,
    currentLevelId,
    currentPage: PAGES.includes(migrated.currentPage)
      ? migrated.currentPage
      : "home",
    currentStage: STAGES.includes(migrated.currentStage)
      ? migrated.currentStage
      : "learn",
    highestUnlockedLevelId,
    completed,
    drafts: repairRecords(migrated.drafts, lookup, (draft, level) =>
      repairDraft(draft, level, projectSnapshots, lookup),
    ),
    practiceDrafts: repairRecords(
      migrated.practiceDrafts,
      lookup,
      (draft, level) =>
        repairDraft(draft, level, projectSnapshots, lookup, true),
    ),
    attempts: repairRecords(migrated.attempts, lookup, count),
    practiceAttempts: repairRecords(migrated.practiceAttempts, lookup, count),
    learningRuns: repairRecords(migrated.learningRuns, lookup, count),
    revealedHints: repairRecords(migrated.revealedHints, lookup, (value) =>
      Number.isInteger(value) && value >= 0 && value <= 3 ? value : null,
    ),
    practiceHints: repairRecords(migrated.practiceHints, lookup, (value) =>
      Number.isInteger(value) && value >= 0 && value <= 3 ? value : null,
    ),
    projectSnapshots,
    notes: repairRecords(migrated.notes, lookup, (note) =>
      isRecord(note) &&
      typeof note.text === "string" &&
      note.text.length <= MAX_NOTE_LENGTH
        ? { text: note.text, updatedAt: timestamp(note.updatedAt) }
        : null,
    ),
    xp: legacyRewards.xp + earned.xp,
    badges: [...new Set([...legacyRewards.badges, ...earned.badges])],
    legacyRewards,
    activity: repairActivity(migrated.activity),
    archive: repairLegacyArchive(migrated.archive),
    migration: isRecord(migrated.migration) ? migrated.migration : null,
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

function fingerprint(text) {
  let value = 2166136261;
  for (let index = 0; index < text.length; index += 1)
    value = Math.imul(value ^ text.charCodeAt(index), 16777619) >>> 0;
  return value.toString(16);
}
function ensureBackup(storage, raw) {
  if (!storage?.getItem || !storage?.setItem)
    throw new Error("Storage cannot preserve the original save.");
  let key = LEGACY_BACKUP_STORAGE_KEY;
  const existing = storage.getItem(key);
  if (existing !== null && existing !== raw) key = `${key}:${fingerprint(raw)}`;
  let suffix = 0;
  const baseKey = key;
  while (storage.getItem(key) !== null && storage.getItem(key) !== raw)
    key = `${baseKey}:${++suffix}`;
  if (storage.getItem(key) !== raw) storage.setItem(key, raw);
  if (storage.getItem(key) !== raw)
    throw new Error("The original save backup could not be verified.");
  return key;
}

export function loadProgress(storage, levels = curriculumLevels) {
  let raw;
  try {
    raw = storage?.getItem(PROGRESS_STORAGE_KEY);
  } catch (error) {
    return {
      ...defaults(),
      persistence: { status: "read-failed", message: error.message },
    };
  }
  if (raw === null || raw === undefined) return defaults();
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    parsed = null;
  }
  const state = repairProgress(parsed, levels);
  if (!isLegacyProgress(parsed) && parsed?.schemaVersion === SCHEMA_VERSION)
    return state;
  try {
    const backupKey = ensureBackup(storage, raw);
    return { ...state, migration: { ...state.migration, backupKey } };
  } catch (error) {
    return {
      ...state,
      migration: { ...state.migration, pendingBackupRaw: raw },
      persistence: { status: "backup-failed", message: error.message },
    };
  }
}

export function serializeProgress(state) {
  const canonical = repairProgress(state, curriculumLevels);
  const lookup = new Map(
    curriculumLevels.map((level) => [String(level.id), level]),
  );
  const serialized = {
    ...canonical,
    currentLessonKey:
      lookup.get(String(canonical.currentLevelId))?.key ??
      String(canonical.currentLevelId),
  };
  for (const field of RECORD_FIELDS)
    serialized[field] = Object.fromEntries(
      Object.entries(canonical[field]).map(([id, value]) => [
        lookup.get(id)?.key ?? id,
        value,
      ]),
    );
  serialized.drafts = Object.fromEntries(
    Object.entries(serialized.drafts).map(([key, draft]) => [
      key,
      {
        ...draft,
        baseSnapshot: draft.baseSnapshot
          ? {
              lessonKey: lookup.get(String(draft.baseSnapshot.levelId))?.key,
              revision: draft.baseSnapshot.revision,
            }
          : null,
      },
    ]),
  );
  delete serialized.currentLevelId;
  delete serialized.highestUnlockedLevelId;
  return serialized;
}

/**
 * Bound what is written to storage: completed missions no longer need drafts
 * (their passing code is kept), and the remaining drafts share a fixed budget,
 * newest first. Export/import still uses the unpruned serializeProgress.
 */
export function pruneForStorage(state) {
  const current = Number(state.currentLevelId);
  const candidates = [];
  for (const field of ["drafts", "practiceDrafts"]) {
    for (const [id, draft] of Object.entries(state[field] ?? {})) {
      const levelId = Number(id);
      candidates.push({
        field,
        id,
        // 2: the mission on screen, 1: unfinished, 0: already completed.
        priority: levelId === current ? 2 : state.completed?.[levelId] ? 0 : 1,
        updatedAt: String(draft?.updatedAt ?? ""),
        size: String(draft?.code ?? "").length,
      });
    }
  }
  candidates.sort(
    (a, b) => b.priority - a.priority || b.updatedAt.localeCompare(a.updatedAt),
  );
  const keep = new Set();
  let used = 0;
  for (const candidate of candidates) {
    if (
      candidate.priority < 2 &&
      used + candidate.size > DRAFT_STORAGE_BUDGET_BYTES
    )
      continue;
    used += candidate.size;
    keep.add(`${candidate.field}:${candidate.id}`);
  }
  const retain = (field) =>
    Object.fromEntries(
      Object.entries(state[field] ?? {}).filter(([id]) =>
        keep.has(`${field}:${id}`),
      ),
    );
  return {
    ...state,
    drafts: retain("drafts"),
    practiceDrafts: retain("practiceDrafts"),
  };
}

export function saveProgress(storage, state) {
  try {
    let next = state;
    if (state.persistence?.status === "read-failed")
      throw new Error(
        "Reload to recover your existing saved work before saving changes.",
      );
    const existing = storage.getItem?.(PROGRESS_STORAGE_KEY);
    if (typeof existing === "string") {
      let parsed;
      try {
        parsed = JSON.parse(existing);
      } catch {
        parsed = null;
      }
      if (parsed?.schemaVersion !== SCHEMA_VERSION) {
        const backupKey = ensureBackup(storage, existing);
        next = { ...next, migration: { ...next.migration, backupKey } };
      }
    }
    if (typeof state.migration?.pendingBackupRaw === "string") {
      const backupKey = ensureBackup(storage, state.migration.pendingBackupRaw);
      const migration = { ...state.migration };
      delete migration.pendingBackupRaw;
      next = { ...state, migration: { ...migration, backupKey } };
    }
    storage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify(serializeProgress(pruneForStorage(next))),
    );
    return { ok: true };
  } catch (error) {
    return { ok: false, error };
  }
}
