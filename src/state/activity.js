// Dates are civil calendar labels; UTC ordinals are used only to compare labels.
// This avoids treating a daylight-saving day as a fixed 24 hours of elapsed time.
// Schema-4 saves gain this optional versioned field without reinterpreting old
// completions or touching legacy backups. Only observed successful runs enter it.
const DAY_MS = 86400000;
export const MAX_RECENT_ACTIVITY = 200;
export const MAX_ACTIVITY_DAYS = 400;

function emptyEarlier() {
  return {
    activeDays: 0,
    bestStreak: 0,
    lastDay: null,
    trailingStreak: 0,
    lastAt: null,
    offsetMinutes: null,
  };
}

export function createActivity() {
  return { version: 1, recent: [], days: [], earlier: emptyEarlier() };
}

function ordinal(day) {
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const epoch = Date.parse(`${day}T00:00:00.000Z`);
  return Number.isFinite(epoch) &&
    new Date(epoch).toISOString().slice(0, 10) === day
    ? epoch / DAY_MS
    : null;
}

function dateLabel(dayNumber) {
  return new Date(dayNumber * DAY_MS).toISOString().slice(0, 10);
}

function instant(value) {
  if (typeof value !== "string") return null;
  const match = value.match(
    /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/,
  );
  if (!match || ordinal(match[1]) === null) return null;
  const epoch = Date.parse(value);
  return Number.isFinite(epoch) ? epoch : null;
}

function validOffset(value) {
  return Number.isInteger(value) && value >= -840 && value <= 840;
}

function localDay(epoch, offsetMinutes) {
  return new Date(epoch + offsetMinutes * 60000).toISOString().slice(0, 10);
}

function count(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

function addCount(left, right = 1) {
  return Math.min(Number.MAX_SAFE_INTEGER, left + right);
}

function repairEvent(raw) {
  const epoch = instant(raw?.occurredAt);
  if (
    epoch === null ||
    !validOffset(raw.offsetMinutes) ||
    localDay(epoch, raw.offsetMinutes) !== raw.localDate ||
    typeof raw.id !== "string" ||
    raw.id.length > 512 ||
    !raw.id ||
    typeof raw.lessonKey !== "string" ||
    raw.lessonKey.length > 160 ||
    !raw.lessonKey ||
    !["practice", "task"].includes(raw.stage) ||
    !(raw.stage === "practice"
      ? raw.kind === "practice"
      : ["completed", "revisited"].includes(raw.kind))
  )
    return null;
  return {
    id: raw.id,
    lessonKey: raw.lessonKey,
    stage: raw.stage,
    kind: raw.kind,
    occurredAt: new Date(epoch).toISOString(),
    localDate: raw.localDate,
    offsetMinutes: raw.offsetMinutes,
  };
}

function repairDay(raw) {
  const first = instant(raw?.firstAt),
    last = instant(raw?.lastAt);
  if (
    ordinal(raw?.date) === null ||
    first === null ||
    last === null ||
    first > last ||
    !validOffset(raw.firstOffsetMinutes) ||
    !validOffset(raw.lastOffsetMinutes) ||
    localDay(first, raw.firstOffsetMinutes) !== raw.date ||
    localDay(last, raw.lastOffsetMinutes) !== raw.date ||
    count(raw.practicePasses) === null ||
    count(raw.taskPasses) === null ||
    raw.practicePasses + raw.taskPasses === 0
  )
    return null;
  return {
    date: raw.date,
    firstAt: new Date(first).toISOString(),
    lastAt: new Date(last).toISOString(),
    firstOffsetMinutes: raw.firstOffsetMinutes,
    lastOffsetMinutes: raw.lastOffsetMinutes,
    practicePasses: raw.practicePasses,
    taskPasses: raw.taskPasses,
  };
}

function repairEarlier(raw) {
  const last = instant(raw?.lastAt);
  if (
    !raw ||
    count(raw.activeDays) === null ||
    raw.activeDays < 1 ||
    count(raw.bestStreak) === null ||
    raw.bestStreak < 1 ||
    raw.bestStreak > raw.activeDays ||
    count(raw.trailingStreak) === null ||
    raw.trailingStreak < 1 ||
    raw.trailingStreak > raw.bestStreak ||
    ordinal(raw.lastDay) === null ||
    last === null ||
    !validOffset(raw.offsetMinutes) ||
    localDay(last, raw.offsetMinutes) !== raw.lastDay
  )
    return emptyEarlier();
  return {
    activeDays: raw.activeDays,
    bestStreak: raw.bestStreak,
    lastDay: raw.lastDay,
    trailingStreak: raw.trailingStreak,
    lastAt: new Date(last).toISOString(),
    offsetMinutes: raw.offsetMinutes,
  };
}

function foldDay(earlier, day) {
  const consecutive =
    earlier.lastDay !== null &&
    ordinal(day.date) === ordinal(earlier.lastDay) + 1;
  const trailingStreak = consecutive ? addCount(earlier.trailingStreak) : 1;
  return {
    activeDays: addCount(earlier.activeDays),
    bestStreak: Math.max(earlier.bestStreak, trailingStreak),
    lastDay: day.date,
    trailingStreak,
    lastAt: day.lastAt,
    offsetMinutes: day.lastOffsetMinutes,
  };
}

function bound(activity) {
  const days = [...activity.days];
  let earlier = activity.earlier;
  // Keep a chronological prefix summary so retention never shortens a real
  // lifetime best or an ongoing streak longer than the detailed day ledger.
  while (days.length > MAX_ACTIVITY_DAYS)
    earlier = foldDay(earlier, days.shift());
  return {
    ...activity,
    days,
    earlier,
    recent: activity.recent.slice(0, MAX_RECENT_ACTIVITY),
  };
}

export function repairActivity(raw) {
  if (raw?.version !== 1) return createActivity();
  const earlier = repairEarlier(raw.earlier);
  const days = new Map();
  for (const value of Array.isArray(raw.days) ? raw.days : []) {
    const day = repairDay(value);
    if (day && (!earlier.lastDay || day.date > earlier.lastDay))
      days.set(day.date, day);
  }
  const recent = new Map();
  for (const value of Array.isArray(raw.recent) ? raw.recent : []) {
    const event = repairEvent(value);
    if (event) recent.set(event.id, event);
  }
  return bound({
    version: 1,
    earlier,
    days: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)),
    recent: [...recent.values()].sort((a, b) =>
      b.occurredAt.localeCompare(a.occurredAt),
    ),
  });
}

