import { levels, getLevel } from "../curriculum/index.js";
import { UNITS } from "../curriculum/structure.js";
import {
  selectCanNavigateTo,
  selectProgress,
  selectMastery,
  selectPortfolio,
  selectActivity,
} from "../state/selectors.js";
import { el, button, icon } from "./dom.js";
import { renderHomePage } from "./home-view.js";
import { renderTrailPage } from "./trail-view.js";
import {
  dashboardWidgets,
  dashboardCard,
  metricTile,
  createStreakCard,
  createHeatmapCard,
  createActivityCard,
  createMilestoneCard,
  createProjectsCard,
  nextMission,
} from "./dashboard-widgets.js";

const PAGE_COPY = {
  trail: [
    "YOUR LEARNING JOURNEY",
    "Trail Map",
    "Follow the path. Build real skills. One step at a time.",
  ],
  shelf: [
    "A PLACE TO RETURN TO",
    "Study Shelf",
    "The ideas, syntax, and reminders you need along the way.",
  ],
  notes: [
    "MAKE THE IDEAS YOURS",
    "Notes",
    "Your observations, questions, and small discoveries.",
  ],
  mastery: [
    "LOOK HOW FAR YOU HAVE COME",
    "Mastery",
    "Track your progress. Celebrate your growth. Keep building.",
  ],
  portfolio: [
    "BUILT BY YOU",
    "Portfolio",
    "Working projects, saved as you complete them.",
  ],
  settings: ["YOUR WORKSPACE", "Settings", "Make room for the way you learn."],
  archive: [
    "YOUR PREVIOUS COURSE",
    "Previous-course archive",
    "Your earlier drafts, notes, solutions, and project snapshots are preserved here.",
  ],
};
function card(d, title, copy = "") {
  const c = el(d, "section", "", "field-card content-card");
  c.append(el(d, "h2", title));
  if (copy) c.append(el(d, "p", copy, "muted"));
  return c;
}
function heading(d, page) {
  const [eyebrow, title, description] = PAGE_COPY[page] ?? PAGE_COPY.trail;
  const h = el(d, "header", "", "page-heading mountain-banner");
  h.append(
    el(d, "p", eyebrow, "eyebrow"),
    el(d, "h2", title),
    el(d, "p", description),
  );
  return h;
}
function progress(d, value, max, label = "Progress") {
  const p = d.createElement("progress");
  p.max = max || 1;
  p.value = value;
  p.setAttribute("aria-label", `${label}: ${value} of ${max}`);
  return p;
}
function unitProgress(state, unit) {
  const unitLevels = levels.filter((l) => l.unitId === unit.id);
  return {
    unitLevels,
    done: unitLevels.filter((l) => state.completed[l.id]).length,
  };
}
function shelfPage(d, body, state, { onLesson }) {
  const filter = el(d, "input");
  filter.type = "search";
  filter.placeholder = "Find a concept or unit…";
  filter.setAttribute("aria-label", "Search Study Shelf");
  filter.className = "page-search";
  body.append(filter);
  const grid = el(d, "div", "", "shelf-grid");
  for (const unit of UNITS) {
    const s = unit.shelf ?? {};
    const c = card(d, unit.title, s.summary ?? s.overview ?? "");
    c.dataset.search = [unit.title, JSON.stringify(s)].join(" ").toLowerCase();
    c.prepend(
      el(d, "p", `UNIT ${String(unit.id).padStart(2, "0")}`, "eyebrow"),
    );
    const content = el(d, "details");
    content.append(el(d, "summary", "Open study notes"));
    for (const key of ["concepts", "syntax", "examples", "commonMistakes"]) {
      const entries = s[key];
      if (!entries) continue;
      content.append(
        el(
          d,
          "h3",
          {
            concepts: "Key ideas",
            syntax: "Syntax reminders",
            examples: "A different example",
            commonMistakes: "Common mistakes",
          }[key],
        ),
      );
      const items = Array.isArray(entries) ? entries : [entries];
      for (const item of items) {
        if (typeof item === "string") content.append(el(d, "p", item));
        else {
          if (item.title) content.append(el(d, "h4", item.title));
          if (item.code) content.append(el(d, "pre", item.code, "lesson-code"));
          if (item.stdout || item.output)
            content.append(
              el(d, "pre", item.stdout ?? item.output, "lesson-output"),
            );
          content.append(
            el(
              d,
              "p",
              item.explanation ??
                item.description ??
                item.meaning ??
                item.text ??
                "",
            ),
          );
        }
      }
    }
    const unitLessons = levels.filter((l) => l.unitId === unit.id);
    content.append(el(d, "h3", "Learn it in context"));
    for (const lesson of unitLessons) {
      const accessible = selectCanNavigateTo(state, lesson.id);
      const link = button(
        d,
        `${lesson.title}${accessible ? "" : " · unlock earlier missions"}`,
        () => onLesson(lesson.id),
        "text-link",
      );
      link.disabled = !accessible;
      content.append(link);
    }
    c.append(content);
    grid.append(c);
  }
  filter.oninput = () => {
    for (const c of grid.children)
      c.hidden = !c.dataset.search.includes(filter.value.toLowerCase());
  };
  body.append(grid);
}
function notesPage(d, body, state, { onNote, onLesson }) {
  const current = getLevel(state.currentLevelId);
  const editor = card(
    d,
    `Notes for ${current.title}`,
    "Write a reminder in your own words. Notes stay on this device.",
  );
  const input = el(d, "textarea");
  input.value = state.notes[current.id]?.text ?? "";
  input.maxLength = 5000;
  input.rows = 6;
  input.setAttribute("aria-label", "Lesson note");
  input.placeholder = "What clicked? What do you want to practise again?";
  const status = el(d, "p", "", "muted");
  status.setAttribute("role", "status");
  status.id = "note-save-status";
  const save = button(
    d,
    "Save note",
    () => {
      onNote(current.id, input.value);
    },
    "primary-button",
  );
  save.dataset.action = "save-note";
  editor.append(input, save, status);
  body.append(editor);
  const notes = Object.entries(state.notes).filter(([, n]) => n.text?.trim());
  const grid = el(d, "div", "", "notes-grid");
  if (!notes.length)
    grid.append(
      card(
        d,
        "Your notebook starts here",
        "A question is a useful note, too. Save your first one above.",
      ),
    );
  for (const [id, note] of notes) {
    const level = getLevel(Number(id));
    const c = card(d, level.title);
    c.append(
      el(d, "p", note.text, "saved-note"),
      button(d, "Open mission →", () => onLesson(level.id), "text-link"),
    );
    grid.append(c);
  }
  body.append(grid);
}
function masteryPage(d, body, state, handlers) {
  const p = selectProgress(state),
    m = selectMastery(state),
    a = selectActivity(state, { now: handlers.now });
  const top = el(d, "div", "", "mastery-overview");
  const identity = dashboardCard(
    d,
    "Your Python journey",
    "Curious. Consistent. Learning by doing.",
  );
  identity.classList.add("journey-profile");
  const avatar = el(d, "div", "", "journey-avatar");
  avatar.append(icon(d, "trail"));
  identity.prepend(avatar);
  identity.append(
    el(
      d,
      "p",
      `Working on Unit ${nextMission(state).unitId} · ${nextMission(state).title}`,
      "card-description",
    ),
  );
  const tags = el(d, "div", "", "profile-tags");
  ["Learner", "Builder", "Problem solver"].forEach((tag) =>
    tags.append(el(d, "span", tag)),
  );
  identity.append(tags);
  const stats = el(d, "div", "", "mastery-stat-tiles");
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
    metricTile(d, state.badges.length, "Badges earned", "trophy", "gold"),
  );
  top.append(identity, stats);
  body.append(top);
  const grid = el(d, "div", "", "mastery-dashboard");
  const skills = dashboardCard(
    d,
    "Skill mastery",
    "Progress through the ideas you have practised.",
    "mastery",
  );
  const more = el(d, "details", "", "more-unit-skills");
  more.append(el(d, "summary", "View all 19 units"));
  for (const [i, unit] of UNITS.entries()) {
    const { done, unitLevels } = unitProgress(state, unit);
    const row = el(d, "div", "", "mastery-skill-row");
    const mark = el(d, "span", "", "skill-mark");
    mark.append(
      icon(
        d,
        ["learn", "target", "shelf", "notes", "spark", "portfolio"][i % 6],
      ),
    );
    const copy = el(d, "div");
    copy.append(
      el(d, "span", unit.title),
      progress(d, done, unitLevels.length, unit.title),
    );
    row.append(
      mark,
      copy,
      el(d, "span", `${Math.round((done / unitLevels.length) * 100)}%`),
    );
    (i < 6 ? skills : more).append(row);
  }
  skills.append(more);
  const badges = dashboardCard(
    d,
    "Your badges",
    "Earned by completing unit checkpoints.",
    "trophy",
  );
  const badgeGrid = el(d, "div", "", "badges-grid refined-badges");
  if (!state.badges.length)
    badges.append(
      el(
        d,
        "p",
        "Your first badge is waiting at the end of Unit 1.",
        "card-description",
      ),
    );
  for (const badge of state.badges) {
    const b = el(d, "div", "", "badge");
    b.append(
      icon(d, "trophy"),
      el(
        d,
        "strong",
        typeof badge === "string" ? badge : (badge.name ?? badge.id),
      ),
    );
    if (state.legacyRewards?.badges?.includes(badge))
      b.append(el(d, "small", "Previous course"));
    badgeGrid.append(b);
  }
  if (!state.badges.length)
    for (const [index, level] of levels
      .filter((level) => level.reward.badgeId)
      .slice(0, 3)
      .entries()) {
      const item = el(d, "div", "", "unearned-badge");
      item.append(
        icon(d, ["trail", "learn", "target"][index]),
        el(d, "span", level.reward.badgeId),
        el(d, "small", "Ahead on your trail"),
      );
      badgeGrid.append(item);
    }
  badges.append(badgeGrid);
  const center = el(d, "div", "", "dashboard-main");
  center.append(
    createHeatmapCard(d, state, handlers),
    createActivityCard(d, state, {
      ...handlers,
      activityLimit: 8,
      onPage: null,
    }),
  );
  const aside = el(d, "aside", "", "dashboard-aside");
  aside.append(badges, createStreakCard(d, state, handlers));
  grid.append(skills, center, aside);
  body.append(grid);
  const bottom = el(d, "div", "", "mastery-bottom");
  bottom.append(
    createProjectsCard(d, state, handlers),
    createMilestoneCard(d, state, handlers),
  );
  body.append(bottom);
  const detail = dashboardCard(
    d,
    "Every effort counts",
    "Only independent tasks count toward course completion.",
  );
  const totals = el(d, "div", "", "effort-totals");
  totals.append(
    metricTile(d, m.runs, "Code runs", "learn"),
    metricTile(d, m.hintsUsed, "Hints explored", "notes"),
    metricTile(d, p.trailTokens, "Lifetime Trail Tokens", "spark", "gold"),
  );
  detail.append(
    totals,
    el(
      d,
      "p",
      `${m.taskRuns} task attempts · ${m.practiceRuns} practice runs · ${m.learningRuns} worked-example runs`,
      "card-description",
    ),
  );
  body.append(detail);
}

