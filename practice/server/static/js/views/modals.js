// Modal dialogs: save slots, inventory, achievements, help.

import { state } from "../state.js";
import { createSave, deleteSave, refreshSaves, startSave } from "../actions.js";
import { escapeHtml } from "../markdown.js";
import { openModal, RARITY_LABEL, toast } from "../ui.js";
import { levelProgress, timeAgo } from "../format.js";
import { navigate, rerender } from "../router.js";

// ------------------------------------------------------------------ save slots
export function openSavesModal() {
  const modal = openModal({
    title: "Save Slots",
    body: document.createElement("div"),
    className: "modal-wide",
  });

  const render = async () => {
    try {
      await refreshSaves();
    } catch (error) {
      modal.body.innerHTML = `<p class="form-error">${escapeHtml(error.message)}</p>`;
      return;
    }
    modal.body.innerHTML = `
      <p class="modal-intro">Three heroes, three timelines. Saves live in <code>saves/</code> on this machine.</p>
      <div class="save-grid">
        ${state.saves
          .map((slot) => {
            const summary = slot.summary;
            if (!slot.exists) {
              return `<div class="save-card empty">
                <header><span class="save-number">Slot ${slot.slot}</span></header>
                <h3>Empty slot</h3>
                <form class="save-form" data-create="${slot.slot}">
                  <label>Hero name
                    <input maxlength="24" placeholder="Adventurer" autocomplete="off" />
                  </label>
                  <button class="btn btn-primary" type="submit">Begin a new journey</button>
                </form>
              </div>`;
            }
            const progress = levelProgress(summary.xp || 0);
            return `<div class="save-card ${state.slot === slot.slot ? "active" : ""}">
              <header>
                <span class="save-number">Slot ${slot.slot}</span>
                ${state.slot === slot.slot ? '<span class="save-active">Playing</span>' : ""}
              </header>
              <h3>${escapeHtml(summary.player)}</h3>
              <p class="save-meta">Level ${progress.level} · ${summary.quests_completed}/${summary.total_quests} quests · ${summary.achievements} achievements</p>
              <p class="save-time">Last played ${escapeHtml(timeAgo(summary.updated_at))}</p>
              <div class="save-actions">
                <button class="btn btn-primary" data-play="${slot.slot}">Play</button>
                <button class="btn btn-ghost" data-reset="${slot.slot}">Erase</button>
              </div>
            </div>`;
          })
          .join("")}
      </div>`;

    modal.body.querySelectorAll("[data-play]").forEach((button) => {
      button.addEventListener("click", async () => {
        const slot = Number(button.dataset.play);
        button.disabled = true;
        try {
          await startSave(slot);
          modal.close();
          toast(`Welcome back, ${state.save.player.name}!`, "success");
          navigate("map");
        } catch (error) {
          toast(error.message, "error");
          button.disabled = false;
        }
      });
    });

    modal.body.querySelectorAll("[data-reset]").forEach((button) => {
      button.addEventListener("click", async () => {
        const slot = Number(button.dataset.reset);
        if (!confirm(`Erase save slot ${slot}? This cannot be undone.`)) return;
        try {
          await deleteSave(slot);
          toast(`Slot ${slot} erased.`, "info");
          await render();
          rerender();
        } catch (error) {
          toast(error.message, "error");
        }
      });
    });

    modal.body.querySelectorAll("form[data-create]").forEach((form) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const slot = Number(form.dataset.create);
        const input = form.querySelector("input");
        const button = form.querySelector("button");
        button.disabled = true;
        try {
          await createSave(slot, input.value || "Adventurer");
          modal.close();
          toast(`A new legend begins: ${state.save.player.name}.`, "success");
          navigate("map");
        } catch (error) {
          toast(error.message, "error");
          button.disabled = false;
        }
      });
    });
  };

  render();
}

// ------------------------------------------------------------------- inventory
export function openInventoryModal() {
  const { save, world } = state;
  if (!save) return;
  const owned = new Set(save.inventory || []);
  const items = world.items || [];
  const body = document.createElement("div");
  body.innerHTML = `
    <p class="modal-intro">${owned.size} of ${items.length} treasures collected. Bosses and special quests hand these out.</p>
    <div class="inventory-grid">
      ${items
        .map((item) => {
          const has = owned.has(item.id);
          return `<article class="inventory-item ${has ? "" : "locked"} rarity-${escapeHtml(item.rarity)}">
            <span class="item-icon">${has ? escapeHtml(item.icon) : "❔"}</span>
            <div>
              <h3>${has ? escapeHtml(item.name) : "Undiscovered"}</h3>
              <p>${has ? escapeHtml(item.description) : "Find it somewhere in the world."}</p>
              <span class="item-rarity">${has ? RARITY_LABEL[item.rarity] || escapeHtml(item.rarity) : "???"}</span>
            </div>
          </article>`;
        })
        .join("")}
    </div>`;
  openModal({ title: `Inventory (${owned.size}/${items.length})`, body, className: "modal-wide" });
}

// ---------------------------------------------------------------- achievements
export function openAchievementsModal() {
  const { save, world } = state;
  if (!save) return;
  const unlocked = new Set(save.achievements || []);
  const all = world.achievements || [];
  const body = document.createElement("div");
  body.innerHTML = `
    <p class="modal-intro">${unlocked.size} of ${all.length} achievements unlocked.</p>
    <div class="achievement-grid">
      ${all
        .map((achievement) => {
          const has = unlocked.has(achievement.id);
          return `<article class="achievement ${has ? "unlocked" : "locked"} tier-${escapeHtml(achievement.tier)}">
            <span class="achievement-icon">${has ? escapeHtml(achievement.icon) : "🔒"}</span>
            <div>
              <h3>${escapeHtml(achievement.name)}</h3>
              <p>${escapeHtml(achievement.description)}</p>
              <span class="achievement-tier">${escapeHtml(achievement.tier)}</span>
            </div>
          </article>`;
        })
        .join("")}
    </div>`;
  openModal({ title: `Achievements (${unlocked.size}/${all.length})`, body, className: "modal-wide" });
}

// ------------------------------------------------------------------------ help
export function openHelpModal() {
  const body = document.createElement("div");
  body.className = "help-body";
  body.innerHTML = `
    <h3>How to play</h3>
    <ul>
      <li>Pick a save slot, then follow the trail from Variables Village to Algorithms Abyss.</li>
      <li>Each quest gives you a story, a task, starter code and a set of hidden and visible tests.</li>
      <li>Write Python in the editor and press <strong>Run tests</strong>. The local server runs your code in a throw-away sandbox with a time limit.</li>
      <li>Pass every test to earn XP, items and achievements. Bosses guard the end of each band of ten.</li>
    </ul>
    <h3>Editor shortcuts</h3>
    <ul>
      <li><kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd> — run tests</li>
      <li><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> — indent / dedent</li>
      <li>Your draft is saved in this browser per quest.</li>
    </ul>
    <h3>Good to know</h3>
    <ul>
      <li>Everything is local: no accounts, no network, no telemetry. Saves are plain JSON files in the project's <code>saves/</code> folder.</li>
      <li>The grader stops infinite loops, memory hogs and output spam. It is a teaching sandbox, not a hostile-code prison.</li>
      <li>Hints are free. Replaying a cleared quest gives no extra XP, but it is a fine way to practice.</li>
    </ul>`;
  openModal({ title: "Adventurer's Handbook", body, className: "modal-wide" });
}
