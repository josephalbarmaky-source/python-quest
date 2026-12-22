import { IN_CLAUDE } from "../app/edition.js";
import { levels, getLevel } from "../curriculum/index.js";
import { UNITS } from "../curriculum/structure.js";
import {
  selectCanNavigateTo,
  selectProgress,
  selectMastery,
  selectPortfolio,
  selectActivity,
} from "../state/selectors.js";
import { el, button, icon, richText } from "./dom.js";
import { renderHomePage } from "./home-view.js";
import { renderTrailPage } from "./trail-view.js";
import {
  createHeatmapPanel,
  createRecentPanel,
  createStreakPanel,
  metric,
  panel,
  progressBar,
} from "./dashboard-widgets.js";

const PAGE_COPY = {
  trail: ["Trail Map", "Choose a mission to see what it asks."],
  shelf: ["Study Shelf", "Python you can look up at any time."],
  notes: [
    "Notes",
    `Your own reminders, saved ${IN_CLAUDE ? "to your Claude account" : "on this device"}.`,
  ],
  mastery: ["Mastery", "What you have done so far."],
  portfolio: ["Portfolio", "The project code you finished."],
  settings: ["Settings", "Changes apply right away."],
  archive: [
    "Previous course",
    "Your work from the older version of this course.",
  ],
};

function heading(d, page) {
  const [title, description] = PAGE_COPY[page] ?? PAGE_COPY.trail;
  const node = el(d, "header", "", "page-heading");
  node.append(el(d, "h1", title), el(d, "p", description, "muted"));
  return node;
}

// A list on the left and the selected item on the right, like an explorer.
function explorer(d, body, items, { label, selected, render, filter = "" }) {
  const layout = el(d, "div", "", "explorer");
  const side = el(d, "nav", "", "explorer-list");
  side.setAttribute("aria-label", label);
  const detail = el(d, "section", "", "explorer-detail");
  detail.tabIndex = 0;
  detail.setAttribute("aria-label", `${label}: selected item`);
  const rows = el(d, "div", "", "explorer-rows");
  const buttons = items.map((item) => {
    const row = button(d, "", () => show(item), "explorer-row");
    row.append(el(d, "span", item.title));
    if (item.note) row.append(el(d, "span", item.note, "muted"));
    row.dataset.item = item.id;
    return row;
  });
  rows.append(...buttons);
  if (filter) {
    const search = el(d, "input");
    search.type = "search";
    search.placeholder = filter;
    search.setAttribute("aria-label", filter);
    search.oninput = () => {
      const query = search.value.trim().toLowerCase();
      buttons.forEach((row, index) => {
        row.hidden = !`${items[index].title} ${items[index].search ?? ""}`
          .toLowerCase()
          .includes(query);
      });
    };
    side.append(search);
  }
  side.append(rows);
  layout.append(side, detail);
  body.append(layout);
  function show(item) {
    buttons.forEach((row, index) =>
      row.setAttribute("aria-current", String(items[index] === item)),
    );
    detail.replaceChildren();
    render(detail, item);
  }
  show(items.find(({ id }) => String(id) === String(selected)) ?? items[0]);
  return layout;
}

function codeBlock(d, text, label) {
  const node = el(d, "pre", text, "code-block");
  node.tabIndex = 0;
  node.setAttribute("aria-label", label);
  return node;
}

function emptyPage(d, body, kind, title, copy, action) {
  const node = el(d, "section", "", "empty-page");
  node.append(icon(d, kind), el(d, "h2", title), el(d, "p", copy, "muted"));
  if (action) node.append(action);
  body.append(node);
}

