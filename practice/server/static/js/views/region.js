// Region screen: the ordered quest trail of one region.

import { state } from "../state.js";
import { escapeHtml } from "../markdown.js";
import { isQuestComplete, questUnlocked, regionProgress, regionUnlocked } from "../unlock.js";
import { openSavesModal } from "./modals.js";

function trailCard(region, quest, save) {
  const complete = isQuestComplete(save, quest.id);
  const open = questUnlocked(region, save, quest);
  const current = open && !complete;
  const classes = [
    "trail-card",
    quest.kind === "boss" ? "boss" : "",
    complete ? "complete" : "",
    current ? "current" : "",
    open || complete ? "" : "locked",
  ]
    .filter(Boolean)
    .join(" ");
  const marker = complete ? "✓" : open ? (quest.kind === "boss" ? "☠" : "◆") : "🔒";
  const tags = (quest.concepts || [])
    .map((concept) => `<span class="tag">${escapeHtml(concept)}</span>`)
    .join("");
  const inner = `
    <span class="trail-marker">${marker}</span>
    <div class="trail-body">
      <div class="trail-title-row">
        <h3>${escapeHtml(quest.title)}</h3>
        ${quest.kind === "boss" ? '<span class="boss-tag">BOSS</span>' : ""}
        ${complete ? '<span class="done-tag">Cleared</span>' : ""}
      </div>
      <div class="trail-meta">
        ${tags}
        <span class="xp-tag">+${quest.xp} XP</span>
        <span class="difficulty">${"★".repeat(quest.difficulty || 1)}</span>
      </div>
    </div>`;
  if (open || complete) {
    return `<li><a class="${classes}" href="#/quest/${escapeHtml(quest.id)}">${inner}</a></li>`;
  }
  return `<li><div class="${classes}" aria-disabled="true">${inner}</div></li>`;
}

export function renderRegion(container, regionId) {
  const { world, save } = state;
  const region = world && world.regions.find((candidate) => candidate.id === regionId);
  if (!region) {
    container.innerHTML = `<div class="panel"><h1>Lost in the fog</h1><p>That region does not exist.</p><a class="btn" href="#/map">Back to the map</a></div>`;
    return;
  }
  const unlocked = regionUnlocked(world, save, region);
  const progress = regionProgress(region, save);

  let body;
  if (!save) {
    body = `<div class="panel prompt-panel">
      <h2>Choose a hero first</h2>
      <p>Create or pick a save slot to walk these trails.</p>
      <button class="btn btn-primary" id="choose-hero">Open save slots</button>
    </div>`;
  } else if (!unlocked) {
    const index = world.regions.findIndex((candidate) => candidate.id === region.id);
    const previous = index > 0 ? world.regions[index - 1] : null;
    body = `<div class="panel prompt-panel">
      <h2>Sealed by the ${previous ? escapeHtml(previous.name) : "world"} boss</h2>
      <p>Finish every quest in ${previous ? escapeHtml(previous.name) : "the previous region"} to open this region.</p>
      <a class="btn" href="#/region/${previous ? previous.id : "variables-village"}">Back to ${previous ? escapeHtml(previous.name) : "Variables Village"}</a>
    </div>`;
  } else {
    body = `<ol class="quest-trail">${region.quests
      .map((quest) => trailCard(region, quest, save))
      .join("")}</ol>`;
  }

  container.innerHTML = `
    <section class="region-screen" style="--region-color:${escapeHtml(region.color)}">
      <nav class="crumbs"><a href="#/map">← World map</a></nav>
      <header class="region-head">
        <div class="region-head-main">
          <span class="region-icon big">${escapeHtml(region.icon)}</span>
          <div>
            <p class="eyebrow">${escapeHtml(region.level_label)} region</p>
            <h1>${escapeHtml(region.name)}</h1>
            <p class="region-blurb">${escapeHtml(region.blurb)}</p>
          </div>
        </div>
        <div class="region-head-progress">
          <span class="region-progress-number">${progress.done}<small>/${progress.total}</small></span>
          <div class="progress"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
          <span class="hint-text">${region.boss_count} boss${region.boss_count === 1 ? "" : "es"} await</span>
        </div>
      </header>
      ${body}
    </section>`;

  const choose = container.querySelector("#choose-hero");
  if (choose) choose.addEventListener("click", openSavesModal);
}
