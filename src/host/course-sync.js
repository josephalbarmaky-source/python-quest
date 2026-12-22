import { CURRICULUM_VERSION, SCHEMA_VERSION } from "../persistence/defaults.js";
import {
  PROGRESS_STORAGE_KEY,
  RECORD_FIELDS,
} from "../persistence/progress-store.js";

// Keeps one course save in two places: this device and the learner's Claude
// account. The app still reads and writes a single text. Here that text is
// split into one small document per mission, so two devices only ever compete
// for the mission they both changed, and the newer work wins.
export const SYNC_STORAGE_KEY = "trailcraft:claude-sync:v1";

const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

// The account may return the same data with its keys in another order.
function canonical(value) {
  return JSON.stringify(value, (_, item) =>
    isObject(item)
      ? Object.fromEntries(
          Object.entries(item).sort(([a], [b]) => (a < b ? -1 : 1)),
        )
      : item,
  );
}
const same = (a, b) => canonical(a) === canonical(b);
// A cleared document stays in the account as an empty one.
const present = (value) =>
  isObject(value) && !Object.keys(value).length ? undefined : value;

function fingerprint(value) {
  const text = canonical(value) ?? "";
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1)
    hash = Math.imul(hash ^ text.charCodeAt(index), 16777619) >>> 0;
  return `${text.length}:${hash.toString(16)}`;
}

const missionId = (key) => `mission:${key.replaceAll("/", ":")}`;

export function splitSave(text) {
  const docs = new Map();
  if (!text) return docs;
  const { activity, archive, ...course } = JSON.parse(text);
  for (const field of RECORD_FIELDS) {
    for (const [key, value] of Object.entries(course[field] ?? {})) {
      const id = missionId(key);
      if (!docs.has(id)) docs.set(id, { key });
      docs.get(id)[field] = value;
    }
    delete course[field];
  }
  docs.set("course", course);
  if (activity) docs.set("activity", activity);
  if (archive) docs.set("archive", archive);
  return docs;
}

export function joinSave(docs) {
  if (!docs.size) return null;
  const save = {
    // A first upload that was cut short may have missions but no course yet.
    schemaVersion: SCHEMA_VERSION,
    curriculumVersion: CURRICULUM_VERSION,
    onboardingComplete: true,
    ...docs.get("course"),
    activity: docs.get("activity"),
    archive: docs.get("archive") ?? null,
    ...Object.fromEntries(RECORD_FIELDS.map((field) => [field, {}])),
  };
  for (const [id, mission] of docs)
    if (id.startsWith("mission:") && mission?.key)
      for (const field of RECORD_FIELDS)
        if (mission[field] !== undefined)
          save[field][mission.key] = mission[field];
  return JSON.stringify(save);
}

const age = (value) =>
  Date.parse(value?.updatedAt ?? value?.passedAt ?? value?.savedAt) || 0;
const revision = (value) => value?.projectRevision ?? value?.revision ?? 0;

function newest(local, remote) {
  if (local === undefined || local === null) return remote;
  if (remote === undefined || remote === null) return local;
  if (typeof local === "number" && typeof remote === "number")
    return Math.max(local, remote);
  if (typeof local === "boolean") return local || remote;
  if (!isObject(local) || !isObject(remote)) return local;
  if (revision(local) !== revision(remote))
    return revision(local) > revision(remote) ? local : remote;
  return age(remote) > age(local) ? remote : local;
}

function mergeActivity(local, remote) {
  if (!local || !remote) return local ?? remote;
  const days = new Map((remote.days ?? []).map((day) => [day.date, day]));
  for (const day of local.days ?? []) {
    const other = days.get(day.date);
    if (!other) {
      days.set(day.date, day);
      continue;
    }
    const first = other.firstAt < day.firstAt ? other : day;
    const last = other.lastAt > day.lastAt ? other : day;
    days.set(day.date, {
      date: day.date,
      firstAt: first.firstAt,
      firstOffsetMinutes: first.firstOffsetMinutes,
      lastAt: last.lastAt,
      lastOffsetMinutes: last.lastOffsetMinutes,
      practicePasses: Math.max(day.practicePasses, other.practicePasses),
      taskPasses: Math.max(day.taskPasses, other.taskPasses),
    });
  }
  const recent = new Map(
    [...(remote.recent ?? []), ...(local.recent ?? [])].map((event) => [
      event.id,
      event,
    ]),
  );
  return {
    ...local,
    earlier:
      (remote.earlier?.activeDays ?? 0) > (local.earlier?.activeDays ?? 0)
        ? remote.earlier
        : local.earlier,
    days: [...days.values()],
    recent: [...recent.values()],
  };
}

// `base` is what both sides started from. A side that did not change gives way.
export function mergeDoc(id, base, local, remote) {
  if (same(local, base)) return remote;
  if (same(remote, base) || same(local, remote)) return local;
  if (id === "activity") return mergeActivity(local, remote);
  if (id === "archive") return local ?? remote;
  const merged = {};
  for (const key of new Set([
    ...Object.keys(remote ?? {}),
    ...Object.keys(local ?? {}),
  ])) {
    const [b, l, r] = [base?.[key], local?.[key], remote?.[key]];
    const value = same(l, b) ? r : same(r, b) ? l : newest(l, r);
    if (value !== undefined) merged[key] = value;
  }
  return merged;
}

const LABELS = {
  saved: "Saved to your account",
  saving: "Saving…",
  device: "Saved on this device only",
  failed: "Not saved to your account",
};
const WARNINGS = {
  device:
    "Your Claude account could not be reached. New work is saved on this device only.",
  failed:
    "New work could not be saved to your Claude account. Export a backup in Settings.",
};
const LOST = [
  "revoked",
  "not_granted",
  "capability_disabled",
  "capability_removed",
];
const REFUSED = ["quota_exceeded", "invalid_argument"];
const RETRY_MS = [2000, 5000, 15000, 30000, 60000];

