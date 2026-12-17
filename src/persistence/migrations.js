import {
  CURRICULUM_VERSION,
  MAX_CODE_BYTES,
  MAX_NOTE_LENGTH,
  SCHEMA_VERSION,
} from "./defaults.js";
import { LEGACY_LESSONS } from "./legacy-catalog.js";
import { LEGACY_COMPLETION_EQUIVALENCES } from "./legacy-map.js";

export function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
export function isBoundedCode(value) {
  return (
    typeof value === "string" &&
    new TextEncoder().encode(value).length <= MAX_CODE_BYTES
  );
}
export function nonnegativeInteger(value, fallback = 0) {
  return Number.isSafeInteger(value) && value >= 0 ? value : fallback;
}

function archivedCode(record) {
  return isRecord(record) && isBoundedCode(record.code)
    ? {
        code: record.code,
        updatedAt: record.updatedAt ?? null,
        baseSnapshot: isRecord(record.baseSnapshot)
          ? { ...record.baseSnapshot }
          : null,
      }
    : null;
}
function archivedCompletion(record) {
  return isRecord(record) && isBoundedCode(record.passingCode)
    ? {
        passingCode: record.passingCode,
        passedAt: record.passedAt ?? null,
        attemptsAtPass: nonnegativeInteger(record.attemptsAtPass),
        hintsUsed: nonnegativeInteger(record.hintsUsed),
        xpAwarded: nonnegativeInteger(record.xpAwarded),
        projectRevision: nonnegativeInteger(record.projectRevision) || null,
      }
    : null;
}

export function createLegacyArchive(raw) {
  const knownCourse = raw.schemaVersion === 3;
  const sourceSchemaVersion = raw.schemaVersion ?? 1;
  const sourceCurriculumVersion = knownCourse
    ? "legacy-100"
    : `legacy-schema-${sourceSchemaVersion}`;
  const lessons = LEGACY_LESSONS.map((lesson) => {
    const id = lesson.id;
    const note = raw.notes?.[id];
    const snapshot = raw.projectSnapshots?.[id];
    return {
      legacyLevelId: id,
      title: knownCourse ? lesson.title : `Previous lesson ${id}`,
      brief: knownCourse ? lesson.brief : "",
      note:
        isRecord(note) &&
        typeof note.text === "string" &&
        note.text.length <= MAX_NOTE_LENGTH
          ? { text: note.text, updatedAt: note.updatedAt ?? null }
          : null,
      draft: archivedCode(raw.drafts?.[id]),
      completion: archivedCompletion(raw.completed?.[id]),
      projectSnapshot:
        isRecord(snapshot) && isBoundedCode(snapshot.code)
          ? {
              code: snapshot.code,
              revision: nonnegativeInteger(snapshot.revision),
              savedAt: snapshot.savedAt ?? null,
            }
          : null,
      attempts: nonnegativeInteger(raw.attempts?.[id]),
      hintsUsed: nonnegativeInteger(raw.revealedHints?.[id]),
    };
  });
  return { sourceCurriculumVersion, sourceSchemaVersion, lessons };
}

export function isLegacyProgress(raw) {
  return (
    isRecord(raw) &&
    (raw.schemaVersion === undefined || [1, 2, 3].includes(raw.schemaVersion))
  );
}

export function repairLegacyArchive(archive) {
  if (!isRecord(archive) || !Array.isArray(archive.lessons)) return null;
  const schemaVersion = [1, 2, 3].includes(archive.sourceSchemaVersion)
    ? archive.sourceSchemaVersion
    : archive.sourceCurriculumVersion === "legacy-100"
      ? 3
      : 1;
  const previous = {
    schemaVersion,
    notes: {},
    drafts: {},
    completed: {},
    projectSnapshots: {},
    attempts: {},
    revealedHints: {},
  };
  for (const lesson of archive.lessons) {
    const id = lesson?.legacyLevelId;
    if (!Number.isInteger(id) || id < 1 || id > 100) continue;
    previous.notes[id] = lesson.note;
    previous.drafts[id] = lesson.draft;
    previous.completed[id] = lesson.completion;
    previous.projectSnapshots[id] = lesson.projectSnapshot;
    previous.attempts[id] = lesson.attempts;
    previous.revealedHints[id] = lesson.hintsUsed;
  }
  return createLegacyArchive(previous);
}

export function migrateProgress(raw, levels = []) {
  if (!isRecord(raw)) return null;
  if (raw.schemaVersion === SCHEMA_VERSION) return raw;
  if (!isLegacyProgress(raw)) return null;

  const archive = createLegacyArchive(raw);
  const earned = archive.lessons.reduce(
    (sum, lesson) =>
      sum +
      (lesson.completion
        ? raw.schemaVersion === 3
          ? LEGACY_LESSONS[lesson.legacyLevelId - 1].reward.xp
          : lesson.completion.xpAwarded
        : 0),
    0,
  );
  const badges = [
    ...new Set(
      (Array.isArray(raw.badges) ? raw.badges : []).filter(
        (badge) => typeof badge === "string" && badge.length <= 100,
      ),
    ),
  ];
  const legacyRewards = {
    xp: nonnegativeInteger(raw.xp, earned),
    badges,
    sourceCurriculumVersion: archive.sourceCurriculumVersion,
  };
  const completed = {};
  const byKey = new Map(levels.map((level) => [level.key, level]));
  // Earlier schemas may describe a differently ordered 50-level course.
  if (raw.schemaVersion === 3) {
    for (const [legacyId, key] of Object.entries(
      LEGACY_COMPLETION_EQUIVALENCES,
    )) {
      const lesson = byKey.get(key);
      const previous = archive.lessons[Number(legacyId) - 1]?.completion;
      if (lesson && previous)
        completed[lesson.id] = {
          ...previous,
          xpAwarded: 0,
          projectRevision: null,
          importedFrom: {
            curriculumVersion: "legacy-100",
            levelId: Number(legacyId),
          },
        };
    }
  }
  return {
    schemaVersion: SCHEMA_VERSION,
    curriculumVersion: CURRICULUM_VERSION,
    onboardingComplete: raw.onboardingComplete === true,
    currentLevelId: 1,
    currentPage: "learn",
    currentStage: "learn",
    completed,
    drafts: {},
    practiceDrafts: {},
    attempts: {},
    practiceAttempts: {},
    learningRuns: {},
    notes: {},
    revealedHints: {},
    legacyRewards,
    archive,
    migration: {
      sourceSchemaVersion: raw.schemaVersion ?? 1,
      sourceCurriculumVersion: archive.sourceCurriculumVersion,
      backupKey: null,
    },
    settings: raw.settings,
  };
}
