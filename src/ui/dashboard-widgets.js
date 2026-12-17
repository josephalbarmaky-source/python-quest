import { levels, getLevel } from "../curriculum/index.js";
import { UNITS } from "../curriculum/structure.js";
import {
  selectActivity,
  selectCanNavigateTo,
  selectProgress,
  selectPortfolio,
} from "../state/selectors.js";
import { el, button, icon } from "./dom.js";

export function dashboardCard(d, title, description = "", kind = null) {
  const card = el(d, "section", "", "field-card dashboard-card");
  const heading = el(d, "div", "", "dashboard-card-heading");
  if (kind) heading.append(icon(d, kind));
  heading.append(el(d, "h3", title));
  card.append(heading);
  if (description) card.append(el(d, "p", description, "card-description"));
  return card;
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

export function metricTile(d, value, label, kind, color = "violet") {
  const tile = el(d, "div", "", `dashboard-metric tone-${color}`);
  const mark = el(d, "span", "", "icon-tile");
  mark.append(icon(d, kind));
  const copy = el(d, "div", "", "metric-copy");
  copy.append(el(d, "strong", String(value)), el(d, "span", label));
  tile.append(mark, copy);
  return tile;
}

export function createProgressCard(d, state, handlers = {}) {
  const p = selectProgress(state);
  const activity = selectActivity(state, { now: handlers.now });
  const card = dashboardCard(
    d,
    "Your progress",
    "See your journey at a glance.",
    "mastery",
  );
  const ring = el(d, "div", "", "progress-ring dashboard-ring");
  ring.style.setProperty("--progress", `${p.percent}%`);
  ring.append(el(d, "strong", `${p.percent}%`));
  card.append(
    ring,
    el(d, "p", `${p.completed} of ${p.total} missions`, "ring-caption"),
  );
  const metrics = el(d, "div", "", "compact-metrics");
  metrics.append(
    metricTile(d, activity.currentStreak, "Day streak", "flame", "orange"),
    metricTile(d, p.completed, "Completed", "shelf"),
    metricTile(d, p.badges.length, "Badges earned", "trophy", "gold"),
    metricTile(d, p.trailTokens, "Trail Tokens", "spark", "blue"),
  );
  card.append(metrics);
  return card;
}

export function createStreakCard(d, state, handlers = {}) {
  const a = selectActivity(state, { now: handlers.now });
  const card = dashboardCard(
    d,
    "Your learning streak",
    "Small steps. A little, regularly.",
    "flame",
  );
  card.classList.add("streak-card");
  const hero = el(d, "div", "", "streak-hero");
  const mark = el(d, "span", "", "streak-flame");
  mark.append(icon(d, "flame"));
  const copy = el(d, "div");
  copy.append(
    el(d, "strong", String(a.currentStreak)),
    el(d, "span", a.currentStreak === 1 ? "day streak" : "days in a row"),
  );
  hero.append(mark, copy);
  const week = el(d, "div", "", "streak-week");
  for (const [i, day] of a.weeklyDays.entries()) {
    const cell = el(
      d,
      "div",
      "",
      `streak-day ${day.active ? "is-active" : ""} ${day.isToday ? "is-today" : ""}`,
    );
    cell.setAttribute(
      "aria-label",
      `${day.date}: ${day.active ? "learning complete" : day.isFuture ? "upcoming" : "no recorded practice"}`,
    );
    cell.append(
      el(d, "span", ["M", "T", "W", "T", "F", "S", "S"][i]),
      el(d, "span", day.active ? "✓" : day.isToday ? "•" : "", "day-circle"),
    );
    week.append(cell);
  }
  const status = a.qualifyingToday
    ? "Today's practice is in. Nicely done."
    : a.currentStreak
      ? "Keep it going with a little practice today."
      : "Your next successful practice starts a streak.";
  card.append(
    hero,
    week,
    el(d, "p", status, "streak-status"),
    el(
      d,
      "p",
      `Best streak: ${a.bestStreak} ${a.bestStreak === 1 ? "day" : "days"}`,
      "card-description",
    ),
  );
  const detail = el(d, "details", "", "streak-explainer");
  detail.append(
    el(d, "summary", "What counts?"),
    el(
      d,
      "p",
      "Pass a Practice exercise or Your task on a day to keep your streak. Repeating a lesson counts as practice, but never awards its tokens twice. Days follow your device's local calendar. Worked examples do not count.",
    ),
  );
  card.append(detail);
  if (a.clockWarning)
    card.append(
      el(
        d,
        "p",
        "Some saved dates are ahead of this device's clock. Check the date if your activity looks different.",
        "card-description",
      ),
    );
  return card;
}

function eventTime(value, now) {
  const date = new Date(value),
    current = new Date(now ?? Date.now());
  if (!Number.isFinite(date.getTime())) return "";
  if (date.toDateString() === current.toDateString())
    return `Today · ${date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function createActivityCard(d, state, handlers = {}) {
  const a = selectActivity(state, { now: handlers.now });
  const card = dashboardCard(
    d,
    "Recent activity",
    "The small steps that move you forward.",
    "clock",
  );
  card.classList.add("recent-activity-card");
  if (handlers.onPage) {
    const more = button(
      d,
      "View all →",
      () => handlers.onPage("mastery"),
      "text-link card-link",
    );
    card.querySelector(".dashboard-card-heading").append(more);
  }
  if (!a.recent.length) {
    const empty = el(d, "div", "", "activity-empty");
    empty.append(
      icon(d, "trail"),
      el(d, "strong", "Your activity starts here"),
      el(
        d,
        "p",
        "Finish a Practice exercise or a task, and your progress will appear here.",
      ),
    );
    card.append(empty);
  } else {
    const list = el(d, "ol", "", "activity-list");
    for (const event of a.recent.slice(0, handlers.activityLimit ?? 4)) {
      let lesson;
      try {
        lesson = getLevel(event.lessonKey);
      } catch {
        continue;
      }
      const li = el(d, "li", "", "activity-item");
      const mark = el(
        d,
        "span",
        "",
        `activity-mark ${event.stage === "practice" ? "practice-mark" : "task-mark"}`,
      );
      mark.append(icon(d, event.stage === "practice" ? "play" : "check"));
      const copy = el(d, "div");
      const title =
        event.kind === "completed"
          ? "Completed a mission"
          : event.stage === "practice"
            ? "Completed a practice"
            : "Revisited a mission";
      copy.append(el(d, "strong", title));
      const link = button(
        d,
        lesson.title,
        () => handlers.onLesson?.(lesson.id),
        "activity-lesson",
      );
      link.disabled = !selectCanNavigateTo(state, lesson.id);
      copy.append(link);
      const time = el(d, "time", eventTime(event.occurredAt, handlers.now));
      time.dateTime = event.occurredAt;
      li.append(mark, copy, time);
      list.append(li);
    }
    card.append(list);
  }
  return card;
}

export function createHeatmapCard(d, state, handlers = {}) {
  const a = selectActivity(state, { now: handlers.now });
  const card = dashboardCard(
    d,
    "Learning activity",
    "Your practice over the last 12 weeks.",
    "calendar",
  );
  card.classList.add("heatmap-card");
  const labels = el(d, "div", "", "heatmap-months");
  const months = [
    ...new Set(
      a.heatmap.map((cell) =>
        new Date(`${cell.date}T12:00:00`).toLocaleDateString([], {
          month: "short",
        }),
      ),
    ),
  ];
  for (const month of months) labels.append(el(d, "span", month));
  const chart = el(d, "div", "", "heatmap-chart");
  const weekdays = el(d, "div", "", "heatmap-weekdays");
  ["Mon", "", "Wed", "", "Fri", "", "Sun"].forEach((day) =>
    weekdays.append(el(d, "span", day)),
  );
  const activeInView = a.heatmap.filter((x) => x.active).length;
  const cells = el(d, "div", "", "heatmap-cells");
  cells.setAttribute("role", "img");
  cells.setAttribute(
    "aria-label",
    `${activeInView} active learning ${activeInView === 1 ? "day" : "days"} in the last 12 weeks`,
  );
  for (const day of a.heatmap) {
    const cell = el(
      d,
      "span",
      "",
      `heatmap-cell ${day.isToday ? "is-today" : ""} ${day.isFuture ? "is-future" : ""}`,
    );
    cell.dataset.intensity = Math.min(4, day.count);
    cell.title = `${day.date}: ${day.count} successful ${day.count === 1 ? "exercise" : "exercises"}`;
    cells.append(cell);
  }
  chart.append(weekdays, cells);
  const footer = el(d, "div", "", "heatmap-footer");
  const legend = el(d, "span", "", "heatmap-legend");
  legend.append(el(d, "span", "Less"));
  for (let i = 0; i < 5; i++) {
    const cell = el(d, "i", "", "heatmap-cell");
    cell.dataset.intensity = i;
    legend.append(cell);
  }
  legend.append(el(d, "span", "More"));
  footer.append(
    legend,
    el(
      d,
      "span",
      `${a.activeDays} recorded active ${a.activeDays === 1 ? "day" : "days"}`,
    ),
  );
  card.append(labels, chart, footer);
  if (!a.hasHistory)
    card.append(
      el(
        d,
        "p",
        "Activity tracking starts with your next successful exercise. Earlier course totals stay intact.",
        "card-description activity-history-note",
      ),
    );
  const details = el(d, "details", "", "activity-dates");
  details.append(el(d, "summary", "Activity by date"));
  const rows = el(d, "ul");
  for (const day of a.heatmap.filter((x) => x.active).reverse())
    rows.append(
      el(
        d,
        "li",
        `${day.date}: ${day.practicePasses} practice passes, ${day.taskPasses} task passes`,
      ),
    );
  if (!rows.children.length)
    rows.append(el(d, "li", "No recorded practice yet."));
  details.append(rows);
  card.append(details);
  return card;
}

export function createMilestoneCard(d, state, handlers = {}) {
  const current = nextMission(state),
    unit = UNITS.find((u) => u.id === current.unitId);
  const missions = levels.filter((l) => l.unitId === unit.id),
    done = missions.filter((l) => state.completed[l.id]).length;
  const card = dashboardCard(
    d,
    "Next milestone",
    done === missions.length
      ? "A summit worth celebrating."
      : "Keep going. One useful skill at a time.",
    "target",
  );
  card.classList.add("milestone-card");
  const box = el(d, "div", "", "milestone-box");
  const mark = el(d, "span", "", "icon-tile");
  mark.append(icon(d, "target"));
  const copy = el(d, "div");
  copy.append(
    el(d, "strong", `Complete Unit ${unit.id}`),
    el(d, "p", unit.title),
  );
  box.append(mark, copy);
  const line = el(d, "div", "", "milestone-progress");
  const progress = d.createElement("progress");
  progress.max = missions.length;
  progress.value = done;
  progress.setAttribute(
    "aria-label",
    `${unit.title}: ${done} of ${missions.length} complete`,
  );
  line.append(progress, el(d, "span", `${done} / ${missions.length}`));
  card.append(box, line);
  if (handlers.onLesson)
    card.append(
      button(
        d,
        done === missions.length
          ? "Revisit your work →"
          : "Continue this unit →",
        () => handlers.onLesson(current.id),
        "text-link milestone-link",
      ),
    );
  return card;
}

export function createProjectsCard(d, state, handlers = {}) {
  const projects = selectPortfolio(state);
  const card = dashboardCard(
    d,
    "Recent projects",
    "Small experiments. Real things you built.",
    "portfolio",
  );
  card.classList.add("projects-card");
  if (!projects.length) {
    card.append(
      el(
        d,
        "p",
        "Your first project is ahead. Keep learning, and the things you build will find a home here.",
        "card-description",
      ),
    );
    card.append(
      button(
        d,
        "Explore your path →",
        () => handlers.onPage?.("trail"),
        "text-link",
      ),
    );
  }
  const recent = projects
    .sort(
      (left, right) =>
        Date.parse(right.savedAt) - Date.parse(left.savedAt) ||
        right.levelId - left.levelId,
    )
    .slice(0, 3);
  for (const project of recent) {
    const b = button(
      d,
      "",
      () => handlers.onLesson?.(project.levelId),
      "project-summary-link",
    );
    b.append(
      icon(d, "portfolio"),
      el(d, "strong", project.title),
      el(d, "span", `Revision ${project.revision}`),
    );
    card.append(b);
  }
  return card;
}

export const dashboardWidgets = {
  progress: createProgressCard,
  streak: createStreakCard,
  activity: createActivityCard,
  milestone: createMilestoneCard,
};
