// Quest screen: lore, hints, code editor and graded test results.

import { state } from "../state.js";
import { gradeQuest, loadQuest } from "../actions.js";
import { escapeHtml, renderMarkdown } from "../markdown.js";
import { attachEditor } from "../editor.js";
import { itemChip, toast } from "../ui.js";
import { isQuestComplete, questUnlocked, regionUnlocked, worldProgress } from "../unlock.js";
import { openSavesModal } from "./modals.js";

const draftKey = (id) => `pyquest.draft.${id}`;
const hintsKey = (id) => `pyquest.hints.${id}`;

const STATUS_ICON = { passed: "✓", failed: "✗", error: "!", timeout: "⏱" };

function promptPanel(container, title, text, buttonLabel, onClick) {
  container.innerHTML = `<div class="panel prompt-panel">
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(text)}</p>
    <button class="btn btn-primary" id="prompt-action">${escapeHtml(buttonLabel)}</button>
  </div>`;
  container.querySelector("#prompt-action").addEventListener("click", onClick);
}

function hintsHtml(quest, revealed) {
  const items = quest.hints
    .slice(0, revealed)
    .map(
      (hint, index) => `<li class="hint">
        <span class="hint-number">${index + 1}</span>
        <div class="hint-text">${renderMarkdown(hint)}</div>
      </li>`,
    )
    .join("");
  const more =
    revealed < quest.hints.length
      ? `<button class="btn btn-ghost btn-small" id="reveal-hint">Reveal hint ${revealed + 1} of ${quest.hints.length}</button>`
      : `<p class="hint-text">All hints revealed. Slow and steady is still steady.</p>`;
  return `<h2>Hints <span class="hint-count">${revealed}/${quest.hints.length}</span></h2>
    <ol class="hint-list">${items}</ol>
    ${more}`;
}

function testRow(result) {
  const open = result.status !== "passed" ? "open" : "";
  return `<details class="test-row ${result.status} ${result.hidden ? "hidden-test" : ""}" ${open}>
    <summary>
      <span class="test-status">${STATUS_ICON[result.status] || "?"}</span>
      <span class="test-name">${escapeHtml(result.name)}</span>
      ${result.hidden ? '<span class="tag tag-hidden">hidden</span>' : ""}
      <span class="test-ms">${result.duration_ms} ms</span>
    </summary>
    ${result.message ? `<p class="test-message">${escapeHtml(result.message)}</p>` : ""}
    ${result.stdout ? `<pre class="test-stdout">${escapeHtml(result.stdout)}</pre>` : ""}
  </details>`;
}

function nextButton(quest, region) {
  const next = region.quests.find((candidate) => candidate.order === quest.order + 1);
  if (next) {
    return `<a class="btn btn-primary" href="#/quest/${escapeHtml(next.id)}">Next: ${escapeHtml(next.title)} →</a>`;
  }
  const index = state.world.regions.findIndex((candidate) => candidate.id === region.id);
  const nextRegion = state.world.regions[index + 1];
  if (nextRegion) {
    return `<a class="btn btn-primary" href="#/region/${escapeHtml(nextRegion.id)}">Onward to ${escapeHtml(nextRegion.name)} →</a>`;
  }
  return `<a class="btn" href="#/map">Back to the world map</a>`;
}

function endingLink() {
  if (!state.world || !state.save) return "";
  const overall = worldProgress(state.world, state.save);
  if (!overall.total || overall.done !== overall.total) return "";
  return `<a class="btn btn-primary" href="#/ending">See the ending →</a>`;
}

