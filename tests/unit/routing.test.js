import { describe, expect, test } from "vitest";
import { createInitialState, reduce } from "../../src/state/reducer.js";
import {
  createHashRouter,
  parseLevelHash,
  serializeLevelHash,
} from "../../src/app/routing.js";
import { getLevel } from "../../src/curriculum/index.js";
function fakeWindow(initialHash = "") {
  const listeners = new Map();
  return {
    location: { hash: initialHash },
    addEventListener: (t, l) => listeners.set(t, l),
    removeEventListener: (t) => listeners.delete(t),
    emit: (t) => listeners.get(t)?.(),
    reload: () => {
      throw new Error("must not reload");
    },
  };
}
function harness(hash, extra = {}) {
  const window = fakeWindow(hash);
  let state = { ...createInitialState(), ...extra };
  const router = createHashRouter({
    window,
    getState: () => state,
    dispatch: (action) => (state = reduce(state, action)),
  });
  return { window, router, state: () => state };
}
describe("stable course routes and legacy navigation", () => {
  test("parses only valid legacy hash syntax and serializes stable identities", () => {
    expect(parseLevelHash("#level=12")).toBe(12);
    expect(parseLevelHash("#level=12&extra=yes")).toBeNull();
    expect(parseLevelHash("#other=12")).toBeNull();
    expect(serializeLevelHash(1, "practice")).toBe(
      `#/learn/${getLevel(1).key}/practice`,
    );
  });
  test("restores a valid saved page on malformed hashes without reloading", () => {
    const h = harness("#wat", { currentPage: "notes" });
    h.router.start();
    expect(h.window.location.hash).toBe("#/notes");
    h.router.destroy();
  });
  test.each(["", "#", "#/"])(
    "opens Home for the ordinary visit hash %j while retaining lesson progress",
    (hash) => {
      const h = harness(hash, {
        currentPage: "notes",
        currentLevelId: 2,
        currentStage: "practice",
        completed: { 1: { passingCode: "done" } },
      });
      h.router.start();
      expect(h.state()).toMatchObject({
        currentPage: "home",
        currentLevelId: 2,
        currentStage: "practice",
      });
      expect(h.window.location.hash).toBe("#/home");
      h.router.destroy();
    },
  );
  test("opens an explicit Home route without replacing the saved lesson", () => {
    const h = harness("#/home", {
      currentPage: "learn",
      currentLevelId: 2,
      currentStage: "task",
      completed: { 1: { passingCode: "done" } },
    });
    h.router.start();
    expect(h.state()).toMatchObject({
      currentPage: "home",
      currentLevelId: 2,
      currentStage: "task",
    });
    h.router.destroy();
  });
  test("selects a stable hash through the reducer", () => {
    const h = harness(serializeLevelHash(1, "task"));
    h.router.start();
    expect(h.state()).toMatchObject({
      currentLevelId: 1,
      currentStage: "task",
      currentPage: "learn",
    });
    h.router.destroy();
  });
  test("does not unlock a route with unsatisfied prerequisites", () => {
    const h = harness(serializeLevelHash(3));
    h.router.start();
    expect(h.state().currentLevelId).toBe(1);
    expect(h.window.location.hash).toBe(serializeLevelHash(1));
    h.router.destroy();
  });
  test("handles back and forward page changes", () => {
    const h = harness("#/notes");
    h.router.start();
    h.window.location.hash = "#/portfolio";
    h.window.emit("hashchange");
    expect(h.state().currentPage).toBe("portfolio");
    h.window.location.hash = "#/notes";
    h.window.emit("hashchange");
    expect(h.state().currentPage).toBe("notes");
    h.router.destroy();
  });
  test("restores current lesson and stage if an active run rejects selection", () => {
    const h = harness(serializeLevelHash(1, "task"), {
      currentStage: "task",
      completed: { 1: { passingCode: "done" } },
      runtime: { status: "running", result: null, progress: null },
    });
    h.router.start();
    h.window.location.hash = serializeLevelHash(2, "practice");
    h.window.emit("hashchange");
    expect(h.state()).toMatchObject({
      currentLevelId: 1,
      currentStage: "task",
    });
    expect(h.window.location.hash).toBe(serializeLevelHash(1, "task"));
    h.router.destroy();
  });
  test("dispatch owns changes without mutating supplied immutable state", () => {
    const window = fakeWindow();
    const state = Object.freeze(createInitialState());
    const actions = [];
    const router = createHashRouter({
      window,
      getState: () => state,
      dispatch: (a) => actions.push(a),
    });
    router.navigate({ page: "notes" });
    expect(state.currentPage).toBe("home");
    expect(actions).toEqual([{ type: "SELECT_PAGE", page: "notes" }]);
    router.destroy();
  });
});
