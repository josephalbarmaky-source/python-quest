import { TOTAL_LEVELS, UNITS } from "../curriculum/structure.js";
import { selectActivity, selectProgress } from "../state/selectors.js";
import { el, button, icon, richText } from "./dom.js";
import {
  createHeatmapPanel,
  createRecentPanel,
  createStreakPanel,
  metric,
  nextMission,
  panel,
  progressBar,
} from "./dashboard-widgets.js";

function startLink(d, kind, title, description, onClick) {
  const link = button(d, "", onClick, "start-link");
  const copy = el(d, "span");
  copy.append(el(d, "strong", title), el(d, "span", description, "muted"));
  // The bottom bar has these on a phone.
  link.dataset.pageLink = "";
  link.append(icon(d, kind), copy);
  return link;
}

export function renderHomePage(d, body, state, handlers) {
  const next = nextMission(state);
  const progress = selectProgress(state);
  const activity = selectActivity(state, { now: handlers.now });
  const unit = UNITS.find(({ id }) => id === next.unitId);

  const banner = el(d, "header", "", "welcome-banner");
  banner.append(
    el(d, "h1", "Trailcraft"),
    el(
      d,
      "p",
      state.onboardingComplete
        ? "Welcome back. Your next mission is ready."
        : "Python Quest: learn Python by writing it, one small mission at a time.",
    ),
  );

  const start = panel(d, "Start", "start-panel");
  const resume = button(d, "", () => handlers.onLesson(next.id), "resume-card");
  resume.dataset.action = "continue-learning";
  const resumeCopy = el(d, "span");
  resumeCopy.append(
    el(
      d,
      "span",
      `${state.onboardingComplete ? "Continue" : "Start here"} · Mission ${next.id}`,
      "resume-label",
    ),
    el(d, "strong", next.title),
    richText(d, "span", next.challenge.goal, "muted"),
  );
  resume.append(icon(d, "play"), resumeCopy);
  const trail = startLink(
    d,
    "trail",
    "Trail Map",
    `All ${TOTAL_LEVELS} missions in ${UNITS.length} units`,
    () => handlers.onPage?.("trail"),
  );
  trail.dataset.destination = "trail";
  start.append(
    resume,
    trail,
    startLink(
      d,
      "shelf",
      "Study Shelf",
      "Look up Python you have learned",
      () => handlers.onPage?.("shelf"),
    ),
    startLink(d, "notes", "Notes", "Write down what you want to remember", () =>
      handlers.onPage?.("notes"),
    ),
  );
  const practicePort = import.meta.env.VITE_TRAILCRAFT_PRACTICE_PORT;
  if (practicePort) {
    const link = el(d, "a", "", "start-link");
    link.href = `http://127.0.0.1:${practicePort}/`;
    const copy = el(d, "span");
    copy.append(
      el(d, "strong", "Open practice RPG"),
      el(
        d,
        "span",
        `Optional game with ${import.meta.env.VITE_TRAILCRAFT_QUESTS} quests. Its progress is saved separately.`,
        "muted",
      ),
    );
    link.append(icon(d, "practice"), copy);
    start.append(link);
  }

  const overview = panel(d, "Your progress", "progress-panel");
  const unitLevels = unit.levelRange.end - unit.levelRange.start + 1;
  const unitDone = Object.keys(state.completed).filter(
    (id) => id >= unit.levelRange.start && id <= unit.levelRange.end,
  ).length;
  const bars = el(d, "div", "", "progress-lines");
  for (const [label, value, max] of [
    ["Whole course", progress.completed, progress.total],
    [`Unit ${unit.id}: ${unit.title}`, unitDone, unitLevels],
  ]) {
    const line = el(d, "div", "", "progress-line");
    line.append(
      el(d, "span", label),
      el(d, "span", `${value} / ${max}`, "muted"),
      progressBar(d, value, max, label),
    );
    bars.append(line);
  }
  const metrics = el(d, "div", "", "metrics");
  metrics.append(
    metric(d, activity.currentStreak, "day streak", "flame"),
    metric(d, progress.trailTokens, "tokens", "token"),
    metric(d, progress.badges.length, "badges", "badge"),
  );
  overview.append(bars, metrics);

  const left = el(d, "div", "", "home-column");
  left.append(start);
  const right = el(d, "div", "", "home-column");
  right.append(
    overview,
    createStreakPanel(d, state, handlers),
    createHeatmapPanel(d, state, handlers),
    createRecentPanel(d, state, { ...handlers, limit: 3 }),
  );
  const columns = el(d, "div", "", "home-columns");
  columns.append(left, right);
  body.append(banner, columns);
}
