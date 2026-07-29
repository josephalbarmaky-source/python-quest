import { openDialog } from "./dialog.js";
import { TOTAL_UNITS, UNITS } from "../curriculum/structure.js";

function levelState(level, state) {
  if (level.id === state.currentLevelId) {
    return "current";
  }
  if (state.completed[level.id]) {
    return "completed";
  }
  return level.id <= state.highestUnlockedLevelId ? "available" : "locked";
}

function buildMap(
  document,
  levels,
  state,
  onSelect,
  navigationDisabled = false,
) {
  const map = document.createElement("div");
  map.className = "trail-map";
  for (let unitId = 1; unitId <= TOTAL_UNITS; unitId += 1) {
    const unit = document.createElement("section");
    unit.className = "trail-unit";
    unit.dataset.unitId = String(unitId);
    const heading = document.createElement("h3");
    heading.textContent = `Unit ${unitId}: ${UNITS[unitId - 1].title}`;
    const nodes = document.createElement("ol");
    nodes.className = "trail-nodes";
    for (const level of levels.filter(
      (candidate) => candidate.unitId === unitId,
    )) {
      const stateName = levelState(level, state);
      const node = document.createElement("button");
      node.type = "button";
      node.className = `trail-node is-${stateName}`;
      node.dataset.levelId = String(level.id);
      node.dataset.state = stateName;
      node.disabled = stateName === "locked" || navigationDisabled;
      const label = stateName[0].toUpperCase() + stateName.slice(1);
      node.textContent = `Level ${level.id} ${label}${level.kind === "checkpoint" || level.kind === "final" ? " Checkpoint" : ""}`;
      node.setAttribute("aria-label", node.textContent);
      if (!node.disabled) {
        node.addEventListener("click", () => onSelect?.(level.id));
      }
      const item = document.createElement("li");
      item.append(node);
      nodes.append(item);
    }
    unit.append(heading, nodes);
    map.append(unit);
  }
  return map;
}

export function renderTrailMap({
  mapHost,
  unitSelector,
  levels,
  state,
  onSelect = null,
  navigationDisabled = false,
}) {
  const { document } = mapHost.ownerDocument.defaultView;
  const map = buildMap(document, levels, state, onSelect, navigationDisabled);
  const unitButtons = document.createDocumentFragment();
  for (let unitId = 1; unitId <= TOTAL_UNITS; unitId += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "unit-button";
    button.textContent = `Unit ${unitId}`;
    button.addEventListener("click", () => {
      map
        .querySelector(`[data-unit-id='${unitId}']`)
        ?.scrollIntoView({ block: "nearest" });
    });
    unitButtons.append(button);
  }
  mapHost.replaceChildren(map);
  unitSelector?.replaceChildren(unitButtons);
  return map;
}

export function openMobileTrailMap({
  dialogHost,
  levels,
  state,
  onSelect = null,
  trigger = null,
}) {
  const { document } = dialogHost.ownerDocument.defaultView;
  let dialog = null;
  const content = buildMap(document, levels, state, (levelId) => {
    dialog?.close("cancel");
    onSelect?.(levelId);
  });
  content.classList.add("mobile-trail-map");
  dialog = openDialog(dialogHost, {
    title: "All levels",
    description: "Choose an unlocked mission from the trail.",
    content,
    cancelLabel: "Close",
    trigger,
  });
  return dialog;
}
