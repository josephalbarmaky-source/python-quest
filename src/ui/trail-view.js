import { levels, getLevel } from "../curriculum/index.js";
import { UNITS } from "../curriculum/structure.js";
import { selectCanNavigateTo } from "../state/selectors.js";
import { el, button, icon } from "./dom.js";

const CHAPTERS = [
  { title: "Find your footing", first: 1, last: 5 },
  { title: "Choose your path", first: 6, last: 10 },
  { title: "Build your toolkit", first: 11, last: 15 },
  { title: "Reach the summit", first: 16, last: 19 },
];
function unitLessons(unit) {
  return levels.filter((level) => level.unitId === unit.id);
}
// Curved mission bands leave their interstitial space free for unit labels.
// These positions affect illustration only; DOM order stays curricular.
function rowPosition(index, fraction) {
  const start = index % 2 ? 92 : 8;
  const end = index % 2 ? 8 : 92;
  const row = 88 - index * 17;
  const bend = index % 2 ? 2 : -2;
  return [
    start + (end - start) * fraction,
    row + 2 * (1 - fraction) * fraction * bend,
  ];
}

export function renderTrailPage(d, body, state, handlers) {
  const selectedLevel = getLevel(state.currentLevelId);
  const current =
    !state.completed[selectedLevel.id] &&
    selectCanNavigateTo(state, selectedLevel.id)
      ? selectedLevel
      : (levels.find(
          (level) =>
            !state.completed[level.id] && selectCanNavigateTo(state, level.id),
        ) ?? selectedLevel);
  let selected = current;
  let chapterIndex = CHAPTERS.findIndex(
    (chapter) =>
      current.unitId >= chapter.first && current.unitId <= chapter.last,
  );
  const initialSearch =
    typeof handlers.initialSearch === "string"
      ? handlers.initialSearch.trim()
      : "";
  let view = initialSearch ? "all" : "journey";
  const chapterButtons = [];
  const shell = el(d, "section", "", "journey-shell");
  const toolbar = el(d, "div", "", "journey-toolbar");
  const modes = el(d, "div", "", "journey-view-switch");
  modes.setAttribute("role", "group");
  modes.setAttribute("aria-label", "Trail view");
  const journeyButton = button(d, "Illustrated journey", () =>
    setView("journey"),
  );
  journeyButton.prepend(icon(d, "trail"));
  const allButton = button(d, `All ${levels.length} missions`, () =>
    setView("all"),
  );
  allButton.prepend(icon(d, "shelf"));
  modes.append(journeyButton, allButton);
  const legend = el(d, "div", "", "journey-legend");
  for (const [kind, text] of [
    ["complete", "Completed"],
    ["current", "Current"],
    ["locked", "Locked"],
  ]) {
    const item = el(d, "span", text, `journey-key ${kind}`);
    legend.append(item);
  }
  toolbar.append(modes, legend);
  const layout = el(d, "div", "", "journey-layout");
  const main = el(d, "div", "", "journey-main");
  const mapView = el(d, "div", "", "journey-map-view");
  const chapters = el(d, "nav", "", "journey-chapters");
  chapters.setAttribute("aria-label", "Journey chapters");
  CHAPTERS.forEach((chapter, index) => {
    const control = button(
      d,
      "",
      () => {
        chapterIndex = index;
        drawMap();
      },
      "journey-chapter",
    );
    control.append(
      el(d, "span", `0${index + 1}`, "journey-chapter-number"),
      el(d, "span", `Units ${chapter.first}–${chapter.last}`),
    );
    control.title = chapter.title;
    chapters.append(control);
    chapterButtons.push(control);
  });
  const map = el(d, "section", "", "journey-map field-card");
  map.setAttribute("aria-label", "Illustrated learning trail");
  mapView.append(chapters, map);
  const catalog = el(d, "section", "", "journey-catalog");
  const searchLabel = el(d, "label", "Find a mission", "journey-search-label");
  const search = el(d, "input");
  search.type = "search";
  search.value = initialSearch;
  search.placeholder = "Search a mission, unit, or skill…";
  searchLabel.append(search);
  const resultStatus = el(d, "p", "", "muted journey-result-count");
  resultStatus.setAttribute("role", "status");
  const catalogRows = el(d, "div", "", "journey-catalog-grid");
  const clearSearch = button(d, "Clear search", () => {
    search.value = "";
    drawCatalog();
    search.focus();
  });
  search.addEventListener("input", drawCatalog);
  catalog.append(searchLabel, resultStatus, clearSearch, catalogRows);
  const preview = el(d, "section", "", "journey-preview field-card");
  preview.dataset.missionPreview = "";
  preview.setAttribute("aria-label", "Selected mission");
  main.append(mapView, catalog, preview);
  const side = el(d, "aside", "", "journey-sidebar");
  side.setAttribute("aria-label", "Your journey at a glance");
  for (const name of ["progress", "milestone", "activity"]) {
    if (typeof handlers.widgets?.[name] === "function")
      side.append(handlers.widgets[name](d, state, handlers));
  }
  layout.append(main);
  if (side.childElementCount) layout.append(side);
  else layout.classList.add("without-widgets");
  shell.append(toolbar, layout);
  body.append(shell);
  drawMap();
  drawPreview();
  setView(view);

  function statusFor(level) {
    return state.completed[level.id]
      ? "Completed"
      : level.id === current.id
        ? "Current"
        : selectCanNavigateTo(state, level.id)
          ? "Available"
          : "Locked";
  }
  function missionButton(level, isCatalog) {
    const status = statusFor(level);
    const node = button(
      d,
      "",
      () => {
        selected = level;
        drawPreview();
        updateSelected();
        preview.querySelector("h3").focus({ preventScroll: true });
        preview.scrollIntoView?.({ block: "nearest", behavior: "auto" });
      },
      `journey-mission ${status === "Completed" ? "complete" : status.toLowerCase()}${isCatalog ? " catalog-mission" : " trail-mission"}`,
    );
    node.dataset[isCatalog ? "catalogMission" : "trailMission"] = level.id;
    node.setAttribute(
      "aria-label",
      `Mission ${level.id}: ${level.title}. ${status}. Preview mission`,
    );
    if (level.id === current.id) node.setAttribute("aria-current", "step");
    const dot = el(
      d,
      "span",
      state.completed[level.id] ? "✓" : String(level.id),
      "journey-mission-dot",
    );
    dot.setAttribute("aria-hidden", "true");
    node.append(dot, el(d, "span", level.title, "journey-mission-title"));
    if (isCatalog) {
      const stateLabel = el(d, "span", status, "journey-mission-state");
      if (status === "Locked") stateLabel.prepend(icon(d, "lock"));
      node.append(stateLabel);
    }
    return node;
  }
  function updateSelected() {
    for (const node of shell.querySelectorAll(".journey-mission")) {
      const id = Number(
        node.dataset.catalogMission ?? node.dataset.trailMission,
      );
      node.setAttribute("aria-pressed", String(id === selected.id));
    }
  }
  function drawPreview() {
    const unit = UNITS.find((unit) => unit.id === selected.unitId);
    const available = selectCanNavigateTo(state, selected.id);
    const info = el(d, "div", "", "journey-preview-copy");
    const title = el(d, "h3", selected.title);
    title.tabIndex = -1;
    info.append(
      el(
        d,
        "p",
        `${statusFor(selected)} · Unit ${unit.id}: ${unit.title}`,
        "eyebrow",
      ),
      title,
      el(d, "p", selected.objective, "muted"),
    );
    const action = button(
      d,
      state.completed[selected.id]
        ? "Revisit mission →"
        : available
          ? "Continue learning →"
          : "Mission locked",
      () => {
        if (selectCanNavigateTo(state, selected.id))
          handlers.onLesson(selected.id);
      },
      "primary-button",
    );
    action.disabled = !available;
    if (!available)
      info.append(
        el(
          d,
          "p",
          "Complete the earlier missions to unlock this one. You can still explore what it teaches.",
          "journey-lock-message",
        ),
      );
    preview.replaceChildren(
      icon(d, available ? "learn" : "lock"),
      info,
      action,
    );
  }
  function drawMap() {
    const chapter = CHAPTERS[chapterIndex];
    chapterButtons.forEach((control, index) =>
      control.setAttribute("aria-pressed", String(index === chapterIndex)),
    );
    const chapterUnits = UNITS.filter(
      (unit) => unit.id >= chapter.first && unit.id <= chapter.last,
    );
    const intro = el(d, "header", "", "journey-map-intro");
    const introCopy = el(d, "div");
    introCopy.append(
      el(
        d,
        "p",
        `CHAPTER ${chapterIndex + 1} OF ${CHAPTERS.length}`,
        "eyebrow",
      ),
      el(d, "h3", chapter.title),
      el(d, "p", "Explore a marker. Take one small step.", "muted"),
    );
    const location = el(d, "div", "", "journey-location");
    if (current.unitId >= chapter.first && current.unitId <= chapter.last) {
      location.append(
        el(d, "span", "You are here"),
        el(d, "strong", `Mission ${current.id}`),
      );
    } else {
      location.append(
        icon(d, "trail"),
        el(
          d,
          "span",
          chapterIndex === CHAPTERS.length - 1
            ? "Your final project awaits"
            : "One step at a time",
        ),
      );
    }
    intro.append(introCopy, location);
    const stage = el(d, "div", "", "journey-map-stage");
    const svg = d.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("journey-path");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    stage.append(svg);
    chapterUnits.forEach((unit, index) => {
      const start = rowPosition(index, 0);
      const end = rowPosition(index, 1);
      const controlY = start[1] + (index % 2 ? 2 : -2);
      const unitLevels = unitLessons(unit);
      const done = unitLevels.filter(
        (level) => state.completed[level.id],
      ).length;
      const path = d.createElementNS(svg.namespaceURI, "path");
      let line = `M${start.join(" ")} Q50 ${controlY} ${end.join(" ")}`;
      if (index < chapterUnits.length - 1) {
        const next = rowPosition(index + 1, 0);
        const turn = index % 2 ? 0 : 100;
        line += ` C${turn} ${end[1]} ${turn} ${next[1]} ${next.join(" ")}`;
      }
      path.setAttribute("d", line);
      if (done === unitLevels.length) path.classList.add("complete");
      svg.append(path);
      const group = el(d, "section", "", "journey-unit");
      group.setAttribute("aria-label", `Unit ${unit.id}: ${unit.title}`);
      const label = el(d, "header", "", "journey-unit-label");
      label.style.setProperty("--label-x", "20%");
      label.style.setProperty("--label-y", `${start[1] + 8.5}%`);
      label.append(
        el(d, "span", `UNIT ${unit.id}`, "journey-unit-number"),
        el(d, "h4", unit.title),
        el(
          d,
          "span",
          `${done}/${unitLevels.length} completed`,
          "journey-unit-count",
        ),
      );
      group.append(label);
      const missionGroup = el(d, "div", "", "journey-unit-missions");
      unitLevels.forEach((level, i) => {
        const node = missionButton(level, false);
        const position = rowPosition(
          index,
          i / Math.max(1, unitLevels.length - 1),
        );
        node.style.setProperty("--mission-x", `${position[0]}%`);
        node.style.setProperty("--mission-y", `${position[1]}%`);
        missionGroup.append(node);
      });
      group.append(missionGroup);
      stage.append(group);
    });
    map.replaceChildren(intro, stage);
    updateSelected();
  }
  function drawCatalog() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    catalogRows.replaceChildren();
    for (const unit of UNITS) {
      const unitLevels = unitLessons(unit);
      const matches = unitLevels.filter((level) =>
        `${level.id} ${level.title} ${level.objective} ${unit.title}`
          .toLowerCase()
          .includes(query),
      );
      if (!matches.length) continue;
      count += matches.length;
      const card = el(d, "section", "", "journey-unit-card field-card");
      const done = unitLevels.filter(
        (level) => state.completed[level.id],
      ).length;
      const header = el(d, "header", "", "journey-unit-card-heading");
      header.append(
        el(
          d,
          "span",
          String(unit.id).padStart(2, "0"),
          "journey-catalog-number",
        ),
        el(d, "h3", unit.title),
        el(d, "span", `${done}/${unitLevels.length}`, "muted"),
      );
      const progress = el(d, "progress");
      progress.max = unitLevels.length;
      progress.value = done;
      progress.setAttribute(
        "aria-label",
        `${unit.title}: ${done} of ${unitLevels.length} complete`,
      );
      const list = el(d, "ol", "", "journey-catalog-missions");
      for (const level of matches) {
        const li = el(d, "li");
        li.append(missionButton(level, true));
        list.append(li);
      }
      card.append(header, progress, list);
      catalogRows.append(card);
    }
    resultStatus.textContent = count
      ? `${count} of ${levels.length} missions${query ? " match your search" : " · every step of the journey"}`
      : "No missions found. Try a different title, unit, or skill.";
    clearSearch.hidden = !query;
    updateSelected();
  }
  function setView(next) {
    view = next;
    journeyButton.setAttribute("aria-pressed", String(view === "journey"));
    allButton.setAttribute("aria-pressed", String(view === "all"));
    mapView.hidden = view !== "journey";
    catalog.hidden = view !== "all";
    if (view === "all") {
      main.insertBefore(preview, catalog);
      drawCatalog();
    } else {
      main.append(preview);
    }
    main.classList.toggle("catalog-visible", view === "all");
  }
}