/**
 * `remote` is a Map of document id to value, or null when the account could
 * not be read. `readDoc` resolves `{ value, confirmed }`.
 */
export function createCourseStorage({
  local,
  owner = null,
  remote: found = null,
  readDoc,
  writeDoc,
  delay = 1500,
  timers = globalThis,
}) {
  const memory = new Map();
  const read = (key) => {
    if (memory.has(key)) return memory.get(key);
    try {
      return local?.getItem(key) ?? null;
    } catch {
      return null;
    }
  };
  // True when this device really keeps the value.
  const write = (key, value) => {
    memory.set(key, value);
    try {
      local.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  };

  const remote =
    found && new Map([...found].filter(([, value]) => present(value)));
  let connected = remote !== null;
  let status = connected ? "saved" : "device";
  let onChange = () => {};
  let timer = null;
  let running = null;
  let failures = 0;
  // Changed documents, each with a fingerprint of what it was based on.
  let dirty = {};
  let current = new Map();
  let text = null;
  let savedOwner = owner;

  function parseLocal() {
    let meta = null;
    try {
      meta = JSON.parse(read(SYNC_STORAGE_KEY));
    } catch {
      // Treated as no record of earlier changes.
    }
    // Another person used this browser. Their work is not this learner's.
    if (meta?.owner && owner && meta.owner !== owner) return new Map();
    savedOwner = owner ?? meta?.owner ?? null;
    dirty = { ...meta?.dirty };
    try {
      return splitSave(read(PROGRESS_STORAGE_KEY));
    } catch {
      dirty = {};
      return new Map();
    }
  }

  const kept = parseLocal();
  const synced = new Map(remote ?? kept);
  if (remote) {
    if (!remote.size)
      for (const id of kept.keys()) dirty[id] ??= fingerprint(undefined);
    current = new Map(remote);
    for (const [id, base] of Object.entries(dirty)) {
      const mine = kept.get(id);
      const theirs = remote.get(id);
      const value =
        fingerprint(theirs) === base
          ? mine
          : mergeDoc(id, undefined, mine, theirs);
      if (value === undefined) current.delete(id);
      else current.set(id, value);
      if (same(value, theirs)) delete dirty[id];
      else dirty[id] = fingerprint(theirs);
    }
    text = joinSave(current);
  } else {
    current = kept;
    text = kept.size ? read(PROGRESS_STORAGE_KEY) : null;
  }

  const saveRecord = () =>
    write(SYNC_STORAGE_KEY, JSON.stringify({ owner: savedOwner, dirty }));

  function setStatus(next) {
    if (next === status) return;
    status = next;
    onChange();
  }

  function schedule(wait = delay) {
    if (!connected || timer !== null || !Object.keys(dirty).length) return;
    timer = timers.setTimeout(() => {
      timer = null;
      void flush();
    }, wait);
  }

  async function sync(id) {
    const mine = current.get(id);
    const answer = await readDoc(id);
    if (!answer.confirmed)
      throw Object.assign(new Error("Not confirmed"), { code: "unavailable" });
    const theirs = present(answer.value);
    const value = mergeDoc(id, synced.get(id), mine, theirs);
    if (!same(value, theirs)) await writeDoc(id, value ?? {});
    synced.set(id, mine);
    // The learner may have typed more while this was being saved.
    if (same(current.get(id), mine)) delete dirty[id];
    else dirty[id] = fingerprint(mine);
  }

  async function saveAll() {
    const queue = Object.keys(dirty);
    if (!queue.length) return;
    setStatus("saving");
    let problem = null;
    const worker = async () => {
      while (queue.length && !problem) {
        try {
          await sync(queue.shift());
        } catch (error) {
          problem = error ?? {};
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    saveRecord();
    if (!problem) {
      failures = 0;
      setStatus(Object.keys(dirty).length ? "saving" : "saved");
      schedule();
      return;
    }
    if (LOST.includes(problem.code)) {
      connected = false;
      setStatus("device");
      return;
    }
    if (REFUSED.includes(problem.code)) {
      setStatus("failed");
      return;
    }
    const wait = RETRY_MS[Math.min(failures, RETRY_MS.length - 1)];
    failures += 1;
    if (failures > 2) setStatus("device");
    schedule(wait);
  }

  function flush() {
    if (timer !== null) timers.clearTimeout(timer);
    timer = null;
    if (!connected) return Promise.resolve();
    running = (running ?? Promise.resolve()).then(saveAll);
    return running;
  }

  if (text !== null && remote) {
    write(PROGRESS_STORAGE_KEY, text);
    saveRecord();
  }
  schedule();

  return {
    getItem: (key) => (key === PROGRESS_STORAGE_KEY ? text : read(key)),
    setItem(key, value) {
      if (key !== PROGRESS_STORAGE_KEY) {
        write(key, value);
        return;
      }
      const next = splitSave(value);
      for (const id of new Set([...current.keys(), ...next.keys()])) {
        if (same(next.get(id), current.get(id))) continue;
        if (same(next.get(id), synced.get(id))) delete dirty[id];
        else dirty[id] ??= fingerprint(synced.get(id));
      }
      current = next;
      text = value;
      const onDevice = write(key, value);
      saveRecord();
      if (!onDevice && !connected)
        throw new Error("This browser cannot store progress.");
      if (Object.keys(dirty).length && status === "saved") setStatus("saving");
      schedule();
    },
    flush,
    describe: () => LABELS[status],
    warning: () => WARNINGS[status] ?? null,
    subscribe(listener) {
      onChange = listener;
    },
  };
}
