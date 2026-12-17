// World map: an SVG trail of regions plus a card for each region.

import { state } from "../state.js";
import { escapeHtml } from "../markdown.js";
import { regionUnlocked, regionProgress, worldProgress, nextQuest } from "../unlock.js";
import { navigate } from "../router.js";
import { openSavesModal } from "./modals.js";

function regionNode(region, save, world) {
  const unlocked = regionUnlocked(world, save, region);
  const progress = regionProgress(region, save);
  const position = region.position;
  return `
    <g class="map-node ${unlocked ? "" : "locked"}" data-region="${escapeHtml(region.id)}"
       transform="translate(${position.x}, ${position.y})" style="--region-color:${escapeHtml(region.color)}"
       tabindex="0" role="button" aria-label="${escapeHtml(region.name)}${unlocked ? "" : " (locked)"}">
      <circle class="map-halo" r="46"></circle>
      <circle class="map-disc" r="32"></circle>
      <text class="map-icon" y="11">${unlocked ? escapeHtml(region.icon) : "🔒"}</text>
      <text class="map-label" y="66">${escapeHtml(region.name)}</text>
      <text class="map-progress" y="84">${progress.done}/${progress.total}</text>
    </g>`;
}

function regionCard(region, save, world) {
  const unlocked = regionUnlocked(world, save, region);
  const progress = regionProgress(region, save);
  const current = nextQuest(region, save);
  return `
    <article class="region-card ${unlocked ? "" : "locked"}" style="--region-color:${escapeHtml(region.color)}">
      <header class="region-card-head">
        <span class="region-icon">${unlocked ? escapeHtml(region.icon) : "🔒"}</span>
        <div>
          <h2>${escapeHtml(region.name)}</h2>
          <p class="region-level">${escapeHtml(region.level_label)} · ${region.quest_count} quests · ${region.boss_count} bosses</p>
        </div>
      </header>
      <p class="region-blurb">${escapeHtml(region.blurb)}</p>
      <div class="progress" aria-label="${progress.percent}% complete">
        <div class="progress-fill" style="width:${progress.percent}%"></div>
      </div>
      <footer class="region-card-foot">
        <span>${progress.done}/${progress.total} cleared</span>
        ${
          unlocked
            ? `<button class="btn btn-small" data-enter="${escapeHtml(region.id)}">${current ? "Continue" : "Revisit"} →</button>`
            : `<span class="locked-note">Defeat the previous region's boss</span>`
        }
      </footer>
    </article>`;
}

export function renderMap(container) {
  const { world, save } = state;
  if (!world) {
    container.innerHTML = `<div class="panel"><p>Loading the world…</p></div>`;
    return;
  }
  const overall = worldProgress(world, save);
  const points = world.regions
    .map((region) => `${region.position.x},${region.position.y}`)
    .join(" ");
  const continueQuest = save
    ? world.regions
        .filter((region) => regionUnlocked(world, save, region))
        .map((region) => ({ region, quest: nextQuest(region, save) }))
        .find((entry) => entry.quest)
    : null;

  container.innerHTML = `
    <section class="map-screen">
      <header class="map-hero">
        <div>
          <p class="eyebrow">The world of Python</p>
          <h1>${escapeHtml(world.title)}</h1>
          <p class="map-subtitle">${escapeHtml(world.subtitle)}</p>
        </div>
        <div class="map-hero-side">
          ${
            save
              ? `<div class="map-overall">
                   <span class="map-overall-number">${overall.done}<small>/${overall.total}</small></span>
                   <span class="map-overall-label">quests complete</span>
                   <div class="progress"><div class="progress-fill" style="width:${overall.percent}%"></div></div>
                 </div>
                 ${
                   continueQuest
                     ? `<button class="btn btn-primary" id="continue-btn">Continue: ${escapeHtml(continueQuest.quest.title)} →</button>`
                     : overall.total > 0 && overall.done === overall.total
                       ? `<button class="btn btn-primary" id="ending-btn">See the ending →</button>`
                       : `<span class="all-done">Every quest is complete. Legendary.</span>`
                 }`
              : `<button class="btn btn-primary btn-big" id="start-btn">Choose your hero →</button>
                 <p class="hint-text">Three save slots, stored on this machine.</p>`
          }
        </div>
      </header>

      <div class="map-frame">
        <svg class="map-svg" viewBox="0 0 1080 560" role="img" aria-label="Map of the six regions">
          <polyline class="map-trail" points="${points}"></polyline>
          ${world.regions.map((region) => regionNode(region, save, world)).join("")}
        </svg>
      </div>

      <div class="region-grid">
        ${world.regions.map((region) => regionCard(region, save, world)).join("")}
      </div>
    </section>`;

  container.querySelectorAll(".map-node").forEach((node) => {
    const go = () => {
      const region = world.regions.find((candidate) => candidate.id === node.dataset.region);
      if (!save) {
        openSavesModal();
        return;
      }
      if (!regionUnlocked(world, save, region)) return;
      navigate(`region/${region.id}`);
    };
    node.addEventListener("click", go);
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        go();
      }
    });
  });

  container.querySelectorAll("[data-enter]").forEach((button) => {
    button.addEventListener("click", () => navigate(`region/${button.dataset.enter}`));
  });

  const startButton = container.querySelector("#start-btn");
  if (startButton) startButton.addEventListener("click", openSavesModal);
  const continueButton = container.querySelector("#continue-btn");
  if (continueButton && continueQuest) {
    continueButton.addEventListener("click", () => navigate(`quest/${continueQuest.quest.id}`));
  }
  const endingButton = container.querySelector("#ending-btn");
  if (endingButton) endingButton.addEventListener("click", () => navigate("ending"));
}