function portfolioPage(d, body, state, { onLesson }) {
  const projects = selectPortfolio(state);
  if (!projects.length) {
    const c = card(
      d,
      "Your first project is ahead",
      "As you complete project missions, your passing code is saved here. You can return to it and continue building.",
    );
    c.append(
      icon(d, "portfolio"),
      button(
        d,
        "Keep learning →",
        () => onLesson(state.currentLevelId),
        "primary-button",
      ),
    );
    body.append(c);
  }
  for (const project of projects) {
    const c = card(
      d,
      project.title,
      `Revision ${project.revision} · Saved ${new Date(project.savedAt).toLocaleDateString()}`,
    );
    const details = el(d, "details");
    details.append(
      el(d, "summary", "View saved Python"),
      el(d, "pre", project.code, "lesson-code"),
    );
    c.append(
      details,
      button(
        d,
        "Continue project →",
        () => onLesson(project.levelId),
        "primary-button",
      ),
    );
    body.append(c);
  }
}
function settingsPage(
  d,
  body,
  state,
  { onSettings, onReset, onArchive, onExport, onImport },
) {
  const c = card(
    d,
    "Make yourself comfortable",
    "Changes apply immediately and are saved on this device.",
  );
  for (const [name, title, choices] of [
    [
      "theme",
      "Appearance",
      [
        ["dark", "Midnight violet"],
        ["light", "Daylight"],
        ["decoder", "Decoder blue-green"],
      ],
    ],
    [
      "fontScale",
      "Text size",
      [
        ["normal", "Standard"],
        ["large", "Large (115%)"],
      ],
    ],
    [
      "motion",
      "Motion",
      [
        ["system", "Follow system"],
        ["reduced", "Reduced motion"],
        ["full", "Full motion"],
      ],
    ],
  ]) {
    const group = el(d, "fieldset", "", "settings-group");
    group.append(el(d, "legend", title));
    for (const [value, label] of choices) {
      const wrapper = el(d, "label", "", "settings-option");
      const input = el(d, "input");
      input.type = "radio";
      input.name = name;
      input.value = value;
      input.checked = state.settings[name] === value;
      input.onchange = () => onSettings({ [name]: value });
      wrapper.append(input, d.createTextNode(label));
      group.append(wrapper);
    }
    c.append(group);
  }
  c.append(
    el(
      d,
      "p",
      "Browser zoom is always available. In the editor, Ctrl+M allows Tab to move focus to the next control.",
      "muted",
    ),
  );
  body.append(c);
  const saves = card(
    d,
    "Your work belongs to you",
    "Your code and progress are stored locally. Export a copy to keep a portable backup.",
  );
  const picker = el(d, "input");
  picker.type = "file";
  picker.accept = ".json,application/json";
  picker.hidden = true;
  picker.onchange = () => {
    const file = picker.files?.[0];
    picker.value = "";
    if (file) onImport?.(file);
  };
  saves.append(
    button(d, "Export saved work", onExport),
    button(d, "Import saved work", () => picker.click()),
    picker,
    el(
      d,
      "p",
      "To restore a 160-mission course backup, import into an empty browser profile before starting a lesson.",
      "muted",
    ),
    button(d, "Open previous-course archive", onArchive),
  );
  let exportStatus = d.getElementById("export-status");
  if (!exportStatus) {
    exportStatus = el(d, "p", "", "export-status");
    exportStatus.id = "export-status";
    exportStatus.setAttribute("role", "status");
    exportStatus.hidden = true;
  }
  saves.append(exportStatus);
  body.append(saves);
  const reset = card(
    d,
    "Start over",
    "Clear new-course work after making a backup. Imported completion credits, previous-course archive, and legacy tokens and badges remain.",
  );
  reset.append(button(d, "Clear new-course work", onReset, "danger-button"));
  body.append(reset);
}
function archivePage(d, body, state) {
  const archive = state.archive;
  const requestedId =
    d.defaultView?.location.hash.match(/^#\/archive\/(\d+)$/)?.[1];
  const records = (archive?.lessons ?? []).filter(
    (record) =>
      record.note?.text ||
      record.draft ||
      record.completion ||
      record.projectSnapshot ||
      String(record.legacyLevelId) === requestedId,
  );
  const overview = card(
    d,
    "Preserved, with context",
    `${records.filter((record) => record.note?.text || record.draft || record.completion || record.projectSnapshot).length} saved previous-course records. ${state.legacyRewards?.xp ?? 0} historical Trail Tokens. Original completion does not automatically imply the new task is equivalent.`,
  );
  body.append(overview);
  if (!records.length) {
    body.append(
      card(
        d,
        "No previous-course work",
        "This device has no legacy save to archive.",
      ),
    );
    return;
  }
  for (const record of records) {
    const details = el(d, "details", "", "archive-record field-card");
    details.id = `legacy-${record.legacyLevelId}`;
    const requested =
      d.defaultView?.location.hash.match(/^#\/archive\/(\d+)$/)?.[1];
    details.open = requested === String(record.legacyLevelId);
    details.append(
      el(
        d,
        "summary",
        `Previous lesson ${record.legacyLevelId}: ${record.title}`,
      ),
    );
    for (const [label, data] of [
      ["Note", record.note?.text ?? record.note],
      ["Draft", record.draft?.code ?? record.draft],
      ["Passing solution", record.completion?.passingCode],
      ["Project snapshot", record.projectSnapshot?.code],
    ]) {
      if (typeof data === "string" && data) {
        details.append(
          el(d, "h3", label),
          el(
            d,
            label === "Note" ? "p" : "pre",
            data,
            label === "Note" ? "saved-note" : "lesson-code",
          ),
        );
      }
    }
    body.append(details);
  }
}
export function renderPage(host, page, state, handlers) {
  const d = host.ownerDocument;
  const body = el(d, "div", "", `page-content page-${page}`);
  if (page !== "home") body.append(heading(d, page));
  handlers = { ...handlers, widgets: dashboardWidgets };
  (
    ({
      home: renderHomePage,
      trail: renderTrailPage,
      shelf: shelfPage,
      notes: notesPage,
      mastery: masteryPage,
      portfolio: portfolioPage,
      settings: settingsPage,
      archive: archivePage,
    })[page] ?? renderTrailPage
  )(d, body, state, handlers);
  host.replaceChildren(body);
  return body;
}
