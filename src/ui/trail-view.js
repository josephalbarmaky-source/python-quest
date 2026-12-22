import { levels, getLevel } from "../curriculum/index.js";
import { UNITS } from "../curriculum/structure.js";
import { selectCanNavigateTo } from "../state/selectors.js";
import { el, button, icon, richText } from "./dom.js";
import { nextMission } from "./dashboard-widgets.js";

// Every mission is one square, so the whole course fits on one screen.
export function renderTrailPage(d, body, state, handlers) {
  const current = nextMission(state);
  let selected = selectCanNavigateTo(state, state.currentLevelId)
    ? getLevel(state.currentLevelId)
    : current;

  const toolbar = el(d, "div", "", "trail-toolbar");
  const searchLabel = el(d, "label", "", "journey-search-label");
  const search = el(d, "input");
  search.type = "search";
  search.value =
    typeof handlers.initialSearch === "string"
      ? handlers.initialSearch.trim()
      : "";
  search.placeholder = "Filter by mission, unit or topic";
  search.setAttribute("aria-label", "Find a mission");
  searchLabel.append(icon(d, "search"), search);
  const clearSearch = button(d, "Clear search", () => {
    search.value = "";
    draw();
    search.focus();
  });
  const resultStatus = el(d, "p", "", "muted journey-result-count");
  resultStatus.setAttribute("role", "status");
  const legend = el(d, "div", "", "trail-legend");
  for (const [kind, text] of [
    ["completed", "Done"],
    ["current", "You are here"],
    ["available", "Open"],
    ["locked", "Locked"],
  ])
    legend.append(el(d, "span", text, `trail-key is-${kind}`));
  toolbar.append(searchLabel, clearSearch, resultStatus, legend);

  const grid = el(d, "div", "", "trail-grid");
  const preview = el(d, "section", "", "journey-preview");
  preview.dataset.missionPreview = "";
  preview.setAttribute("aria-label", "Selected mission");
  search.oninput = draw;
  body.append(toolbar, grid, preview);
  draw();
  drawPreview();

  function statusFor(level) {
    return state.completed[level.id]
      ? "Completed"
      : level.id === current.id
        ? "Current"
        : selectCanNavigateTo(state, level.id)
          ? "Available"
          : "Locked";
  }

  function missionButton(level, withTitle) {
    const status = statusFor(level);
    const node = button(
      d,
      "",
      () => {
        if (selected === level && selectCanNavigateTo(state, level.id))
          return handlers.onLesson(level.id);
        selected = level;
        drawPreview();
        markSelected();
      },
      `journey-mission is-${status.toLowerCase()}`,
    );
    node.dataset.trailMission = level.id;
    node.title = `${level.id}. ${level.title}`;
    node.setAttribute(
      "aria-label",
      `Mission ${level.id}: ${level.title}. ${status}. Preview mission`,
    );
    if (level.id === current.id) node.setAttribute("aria-current", "step");
    node.append(el(d, "span", String(level.id), "journey-mission-dot"));
    if (withTitle)
      node.append(el(d, "span", level.title, "journey-mission-title"));
    return node;
  }

  function markSelected() {
    for (const node of grid.querySelectorAll(".journey-mission"))
      node.setAttribute(
        "aria-pressed",
        String(Number(node.dataset.trailMission) === selected.id),
      );
  }

  function draw() {
    const query = search.value.trim().toLowerCase();
    const found = levels.filter((level) => {
      const unit = UNITS[level.unitId - 1];
      return `${level.id} ${level.title} ${level.objective} ${level.challenge.goal} ${unit.title}`
        .toLowerCase()
        .includes(query);
    });
    grid.classList.toggle("is-results", Boolean(query));
    if (query)
      grid.replaceChildren(...found.map((level) => missionButton(level, true)));
    else
      grid.replaceChildren(
        ...UNITS.map((unit) => {
          const unitLevels = levels.filter(({ unitId }) => unitId === unit.id);
          const done = unitLevels.filter(
            ({ id }) => state.completed[id],
          ).length;
          const card = el(d, "section", "", "trail-unit");
          card.setAttribute("aria-label", `Unit ${unit.id}: ${unit.title}`);
          const heading = el(d, "header");
          heading.append(
            el(d, "h2", `${unit.id}. ${unit.title}`),
            el(d, "span", `${done}/${unitLevels.length}`, "muted"),
          );
          const squares = el(d, "div", "", "trail-squares");
          squares.append(
            ...unitLevels.map((level) => missionButton(level, false)),
          );
          card.append(heading, squares);
          return card;
        }),
      );
    resultStatus.textContent = query
      ? found.length
        ? `${found.length} of ${levels.length} missions match your search`
        : "No missions found. Try another word."
      : `${levels.length} of ${levels.length} missions`;
    clearSearch.hidden = !query;
    markSelected();
  }

  function drawPreview() {
    const unit = UNITS[selected.unitId - 1];
    const available = selectCanNavigateTo(state, selected.id);
    const copy = el(d, "div", "", "journey-preview-copy");
    copy.append(
      el(
        d,
        "p",
        `Mission ${selected.id} · Unit ${unit.id}: ${unit.title}`,
        "muted",
      ),
      el(d, "h2", selected.title),
      richText(d, "p", selected.challenge.goal),
    );
    if (!available)
      copy.append(
        el(
          d,
          "p",
          "Finish the missions before it to unlock this one.",
          "muted",
        ),
      );
    const action = button(
      d,
      state.completed[selected.id]
        ? "Open again"
        : available
          ? "Open mission"
          : "Mission locked",
      () => {
        if (selectCanNavigateTo(state, selected.id))
          handlers.onLesson(selected.id);
      },
      "primary-button",
    );
    action.disabled = !available;
    preview.replaceChildren(copy, action);
  }
}
