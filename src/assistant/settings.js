import { MODEL_APPS, normalizeAddress } from "./client.js";

// Kept apart from course progress: clearing, exporting or importing a course
// never touches the model connection.
export const ASSISTANT_STORAGE_KEY = "trailcraft:assistant:v1";

const DEFAULTS = Object.freeze({
  app: MODEL_APPS[0].id,
  address: MODEL_APPS[0].address,
  model: "",
  open: null,
});

export function loadAssistantSettings(storage) {
  try {
    const saved = JSON.parse(storage.getItem(ASSISTANT_STORAGE_KEY)) ?? {};
    return {
      app: MODEL_APPS.some(({ id }) => id === saved.app)
        ? saved.app
        : DEFAULTS.app,
      // Throws for any address that is not on this computer.
      address: normalizeAddress(saved.address ?? DEFAULTS.address),
      model: typeof saved.model === "string" ? saved.model : DEFAULTS.model,
      open: typeof saved.open === "boolean" ? saved.open : DEFAULTS.open,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveAssistantSettings(storage, settings) {
  try {
    storage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // The chat still works for this visit when nothing can be saved.
  }
}