function shelfPage(d, body, state, { onLesson, openItem }) {
  const current = getLevel(state.currentLevelId).unitId;
  explorer(
    d,
    body,
    UNITS.map((unit) => ({
      id: unit.id,
      title: `${unit.id}. ${unit.title}`,
      search: JSON.stringify(unit.shelf ?? {}),
      unit,
    })),
    {
      label: "Study Shelf",
      selected: openItem ?? current,
      filter: "Find a topic",
      render(detail, { unit }) {
        const shelf = unit.shelf ?? {};
        const left = el(d, "div", "", "shelf-column");
        const right = el(d, "div", "", "shelf-column");
        left.append(
          el(d, "h2", unit.title),
          richText(d, "p", shelf.summary ?? ""),
          el(d, "h3", "How to write it"),
          codeBlock(d, (shelf.syntax ?? []).join("\n"), "Syntax"),
          el(d, "h3", "Watch out for"),
        );
        const mistakes = el(d, "ul");
        for (const mistake of shelf.commonMistakes ?? [])
          mistakes.append(richText(d, "li", mistake));
        left.append(mistakes);
        for (const example of shelf.examples ?? []) {
          right.append(
            el(d, "h3", "Example"),
            codeBlock(d, example.code, "Example code"),
          );
          if (example.inputs?.length)
            right.append(
              el(d, "p", "Input", "muted"),
              codeBlock(d, example.inputs.join("\n"), "Example input"),
            );
          right.append(
            el(d, "p", "It prints", "muted"),
            codeBlock(d, example.stdout, "Example output"),
            richText(d, "p", example.explanation ?? ""),
          );
        }
        const missions = el(d, "div", "", "shelf-missions");
        for (const level of levels.filter(({ unitId }) => unitId === unit.id)) {
          const link = button(
            d,
            level.title,
            () => onLesson(level.id),
            "chip-button",
          );
          link.disabled = !selectCanNavigateTo(state, level.id);
          if (link.disabled) link.title = "Finish earlier missions first";
          missions.append(link);
        }
        left.append(el(d, "h3", "Missions"), missions);
        detail.append(left, right);
        detail.classList.add("shelf-detail");
      },
    },
  );
}

// Text typed but not saved yet, so switching notes or pages never loses it.
const unsavedNotes = new Map();

function notesPage(d, body, state, { onNote, onLesson, openItem }) {
  const current = getLevel(state.currentLevelId);
  const saved = Object.entries(state.notes)
    .filter(([, note]) => note.text?.trim())
    .map(([id]) => getLevel(Number(id)))
    .filter(({ id }) => id !== current.id);
  explorer(
    d,
    body,
    [current, ...saved].map((level) => ({
      id: level.id,
      title: level.title,
      note: level.id === current.id ? "current" : `mission ${level.id}`,
      search: state.notes[level.id]?.text,
      level,
    })),
    {
      label: "Notes",
      selected: openItem ?? current.id,
      render(detail, { level }) {
        detail.classList.add("notes-detail");
        const input = el(d, "textarea");
        input.value =
          unsavedNotes.get(level.id) ?? state.notes[level.id]?.text ?? "";
        input.oninput = () => unsavedNotes.set(level.id, input.value);
        input.maxLength = 5000;
        input.setAttribute("aria-label", "Lesson note");
        input.placeholder = "What do you want to remember?";
        const save = button(
          d,
          "Save note",
          () => {
            unsavedNotes.delete(level.id);
            onNote(level.id, input.value);
          },
          "primary-button",
        );
        save.dataset.action = "save-note";
        const status = el(d, "p", "", "muted");
        status.setAttribute("role", "status");
        status.id = "note-save-status";
        const actions = el(d, "div", "", "button-row");
        actions.append(
          save,
          button(d, "Open mission", () => onLesson(level.id)),
          status,
        );
        detail.append(el(d, "h2", level.title), input, actions);
      },
    },
  );
}

