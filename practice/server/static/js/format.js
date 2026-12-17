// Pure formatting and level math shared by the UI and the tests.

export const MAX_LEVEL = 99;

export function xpForLevel(level) {
  if (level <= 1) return 0;
  return 50 * (level - 1) * level;
}

export function levelFromXp(xp) {
  let level = 1;
  while (level < MAX_LEVEL && xpForLevel(level + 1) <= xp) level += 1;
  return level;
}

export function levelProgress(xp) {
  const level = levelFromXp(xp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return {
    level,
    xp,
    intoLevel: xp - base,
    levelSpan: next - base,
    nextLevelAt: next,
  };
}

export function percent(value, total) {
  if (!total || total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((value / total) * 100)));
}

export function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

export function formatNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "0";
  return number.toLocaleString("en-US");
}

export function timeAgo(iso) {
  if (!iso) return "never";
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return "unknown";
  const seconds = Math.max(0, Math.round((Date.now() - then) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return plural(minutes, "minute ago", "minutes ago");
  const hours = Math.round(minutes / 60);
  if (hours < 24) return plural(hours, "hour ago", "hours ago");
  const days = Math.round(hours / 24);
  return plural(days, "day ago", "days ago");
}
