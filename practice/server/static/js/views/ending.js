// The ending screen, shown when every quest in the world is complete.

import { state } from "../state.js";
import { escapeHtml } from "../markdown.js";
import { worldProgress } from "../unlock.js";
import { levelProgress } from "../format.js";

export function renderEnding(container) {
  const { world, save } = state;
  if (!world) {
    container.innerHTML = `<div class="panel"><p>Loading…</p></div>`;
    return;
  }
  const overall = worldProgress(world, save);
  const finished = overall.total > 0 && overall.done === overall.total;
  if (!finished) {
    container.innerHTML = `<div class="panel prompt-panel">
      <h1>The story is not over yet</h1>
      <p>You have cleared ${overall.done} of ${overall.total} quests. The ending waits at the bottom of Algorithms Abyss.</p>
      <a class="btn" href="#/map">Back to the world map</a>
    </div>`;
    return;
  }
  const level = levelProgress(save.xp);
  const stats = save.stats || {};
  container.innerHTML = `
    <section class="ending-screen">
      <div class="ending-stars" aria-hidden="true">✦ ✧ ✦ ✧ ✦</div>
      <p class="eyebrow">The end of the trail</p>
      <h1>You have finished Python Quest.</h1>
      <div class="ending-prose">
        <p>Six regions ago you named your first value. Then you learned to repeat, to return,
        to build objects, to await, and finally to measure the cost of every step. The serpent
        that guards the language has nothing left to teach you that you cannot teach yourself.</p>
        <p>Variables Village keeps your ledger. Loop Forest still rustles. The Forge is warm,
        the Castle is lit, the Archipelago tides, and the Abyss... the Abyss is quiet now.</p>
        <p>Not empty. Just quiet. There is a difference, and you know it.</p>
      </div>
      <div class="ending-card">
        <h2>${escapeHtml(save.player.name)}</h2>
        <p class="ending-title">Level ${level.level} Python Sage</p>
        <dl class="ending-stats">
          <div><dt>Quests</dt><dd>${overall.done}/${overall.total}</dd></div>
          <div><dt>Bosses</dt><dd>${stats.bosses_defeated || 0}</dd></div>
          <div><dt>Achievements</dt><dd>${(save.achievements || []).length}</dd></div>
          <div><dt>Items</dt><dd>${(save.inventory || []).length}</dd></div>
          <div><dt>Tests passed</dt><dd>${stats.tests_passed || 0}</dd></div>
          <div><dt>First-try streak</dt><dd>${stats.best_first_try_streak || 0}</dd></div>
        </dl>
      </div>
      <p class="ending-foot">The world was built by the Savant swarm: many hands, one Python. Thank you for playing.</p>
      <div class="ending-actions">
        <a class="btn btn-primary" href="#/map">Wander the world again</a>
        <button class="btn" id="ending-saves">Switch hero</button>
      </div>
    </section>`;

  const saves = container.querySelector("#ending-saves");
  if (saves) {
    saves.addEventListener("click", async () => {
      const { openSavesModal } = await import("./modals.js");
      openSavesModal();
    });
  }
}
