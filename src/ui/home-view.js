import {
  selectActivity,
  selectMastery,
  selectPortfolio,
  selectProgress,
} from "../state/selectors.js";
import { el, button, icon } from "./dom.js";
import {
  nextMission,
  metricTile,
  createStreakCard,
  createHeatmapCard,
  createActivityCard,
  createMilestoneCard,
  createProjectsCard,
  dashboardCard,
} from "./dashboard-widgets.js";

export function renderHomePage(d, body, state, handlers) {
  const next = nextMission(state),
    p = selectProgress(state),
    a = selectActivity(state, { now: handlers.now }),
    m = selectMastery(state);
  const hero = el(d, "section", "", "home-hero field-card");
  const copy = el(d, "div", "", "home-hero-copy");
  copy.append(
    el(d, "p", "Python Quest · Guided course", "eyebrow"),
    el(
      d,
      "h2",
      state.onboardingComplete
        ? "Welcome back. Keep climbing."
        : "Welcome to Trailcraft.",
    ),
    el(
      d,
      "p",
      "Follow a worked example, then write and run your own Python.",
      "hero-description",
    ),
  );
  const actions = el(d, "div", "", "hero-actions");
  const resume = button(
    d,
    state.onboardingComplete ? "Continue learning" : "Start learning",
    () => handlers.onLesson(next.id),
    "primary-button",
  );
  resume.dataset.action = "continue-learning";
  resume.append(icon(d, "arrow"));
  const map = button(
    d,
    "Explore your trail",
    () => handlers.onPage?.("trail"),
    "secondary-button",
  );
  map.dataset.destination = "trail";
  actions.append(resume, map);
  copy.append(
    actions,
    el(d, "p", "160 missions · 19 units · your own pace", "hero-footnote"),
  );
  const quote = el(d, "div", "", "hero-quote");
  quote.append(
    el(d, "span", "“Small steps today.\nBig opportunities tomorrow.”"),
    el(d, "small", "— Trailcraft"),
  );
  hero.append(copy, quote);
  body.append(hero);
  const practicePort = import.meta.env.VITE_TRAILCRAFT_PRACTICE_PORT;
  if (practicePort) {
    const practice = el(d, "div", "", "practice-invite field-card");
    const details = el(d, "div");
    details.append(
      el(
        d,
        "strong",
        `Optional practice · ${import.meta.env.VITE_TRAILCRAFT_QUESTS} quests`,
      ),
      el(
        d,
        "p",
        "Explore six regions. RPG progress saves separately from your course.",
      ),
    );
    const link = el(d, "a", "Open practice RPG");
    link.href = `http://127.0.0.1:${practicePort}/`;
    link.append(icon(d, "arrow"));
    practice.append(icon(d, "trail"), details, link);
    body.append(practice);
  }
  const stats = el(d, "div", "", "home-stats");
  stats.append(
    metricTile(d, a.currentStreak, "Day streak", "flame", "orange"),
    metricTile(d, p.completed, "Missions completed", "shelf"),
    metricTile(
      d,
      selectPortfolio(state).length,
      "Project milestones",
      "learn",
      "blue",
    ),
    metricTile(d, p.trailTokens, "Trail Tokens", "spark", "gold"),
  );
  body.append(stats);
  const layout = el(d, "div", "", "home-dashboard");
  const main = el(d, "div", "", "dashboard-main");
  const nextCard = dashboardCard(
    d,
    "Pick up where you left off",
    `Unit ${next.unitId} · Mission ${next.id}`,
    "learn",
  );
  nextCard.classList.add("resume-card");
  nextCard.append(
    el(d, "h3", next.title, "resume-title"),
    el(d, "p", next.objective),
  );
  const stagePath = el(d, "div", "", "learning-stage-path");
  ["Understand the example", "Write your own code", "Try it yourself"].forEach(
    (title, i) => {
      const step = el(d, "span");
      step.append(el(d, "b", String(i + 1)), el(d, "span", title));
      stagePath.append(step);
    },
  );
  nextCard.append(
    stagePath,
    button(d, "Open mission →", () => handlers.onLesson(next.id), "text-link"),
  );
  main.append(
    nextCard,
    createHeatmapCard(d, state, handlers),
    createProjectsCard(d, state, handlers),
  );
  const aside = el(d, "aside", "", "dashboard-aside");
  aside.append(
    createStreakCard(d, state, handlers),
    createMilestoneCard(d, state, handlers),
    createActivityCard(d, state, handlers),
  );
  layout.append(main, aside);
  body.append(layout);
  const shortcuts = el(d, "div", "", "home-shortcuts");
  for (const [page, kind, title, description] of [
    [
      "shelf",
      "shelf",
      "Your Study Shelf",
      "A reminder for every step of the journey.",
    ],
    ["notes", "notes", "Make a note", "Keep the ideas that clicked."],
    [
      "mastery",
      "mastery",
      "See your growth",
      `${m.runs} ${m.runs === 1 ? "run" : "runs"}, ${m.hintsUsed} ${m.hintsUsed === 1 ? "hint" : "hints"}, and every small win.`,
    ],
  ]) {
    const link = button(
      d,
      "",
      () => handlers.onPage?.(page),
      "shortcut-card field-card",
    );
    const text = el(d, "span");
    text.append(el(d, "strong", title), el(d, "span", description));
    link.append(icon(d, kind), text, icon(d, "arrow"));
    shortcuts.append(link);
  }
  body.append(shortcuts);
}
