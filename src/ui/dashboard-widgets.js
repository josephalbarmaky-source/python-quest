import { levels, getLevel } from "../curriculum/index.js";
import { selectActivity, selectCanNavigateTo } from "../state/selectors.js";
import { el, button, icon } from "./dom.js";

export function panel(d, title, className = "") {
  const node = el(d, "section", "", `panel ${className}`.trim());
  node.append(el(d, "h2", title, "panel-title"));
  return node;
}

export function nextMission(state) {
  const current = getLevel(state.currentLevelId);
  if (!state.completed[current.id] && selectCanNavigateTo(state, current.id))
    return current;
  return (
    levels.find(
      (level) =>
        !state.completed[level.id] && selectCanNavigateTo(state, level.id),
    ) ?? current
  );
}

export function progressBar(d, value, max, label) {
  const node = d.createElement("progress");
  node.max = max || 1;
  node.value = value;
  node.setAttribute("aria-label", `${label}: ${value} of ${max}`);
  return node;
}

export function metric(d, value, label, kind) {
  const node = el(d, "div", "", "metric");
  node.append(
    icon(d, kind),
    el(d, "strong", String(value)),
    el(d, "span", label),
  );
  return node;
}

export function createStreakPanel(d, state, { now } = {}) {
  const activity = selectActivity(state, { now });
  const node = panel(d, "This week", "streak-panel");
  const week = el(d, "div", "", "streak-week");
  for (const [i, day] of activity.weeklyDays.entries()) {
    const cell = el(
      d,
      "div",
      "",
      `streak-day${day.active ? " is-active" : ""}${day.isToday ? " is-today" : ""}`,
    );
    cell.setAttribute("role", "img");
    cell.setAttribute(
      "aria-label",
      `${day.date}: ${day.active ? "practised" : day.isFuture ? "upcoming" : "no practice"}`,
    );
    const mark = el(d, "span", "", "streak-mark");
    if (day.active) mark.append(icon(d, "check"));
    cell.append(el(d, "span", ["M", "T", "W", "T", "F", "S", "S"][i]), mark);
    week.append(cell);
  }
  node.append(
    week,
    el(
      d,
      "p",
      activity.qualifyingToday
        ? "Today is done. Nice work."
        : activity.currentStreak
          ? "Pass one practice or task today to keep your streak."
          : "Pass one practice or task to start a streak.",
      "muted",
    ),
  );
  if (activity.clockWarning)
    node.append(
      el(
        d,
        "p",
        "Some saved dates are later than this device's clock. Check the date.",
        "muted",
      ),
    );
  return node;
}

export function createHeatmapPanel(d, state, { now } = {}) {
  const activity = selectActivity(state, { now });
  const node = panel(d, "Last 12 weeks", "heatmap-panel");
  const active = activity.heatmap.filter((day) => day.active).length;
  const cells = el(d, "div", "", "heatmap-cells");
  cells.setAttribute("role", "img");
  cells.setAttribute(
    "aria-label",
    `${active} active learning ${active === 1 ? "day" : "days"} in the last 12 weeks`,
  );
  for (const day of activity.heatmap) {
    const cell = el(
      d,
      "span",
      "",
      `heatmap-cell${day.isToday ? " is-today" : ""}${day.isFuture ? " is-future" : ""}`,
    );
    cell.dataset.intensity = Math.min(4, day.count);
    cell.title = `${day.date}: ${day.count} passed`;
    cells.append(cell);
  }
  node.append(
    cells,
    el(
      d,
      "p",
      `${active} active ${active === 1 ? "day" : "days"} · best streak ${activity.bestStreak}`,
      "muted",
    ),
  );
  return node;
}

function eventTime(value, now) {
  const date = new Date(value);
  const current = new Date(now ?? Date.now());
  if (!Number.isFinite(date.getTime())) return "";
  if (date.toDateString() === current.toDateString())
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function createRecentPanel(d, state, { now, onLesson, limit = 5 } = {}) {
  const activity = selectActivity(state, { now });
  const node = panel(d, "Recent", "recent-panel");
  if (!activity.recent.length) {
    node.append(el(d, "p", "Missions you finish will show up here.", "muted"));
    return node;
  }
  const list = el(d, "ol", "", "recent-list");
  for (const event of activity.recent.slice(0, limit)) {
    let lesson;
    try {
      lesson = getLevel(event.lessonKey);
    } catch {
      continue;
    }
    const item = el(d, "li");
    const link = button(
      d,
      lesson.title,
      () => onLesson?.(lesson.id),
      "text-link",
    );
    link.disabled = !selectCanNavigateTo(state, lesson.id);
    const time = el(
      d,
      "time",
      `${event.stage === "practice" ? "practice" : "task"} · ${eventTime(event.occurredAt, now)}`,
      "muted",
    );
    time.dateTime = event.occurredAt;
    item.append(link, time);
    list.append(item);
  }
  node.append(list);
  return node;
}
