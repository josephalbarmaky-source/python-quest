// The persistent top bar: brand, XP bar, and action buttons.

import { state } from "./state.js";
import { levelProgress, percent } from "./format.js";
import {
  openAchievementsModal,
  openHelpModal,
  openInventoryModal,
  openSavesModal,
} from "./views/modals.js";

export function renderHud() {
  const hud = document.getElementById("hud");
  if (!hud) return;
  const { save } = state;
  const progress = levelProgress(save ? save.xp : 0);
  const width = percent(progress.intoLevel, progress.levelSpan);
  hud.innerHTML = `
    <div class="hud-inner">
      <a class="brand" href="#/map" aria-label="Python Quest home">
        <span class="brand-mark">🐍</span>
        <span class="brand-text">Python<span>Quest</span></span>
      </a>
      ${
        save
          ? `<div class="hud-xp" title="${progress.intoLevel} / ${progress.levelSpan} XP into level ${progress.level}">
              <span class="level-badge">Lv ${progress.level}</span>
              <div class="xp-track"><div class="xp-fill" style="width:${width}%"></div></div>
              <span class="xp-numbers">${progress.intoLevel} / ${progress.levelSpan} XP</span>
            </div>`
          : `<div class="hud-empty">No hero yet</div>`
      }
      <nav class="hud-actions" aria-label="Game menus">
        ${
          save
            ? `<button class="hud-btn" data-action="inventory" title="Inventory">🎒<span>Inventory</span></button>
               <button class="hud-btn" data-action="achievements" title="Achievements">🏆<span>Achievements</span></button>`
            : ""
        }
        <button class="hud-btn" data-action="saves" title="Save slots">💾<span>${save ? "Saves" : "Start"}</span></button>
        <button class="hud-btn" data-action="help" title="Help">❓<span>Help</span></button>
      </nav>
    </div>`;

  const actions = {
    inventory: openInventoryModal,
    achievements: openAchievementsModal,
    saves: openSavesModal,
    help: openHelpModal,
  };
  hud.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = actions[button.dataset.action];
      if (action) action();
    });
  });
}