function masteryPage(d, body, state, handlers) {
  const progress = selectProgress(state);
  const mastery = selectMastery(state);
  const activity = selectActivity(state, { now: handlers.now });
  const layout = el(d, "div", "", "mastery-layout");
  const skills = panel(d, "Units", "skills-panel");
  const rows = el(d, "div", "", "skill-rows");
  for (const unit of UNITS) {
    const unitLevels = levels.filter(({ unitId }) => unitId === unit.id);
    const done = unitLevels.filter(({ id }) => state.completed[id]).length;
    const row = el(d, "div", "", "skill-row");
    row.append(
      el(d, "span", unit.title),
      progressBar(d, done, unitLevels.length, unit.title),
      el(d, "span", `${done}/${unitLevels.length}`, "muted"),
    );
    rows.append(row);
  }
  skills.append(rows);
  const totals = panel(d, "Totals", "totals-panel");
  const metrics = el(d, "div", "", "metrics");
  metrics.append(
    metric(d, progress.completed, "missions done", "check"),
    metric(d, activity.currentStreak, "day streak", "flame"),
    metric(d, progress.trailTokens, "tokens", "token"),
    metric(d, mastery.runs, "code runs", "play"),
    metric(d, mastery.hintsUsed, "hints used", "hint"),
    metric(d, selectPortfolio(state).length, "project steps", "portfolio"),
  );
  totals.append(metrics);
  const badges = panel(
    d,
    `Badges (${state.badges.length} of ${UNITS.length})`,
    "badges-panel",
  );
  const badgeList = el(d, "ul", "", "badge-list");
  const names = (badge) =>
    typeof badge === "string" ? badge : (badge.name ?? badge.id);
  const earned = new Set(state.badges.map(names));
  for (const name of new Set([
    ...earned,
    ...UNITS.map(({ badgeId }) => badgeId),
  ])) {
    const has = earned.has(name);
    const item = el(d, "li", "", has ? "is-earned" : "");
    item.append(
      icon(d, has ? "badge" : "lock"),
      el(d, "span", name),
      el(d, "span", has ? "earned" : "not earned yet", "visually-hidden"),
    );
    badgeList.append(item);
  }
  badges.append(badgeList);
  const side = el(d, "div", "", "mastery-side");
  side.append(
    totals,
    createStreakPanel(d, state, handlers),
    createHeatmapPanel(d, state, handlers),
    createRecentPanel(d, state, { ...handlers, limit: 4 }),
  );
  layout.append(skills, badges, side);
  body.append(layout);
}

function portfolioPage(d, body, state, { onLesson, openItem }) {
  const projects = selectPortfolio(state);
  if (!projects.length) {
    emptyPage(
      d,
      body,
      "portfolio",
      "No project code yet",
      "Missions 153 to 160 build one project. Your finished code for each step is saved here.",
      button(
        d,
        "Keep learning",
        () => onLesson(state.currentLevelId),
        "primary-button",
      ),
    );
    return;
  }
  explorer(
    d,
    body,
    projects.map((project) => ({
      id: project.levelId,
      title: project.title,
      note: new Date(project.savedAt).toLocaleDateString(),
      project,
    })),
    {
      label: "Portfolio",
      selected: openItem ?? projects.at(-1).levelId,
      render(detail, { project }) {
        detail.classList.add("code-detail");
        const actions = el(d, "div", "", "button-row");
        actions.append(
          button(
            d,
            "Open mission",
            () => onLesson(project.levelId),
            "primary-button",
          ),
          el(d, "span", `Version ${project.revision}`, "muted"),
        );
        detail.append(
          el(d, "h2", project.title),
          codeBlock(d, project.code, `Code for ${project.title}`),
          actions,
        );
      },
    },
  );
}