function rewardsHtml(payload, quest, region) {
  const rewards = payload.rewards;
  const world = state.world;
  if (!rewards) {
    return `<div class="reward-panel">
      <h3>Quest complete!</h3>
      <p>No save slot was active, so nothing was recorded. Choose a hero to keep your progress.</p>
    </div>`;
  }
  if (rewards.replay) {
    return `<div class="reward-panel">
      <h3>Replay complete</h3>
      <p>This quest was already cleared, so no extra XP this time. Practice is its own reward.</p>
      <div class="reward-next">${nextButton(quest, region)} ${endingLink()}</div>
    </div>`;
  }
  if (!rewards.applied) return "";
  const items = (rewards.items || [])
    .map((id) => world.items.find((item) => item.id === id))
    .filter(Boolean);
  const achievements = (rewards.achievements || [])
    .map((id) => world.achievements.find((achievement) => achievement.id === id))
    .filter(Boolean);
  return `<div class="reward-panel">
    <h3>Quest complete! <span class="reward-xp">+${rewards.xp} XP</span></h3>
    ${rewards.leveled_up ? `<p class="reward-line">🌟 Level up! You reached level ${rewards.level_after}.</p>` : ""}
    ${items.map((item) => `<p class="reward-line">${escapeHtml(item.icon)} Found <strong>${escapeHtml(item.name)}</strong> <span class="item-rarity">${escapeHtml(item.rarity)}</span></p>`).join("")}
    ${achievements.map((achievement) => `<p class="reward-line">🏆 Achievement: <strong>${escapeHtml(achievement.name)}</strong></p>`).join("")}
    ${rewards.region_cleared ? `<p class="reward-line">🗺️ Region cleared: <strong>${escapeHtml(region.name)}</strong>!</p>` : ""}
    <div class="reward-next">${nextButton(quest, region)} ${endingLink()}</div>
  </div>`;
}

function renderResults(container, payload, quest, region) {
  const banner = payload.passed
    ? `<div class="result-banner success">
        <span class="result-icon">✦</span>
        <div><h3>All ${payload.total} tests passed</h3><p>Beautiful. The quest is cleared.</p></div>
        <span class="result-time">${payload.duration_ms} ms</span>
      </div>`
    : `<div class="result-banner failure">
        <span class="result-icon">✧</span>
        <div><h3>${payload.passed_count} / ${payload.total} tests passed</h3><p>Read the failing tests, adjust your code, and run again.</p></div>
        <span class="result-time">${payload.duration_ms} ms</span>
      </div>`;
  container.innerHTML = `
    ${banner}
    ${payload.passed ? rewardsHtml(payload, quest, region) : ""}
    <div class="test-list">${payload.results.map(testRow).join("")}</div>`;
}

