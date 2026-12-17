// Bootstrap: load the world, restore the active save, start routing.

import { api } from "./api.js";
import { activeSaveSlot, refreshSaves, startSave } from "./actions.js";
import { setState, subscribe } from "./state.js";
import { currentRoute, setRenderer } from "./router.js";
import { renderHud } from "./hud.js";
import { renderMap } from "./views/map.js";
import { renderRegion } from "./views/region.js";
import { renderQuest } from "./views/quest.js";
import { renderEnding } from "./views/ending.js";
import { escapeHtml } from "./markdown.js";
import { toast } from "./ui.js";

async function route() {
  const view = document.getElementById("view");
  window.scrollTo({ top: 0 });
  const { name, id } = currentRoute();
  try {
    if (name === "region" && id) renderRegion(view, id);
    else if (name === "quest" && id) await renderQuest(view, id);
    else if (name === "ending") renderEnding(view);
    else renderMap(view);
  } catch (error) {
    console.error(error);
    view.innerHTML = `<div class="panel">
      <h1>The magic fizzled</h1>
      <p>${escapeHtml(error.message || "Something went wrong.")}</p>
      <a class="btn" href="#/map">Back to the map</a>
    </div>`;
  }
}

async function boot() {
  renderHud();
  subscribe(renderHud);

  const skip = document.querySelector(".skip-link");
  if (skip) {
    skip.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById("view")?.focus();
    });
  }

  try {
    const world = await api.world();
    setState({ world });
  } catch (error) {
    document.getElementById("view").innerHTML = `<div class="panel">
      <h1>The world is asleep</h1>
      <p>${escapeHtml(error.message)}</p>
    </div>`;
    return;
  }

  try {
    await refreshSaves();
  } catch (error) {
    toast(error.message, "error");
  }

  const slot = activeSaveSlot();
  if (slot) {
    try {
      await startSave(slot);
    } catch {
      localStorage.removeItem("pyquest.slot");
    }
  }

  setRenderer(route);
  window.addEventListener("hashchange", route);
  await route();
}

boot();
