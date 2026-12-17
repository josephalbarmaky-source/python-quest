// Side effects that touch the server or persisted local state.

import { api } from "./api.js";
import { setState, state } from "./state.js";

const SLOT_KEY = "pyquest.slot";

export function activeSaveSlot() {
  const slot = Number(localStorage.getItem(SLOT_KEY));
  return Number.isInteger(slot) && slot > 0 ? slot : null;
}

export async function refreshSaves() {
  const data = await api.saves();
  setState({ saves: data.slots, slotsTotal: data.slots_total });
  return data.slots;
}

export async function startSave(slot) {
  const data = await api.save(slot);
  localStorage.setItem(SLOT_KEY, String(slot));
  setState({ slot, save: data.save, summary: data.summary });
  return data;
}

export async function createSave(slot, name, overwrite = false) {
  await api.createSave(slot, name, overwrite);
  await refreshSaves();
  return startSave(slot);
}

export async function deleteSave(slot) {
  await api.resetSave(slot);
  if (state.slot === slot) {
    localStorage.removeItem(SLOT_KEY);
    setState({ slot: null, save: null, summary: null });
  }
  await refreshSaves();
}

export async function gradeQuest(quest, code, hintsUsed = 0) {
  const payload = { quest_id: quest.id, code, hints_used: hintsUsed };
  if (state.slot) payload.slot = state.slot;
  const result = await api.grade(payload);
  if (result.save) {
    setState({ save: result.save, summary: result.save_summary });
    refreshSaves().catch(() => {});
  }
  return result;
}

export async function loadQuest(questId) {
  if (state.questCache.has(questId)) return state.questCache.get(questId);
  const quest = await api.quest(questId);
  state.questCache.set(questId, quest);
  return quest;
}
