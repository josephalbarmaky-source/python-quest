import {
  createDefaultState,
  CURRICULUM_VERSION,
  SCHEMA_VERSION,
} from "./defaults.js";
import { PROGRESS_STORAGE_KEY, serializeProgress } from "./progress-store.js";

const fields = [
  "completed",
  "drafts",
  "practiceDrafts",
  "notes",
  "attempts",
  "practiceAttempts",
  "learningRuns",
  "revealedHints",
  "practiceHints",
  "projectSnapshots",
];
const invalid =
  "Choose a saved-work JSON exported by the 160-mission Trailcraft course.";
const occupied =
  "This profile already has course work or an older save. Use an empty browser profile to import. No work was replaced.";

function parse(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error(invalid);
  }
  if (
    raw?.schemaVersion !== SCHEMA_VERSION ||
    raw.curriculumVersion !== CURRICULUM_VERSION ||
    typeof raw.currentLessonKey !== "string" ||
    typeof raw.onboardingComplete !== "boolean" ||
    fields.some(
      (key) =>
        !raw[key] || typeof raw[key] !== "object" || Array.isArray(raw[key]),
    )
  ) {
    throw new Error(invalid);
  }
  return raw;
}

export function restoreCourse(storage, text, confirm) {
  if (!storage?.getItem || !storage?.setItem)
    throw new Error("This browser cannot store progress.");
  const before = storage.getItem(PROGRESS_STORAGE_KEY);
  if (before !== null) {
    let old;
    try {
      old = parse(before);
    } catch {
      throw new Error(occupied);
    }
    const blank = serializeProgress(createDefaultState());
    // Opening Settings can save a fresh profile. Only navigation and display preferences may differ.
    for (const key of Object.keys(old)) {
      if (["currentPage", "settings"].includes(key)) continue;
      if (JSON.stringify(old[key]) !== JSON.stringify(blank[key]))
        throw new Error(occupied);
    }
  }
  const raw = parse(text);
  const saved = serializeProgress(raw);
  if (
    saved.currentLessonKey !== raw.currentLessonKey ||
    fields.some((key) =>
      Object.keys(raw[key]).some((id) => !Object.hasOwn(saved[key], id)),
    ) ||
    (raw.archive && !saved.archive)
  )
    throw new Error(invalid);
  const count = Object.keys(saved.completed).length;
  if (
    !confirm(
      `Import this backup with ${count} completed mission${count === 1 ? "" : "s"} and its settings? Keep the original file. The course will reload.`,
    )
  )
    return false;
  if (storage.getItem(PROGRESS_STORAGE_KEY) !== before)
    throw new Error(occupied);
  const payload = JSON.stringify({ ...saved, currentPage: "home" });
  storage.setItem(PROGRESS_STORAGE_KEY, payload);
  if (storage.getItem(PROGRESS_STORAGE_KEY) !== payload)
    throw new Error(
      "The browser could not confirm the save. Keep your backup file.",
    );
  return true;
}