export function recordActivity(
  raw,
  { occurredAt, offsetMinutes, lessonKey, stage, kind, runId },
) {
  const epoch = instant(occurredAt);
  if (epoch === null) return raw;
  const offset = offsetMinutes ?? -new Date(epoch).getTimezoneOffset();
  if (!validOffset(offset)) return raw;
  const event = repairEvent({
    id: `${occurredAt}|${lessonKey}|${stage}|${runId ?? ""}`,
    occurredAt,
    offsetMinutes: offset,
    localDate: localDay(epoch, offset),
    lessonKey,
    stage,
    kind,
  });
  if (!event) return raw;
  const activity = repairActivity(raw);
  if (
    activity.recent.some((prior) => prior.id === event.id) ||
    (activity.earlier.lastDay && event.localDate <= activity.earlier.lastDay)
  )
    return raw;
  const days = [...activity.days];
  const index = days.findIndex((day) => day.date === event.localDate);
  const prior = index < 0 ? null : days[index];
  const first = !prior || event.occurredAt < prior.firstAt;
  const last = !prior || event.occurredAt > prior.lastAt;
  const day = {
    date: event.localDate,
    firstAt: first ? event.occurredAt : prior.firstAt,
    lastAt: last ? event.occurredAt : prior.lastAt,
    firstOffsetMinutes: first ? offset : prior.firstOffsetMinutes,
    lastOffsetMinutes: last ? offset : prior.lastOffsetMinutes,
    practicePasses: addCount(
      prior?.practicePasses ?? 0,
      stage === "practice" ? 1 : 0,
    ),
    taskPasses: addCount(prior?.taskPasses ?? 0, stage === "task" ? 1 : 0),
  };
  if (index < 0) days.push(day);
  else days[index] = day;
  days.sort((a, b) => a.date.localeCompare(b.date));
  const recent = [event, ...activity.recent].sort((a, b) =>
    b.occurredAt.localeCompare(a.occurredAt),
  );
  return bound({ ...activity, days, recent });
}

