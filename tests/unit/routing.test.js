import { describe, expect, test } from "vitest";

import { createInitialState } from "../../src/state/reducer.js";
import {
  canonicalLevelId,
  createHashRouter,
  parseLevelHash,
  serializeLevelHash,
} from "../../src/app/routing.js";

function fakeWindow(initialHash = "") {
  const listeners = new Map();
  return {
    location: { hash: initialHash },
    addEventListener: (type, listener) => listeners.set(type, listener),
    removeEventListener: (type) => listeners.delete(type),
    emit: (type) => listeners.get(type)?.(),
    reload: () => {
      throw new Error("routing must not reload");
    },
  };
}

function stateWithUnlock(highestUnlockedLevelId) {
  return { ...createInitialState(), highestUnlockedLevelId };
}

describe("Task 15 hash routing", () => {
  test("parses and serializes canonical level hashes", () => {
    expect(parseLevelHash("#level=12")).toBe(12);
    expect(parseLevelHash("#level=12&extra=yes")).toBeNull();
    expect(parseLevelHash("#other=12")).toBeNull();
    expect(serializeLevelHash(12)).toBe("#level=12");
  });

  test("normalizes malformed, out-of-range, and locked routes to the highest unlocked level", () => {
    expect(canonicalLevelId("#wat", 12)).toBe(12);
    expect(canonicalLevelId("#level=0", 12)).toBe(12);
    expect(canonicalLevelId("#level=51", 12)).toBe(12);
    expect(canonicalLevelId("#level=12", 4)).toBe(4);
  });

  test("selects the hash level through dispatch on start", () => {
    const window = fakeWindow("#level=12");
    const actions = [];
    const router = createHashRouter({
      window,
      getState: () => stateWithUnlock(12),
      dispatch: (action) => actions.push(action),
    });

    router.start();

    expect(actions).toEqual([{ type: "SELECT_LEVEL", levelId: 12 }]);
    router.destroy();
  });

  test("canonicalizes a locked route without reloading", () => {
    const window = fakeWindow("#level=12");
    const actions = [];
    const router = createHashRouter({
      window,
      getState: () => stateWithUnlock(4),
      dispatch: (action) => actions.push(action),
    });

    router.start();

    expect(window.location.hash).toBe("#level=4");
    expect(actions).toEqual([{ type: "SELECT_LEVEL", levelId: 4 }]);
  });

  test("handles Back and Forward hash changes as selection requests", () => {
    const window = fakeWindow("#level=2");
    const actions = [];
    const router = createHashRouter({
      window,
      getState: () => stateWithUnlock(3),
      dispatch: (action) => actions.push(action),
    });

    router.start();
    window.location.hash = "#level=3";
    window.emit("hashchange");
    window.location.hash = "#level=2";
    window.emit("hashchange");

    expect(actions).toEqual([
      { type: "SELECT_LEVEL", levelId: 2 },
      { type: "SELECT_LEVEL", levelId: 3 },
      { type: "SELECT_LEVEL", levelId: 2 },
    ]);
    router.destroy();
  });

  test("restores the current hash when a running controller rejects selection", () => {
    const window = fakeWindow("#level=2");
    let state = {
      ...stateWithUnlock(3),
      currentLevelId: 2,
      runtime: { status: "running", progress: null, result: null },
    };
    const router = createHashRouter({
      window,
      getState: () => state,
      dispatch: (action) => {
        if (
          state.runtime.status !== "running" ||
          action.levelId === state.currentLevelId
        ) {
          state = { ...state, currentLevelId: action.levelId };
        }
        return state;
      },
    });
    router.start();

    window.location.hash = "#level=3";
    window.emit("hashchange");

    expect(state.currentLevelId).toBe(2);
    expect(window.location.hash).toBe("#level=2");
    router.destroy();
  });

  test("updates hashes without reload and never mutates supplied state", () => {
    const window = fakeWindow("#level=1");
    const actions = [];
    const state = Object.freeze(stateWithUnlock(3));
    const router = createHashRouter({
      window,
      getState: () => state,
      dispatch: (action) => actions.push(action),
    });

    router.navigate(3);

    expect(window.location.hash).toBe("#level=3");
    expect(actions).toEqual([{ type: "SELECT_LEVEL", levelId: 3 }]);
    expect(state.currentLevelId).toBe(1);
  });
});