export async function renderQuest(container, questId) {
  const { world, save } = state;
  const region =
    world && world.regions.find((candidate) => candidate.quests.some((quest) => quest.id === questId));
  if (!region) {
    container.innerHTML = `<div class="panel"><h1>Lost in the fog</h1><p>That quest does not exist.</p><a class="btn" href="#/map">Back to the map</a></div>`;
    return;
  }
  const card = region.quests.find((quest) => quest.id === questId);

  if (!save) {
    promptPanel(
      container,
      "Choose a hero first",
      "Create or pick a save slot before setting out.",
      "Open save slots",
      openSavesModal,
    );
    return;
  }
  if (!regionUnlocked(world, save, region) || !questUnlocked(region, save, card)) {
    container.innerHTML = `<div class="panel prompt-panel" style="--region-color:${escapeHtml(region.color)}">
      <p class="eyebrow">${escapeHtml(region.name)}</p>
      <h1>${escapeHtml(card.title)}</h1>
      <p>This quest is still sealed. Clear the quests before it on the trail to open it.</p>
      <a class="btn" href="#/region/${escapeHtml(region.id)}">← Back to ${escapeHtml(region.name)}</a>
    </div>`;
    return;
  }

  container.innerHTML = `<div class="panel"><p class="loading-line"><span class="spinner"></span> Opening the quest scroll…</p></div>`;
  let quest;
  try {
    quest = await loadQuest(questId);
  } catch (error) {
    container.innerHTML = `<div class="panel"><h1>The scroll is missing</h1><p>${escapeHtml(error.message)}</p><a class="btn" href="#/region/${escapeHtml(region.id)}">Back to the region</a></div>`;
    return;
  }
  if (location.hash !== `#/quest/${questId}`) return;

  let revealed = Math.min(
    Number(localStorage.getItem(hintsKey(questId)) || 0) || 0,
    quest.hints.length,
  );
  const alreadyCleared = isQuestComplete(save, questId);

  container.innerHTML = `
    <section class="quest-screen" style="--region-color:${escapeHtml(region.color)}">
      <nav class="crumbs">
        <a href="#/region/${escapeHtml(region.id)}">← ${escapeHtml(region.icon)} ${escapeHtml(region.name)}</a>
        <span class="crumb-sep">/</span>
        <span>Quest ${card.order}${alreadyCleared ? " · cleared" : ""}</span>
      </nav>
      <header class="quest-head">
        <div>
          <p class="eyebrow">${card.kind === "boss" ? "Boss quest" : "Quest"} · ${escapeHtml(region.name)}</p>
          <h1>${escapeHtml(quest.title)}</h1>
          <div class="quest-tags">
            ${quest.concepts.map((concept) => `<span class="tag">${escapeHtml(concept)}</span>`).join("")}
            <span class="difficulty">${"★".repeat(quest.difficulty || 1)}</span>
          </div>
        </div>
        <div class="quest-xp-badge">+${quest.xp}<small>XP</small></div>
      </header>
      <div class="quest-grid">
        <aside class="quest-scroll">
          <div class="lore">${renderMarkdown(quest.lore)}</div>
          <div class="brief"><h2>The task</h2>${renderMarkdown(quest.brief)}</div>
          <div class="hints-panel" id="hints-panel">${hintsHtml(quest, revealed)}</div>
          ${quest.reward_item ? `<div class="reward-preview"><h2>Reward</h2>${itemChip(quest.reward_item)}</div>` : ""}
        </aside>
        <section class="quest-workbench">
          <div class="editor-toolbar">
            <div class="editor-title"><span class="window-dots"><i></i><i></i><i></i></span> ${escapeHtml(quest.id)}.py</div>
            <div class="editor-actions">
              <button class="btn btn-ghost btn-small" id="reset-code" type="button">Reset</button>
              <button class="btn btn-primary btn-small" id="run-code" type="button">Run tests <kbd>⌘↵</kbd></button>
            </div>
          </div>
          <div class="editor-wrap">
            <pre class="editor-gutter" id="editor-gutter" aria-hidden="true"></pre>
            <textarea id="code-editor" class="code-editor" spellcheck="false" autocomplete="off"
              autocapitalize="off" aria-label="Python code editor"></textarea>
          </div>
          <div class="results" id="results">
            <div class="results-idle">
              <span>Test results will appear here.</span>
              <span class="hint-text">Write code, then press Run tests.</span>
            </div>
          </div>
        </section>
      </div>
    </section>`;

  const textarea = container.querySelector("#code-editor");
  const gutter = container.querySelector("#editor-gutter");
  const runButton = container.querySelector("#run-code");
  const resetButton = container.querySelector("#reset-code");
  const results = container.querySelector("#results");
  const hintsPanel = container.querySelector("#hints-panel");

  const draft = localStorage.getItem(draftKey(questId));
  textarea.value = draft !== null ? draft : quest.starter_code;

  let saveTimer = null;
  textarea.addEventListener("input", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (textarea.value.trim()) localStorage.setItem(draftKey(questId), textarea.value);
      else localStorage.removeItem(draftKey(questId));
    }, 300);
  });

  const editor = attachEditor(textarea, gutter, { onRun: () => run() });

  async function run() {
    if (runButton.disabled) return;
    runButton.disabled = true;
    runButton.textContent = "Running…";
    results.innerHTML = `<div class="results-running"><span class="spinner"></span> Running ${quest.tests.length} tests…</div>`;
    try {
      const payload = await gradeQuest(quest, textarea.value, revealed);
      renderResults(results, payload, quest, region);
      if (payload.passed) {
        toast(`Quest complete: ${quest.title}`, "success");
      }
    } catch (error) {
      results.innerHTML = `<div class="result-banner failure">
        <span class="result-icon">⚠</span>
        <div><h3>Could not grade</h3><p>${escapeHtml(error.message)}</p></div>
      </div>`;
    } finally {
      runButton.disabled = false;
      runButton.innerHTML = "Run tests <kbd>⌘↵</kbd>";
    }
  }

  runButton.addEventListener("click", run);
  resetButton.addEventListener("click", () => {
    if (!confirm("Reset to the starter code? Your current draft will be lost.")) return;
    textarea.value = quest.starter_code;
    localStorage.removeItem(draftKey(questId));
    editor.updateGutter();
    textarea.focus();
  });

  hintsPanel.addEventListener("click", (event) => {
    const button = event.target.closest("#reveal-hint");
    if (!button) return;
    revealed = Math.min(revealed + 1, quest.hints.length);
    localStorage.setItem(hintsKey(questId), String(revealed));
    hintsPanel.innerHTML = hintsHtml(quest, revealed);
  });

  textarea.focus();
}