function settingsPage(
  d,
  body,
  state,
  { onSettings, onReset, onArchive, onExport, onImport },
) {
  const layout = el(d, "div", "", "settings-layout");
  const look = panel(d, "Look and feel");
  for (const [name, title, choices] of [
    [
      "theme",
      "Colour theme",
      [
        ["dark", "Dark Modern"],
        ["light", "Light Modern"],
        ["decoder", "Blue-green dark"],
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
        ["system", "Same as my computer"],
        ["reduced", "Less motion"],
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
    look.append(group);
  }

  const saves = panel(d, "Your saved work");
  const picker = el(d, "input");
  picker.type = "file";
  picker.accept = ".json,application/json";
  picker.hidden = true;
  picker.onchange = () => {
    const file = picker.files?.[0];
    picker.value = "";
    if (file) onImport?.(file);
  };
  let exportStatus = d.getElementById("export-status");
  if (!exportStatus) {
    exportStatus = el(d, "p", "", "export-status");
    exportStatus.id = "export-status";
    exportStatus.setAttribute("role", "status");
    exportStatus.hidden = true;
  }
  const saveActions = el(d, "div", "", "button-row");
  saveActions.append(
    button(d, "Export saved work", onExport),
    button(d, "Import saved work", () => picker.click()),
    button(d, "Open previous course", onArchive),
  );
  saves.append(
    el(
      d,
      "p",
      IN_CLAUDE
        ? "Your code and progress are saved to your Claude account, so they follow you to your other devices."
        : "Your code and progress stay in this browser. Export a copy now and then, so you have a backup.",
    ),
    saveActions,
    picker,
    exportStatus,
    el(
      d,
      "p",
      IN_CLAUDE
        ? "To bring your progress from your computer, export it there and import that file here before you start a mission."
        : "Import works in an empty browser profile, before you start a mission.",
      "muted",
    ),
    el(d, "h3", "Start over"),
    el(
      d,
      "p",
      "This clears your new-course code, notes and progress. Work from the previous course stays.",
      "muted",
    ),
    button(d, "Clear new-course work", onReset, "danger-button"),
  );

  const keys = panel(d, "Good to know");
  const list = el(d, "dl", "", "key-list");
  for (const [key, text] of [
    ["Ctrl + Enter", "Run your code (Cmd + Enter on a Mac)"],
    ["Ctrl + M", "Let the Tab key move out of the editor"],
    ["Enter", "Send a chat message (Shift + Enter adds a line)"],
  ])
    list.append(el(d, "dt", key), el(d, "dd", text));
  keys.append(
    list,
    el(d, "h3", IN_CLAUDE ? "Chat" : "Local model"),
    el(
      d,
      "p",
      IN_CLAUDE
        ? "Claude answers in the chat. It uses your own Claude plan, and asks you first."
        : "Connect one from the Chat panel in any mission. The chat only talks to a model on this computer.",
    ),
    el(d, "h3", "Python"),
    el(
      d,
      "p",
      "Python runs inside your browser, apart from your own files. It is made for your own learning code, not for unknown code from strangers.",
    ),
  );
  layout.append(look, saves, keys);
  body.append(layout);
}

function archivePage(d, body, state, { openItem }) {
  const requested =
    d.defaultView?.location.hash.match(/^#\/archive\/(\d+)$/)?.[1];
  const records = (state.archive?.lessons ?? []).filter(
    (record) =>
      record.note?.text ||
      record.draft ||
      record.completion ||
      record.projectSnapshot ||
      String(record.legacyLevelId) === requested,
  );
  if (!records.length) {
    emptyPage(
      d,
      body,
      "clock",
      "No previous-course work",
      "This device has nothing saved from the older course.",
    );
    return;
  }
  const layout = explorer(
    d,
    body,
    records.map((record) => ({
      id: String(record.legacyLevelId),
      title: `${record.legacyLevelId}. ${record.title}`,
      record,
    })),
    {
      label: "Previous lessons",
      selected: requested ?? openItem,
      render(detail, { record }) {
        detail.classList.add("archive-record");
        detail.append(
          el(
            d,
            "h2",
            `Previous lesson ${record.legacyLevelId}: ${record.title}`,
          ),
        );
        let shown = false;
        for (const [label, data] of [
          ["Note", record.note?.text ?? record.note],
          ["Draft", record.draft?.code ?? record.draft],
          ["Passing solution", record.completion?.passingCode],
          ["Project snapshot", record.projectSnapshot?.code],
        ]) {
          if (typeof data !== "string" || !data) continue;
          shown = true;
          detail.append(
            el(d, "h3", label),
            label === "Note"
              ? el(d, "p", data, "saved-note")
              : codeBlock(d, data, label),
          );
        }
        if (!shown)
          detail.append(
            el(d, "p", "Nothing was saved for this lesson.", "muted"),
          );
      },
    },
  );
  layout.before(
    el(
      d,
      "p",
      `${state.legacyRewards?.xp ?? 0} tokens came from the previous course.`,
      "muted",
    ),
  );
}

export function renderPage(host, page, state, handlers) {
  const d = host.ownerDocument;
  // Drawing the same page again keeps the item that was open.
  const openItem = host.querySelector(
    `.page-${page} .explorer-row[aria-current="true"]`,
  )?.dataset.item;
  handlers = { ...handlers, openItem };
  const body = el(d, "div", "", `page-content page-${page}`);
  // Small windows scroll here, and that has to work from the keyboard too.
  body.tabIndex = 0;
  body.setAttribute("role", "region");
  body.setAttribute("aria-label", "Page content");
  if (page !== "home") body.append(heading(d, page));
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