/**
 * Home/Mastery contract: now accepts an ISO instant or Date. offsetMinutes is
 * minutes east of UTC; omission uses the device's local timezone at that instant.
 * Returns Monday-first weeklyDays and a flat 84-cell heatmap (11 prior weeks
 * plus this week), newest-first recent successes, and derived streak totals.
 * Days keep their recorded local date after timezone changes. Future records
 * stay exportable but are excluded from metrics with clockWarning set. These
 * values describe this device's observed activity, never inferred old progress.
 */
export function selectActivity(
  state,
  { now = new Date(), offsetMinutes } = {},
) {
  const clock = now instanceof Date ? now.getTime() : instant(now);
  const offset =
    offsetMinutes ??
    (Number.isFinite(clock) ? -new Date(clock).getTimezoneOffset() : null);
  const empty = {
    today: null,
    currentStreak: 0,
    bestStreak: 0,
    activeDays: 0,
    qualifyingToday: false,
    lastActiveDate: null,
    hasHistory: false,
    weeklyDays: [],
    heatmap: [],
    recent: [],
    clockWarning: true,
  };
  if (clock === null || !Number.isFinite(clock) || !validOffset(offset))
    return empty;
  const today = localDay(clock, offset),
    todayOrdinal = ordinal(today);
  const activity = repairActivity(state?.activity);
  const futureDay = (day) => day.date > today || instant(day.firstAt) > clock;
  const futurePrefix =
    activity.earlier.lastDay &&
    (activity.earlier.lastDay > today ||
      instant(activity.earlier.lastAt) > clock);
  const recent = activity.recent.filter(
    (event) => event.localDate <= today && instant(event.occurredAt) <= clock,
  );
  const days = activity.days
    .filter((day) => !futureDay(day))
    .map((day) => {
      if (instant(day.lastAt) <= clock) return day;
      // A clock rollback can split one day's observations. Show only known past
      // events; firstAt still proves at least one success if recent detail expired.
      const known = recent.filter((event) => event.localDate === day.date);
      return {
        ...day,
        practicePasses: known.filter((event) => event.stage === "practice")
          .length,
        taskPasses: known.filter((event) => event.stage === "task").length,
        knownCount: Math.max(1, known.length),
      };
    });
  let stats = futurePrefix ? emptyEarlier() : activity.earlier;
  for (const day of days) stats = foldDay(stats, day);
  const dayMap = new Map(days.map((day) => [day.date, day]));
  const cell = (dayNumber) => {
    const date = dateLabel(dayNumber),
      data = dayMap.get(date);
    const practicePasses = data?.practicePasses ?? 0,
      taskPasses = data?.taskPasses ?? 0;
    return {
      date,
      count: data?.knownCount ?? addCount(practicePasses, taskPasses),
      practicePasses,
      taskPasses,
      active: Boolean(data),
      isToday: date === today,
      isFuture: dayNumber > todayOrdinal,
    };
  };
  const monday =
    todayOrdinal - ((new Date(todayOrdinal * DAY_MS).getUTCDay() + 6) % 7);
  const current =
    stats.lastDay &&
    [todayOrdinal, todayOrdinal - 1].includes(ordinal(stats.lastDay));
  return {
    today,
    currentStreak: current ? stats.trailingStreak : 0,
    bestStreak: stats.bestStreak,
    activeDays: stats.activeDays,
    qualifyingToday: dayMap.has(today),
    lastActiveDate: stats.lastDay,
    hasHistory: stats.activeDays > 0,
    recent,
    weeklyDays: Array.from({ length: 7 }, (_, index) => cell(monday + index)),
    heatmap: Array.from({ length: 84 }, (_, index) =>
      cell(monday - 77 + index),
    ),
    clockWarning: Boolean(
      futurePrefix ||
      activity.days.some(futureDay) ||
      activity.days.some((day) => instant(day.lastAt) > clock) ||
      recent.length < activity.recent.length,
    ),
  };
}
