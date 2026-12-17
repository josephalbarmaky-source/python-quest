// A tiny observable store. Views read `state`; the HUD subscribes.

const listeners = new Set();

export const state = {
  world: null,
  saves: [],
  slotsTotal: 3,
  slot: null,
  save: null,
  summary: null,
  questCache: new Map(),
  bootError: null,
};

export function setState(patch) {
  Object.assign(state, patch);
  for (const listener of [...listeners]) {
    try {
      listener(state);
    } catch (error) {
      console.error("state listener failed", error);
    }
  }
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
