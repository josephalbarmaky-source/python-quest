/* @vitest-environment jsdom */
import { test, expect } from "vitest";
import { createHashRouter, serializeLevelHash } from "../../src/app/routing.js";
import { createInitialState, reduce } from "../../src/state/reducer.js";
import { getLevel } from "../../src/curriculum/index.js";
function setup(hash) {
  window.history.replaceState(null, "", hash);
  let state = { ...createInitialState(), onboardingComplete: true };
  const router = createHashRouter({
    window,
    getState: () => state,
    dispatch: (a) => (state = reduce(state, a)),
  });
  router.start();
  return { router, state: () => state };
}
test("stable lesson route includes lesson key and stage", () => {
  expect(serializeLevelHash(1, "practice")).toBe(
    `#/learn/${getLevel(1).key}/practice`,
  );
});
test("pages preserve selected lesson and route back to a stage", () => {
  const { router, state } = setup("#/notes");
  expect(state().currentPage).toBe("notes");
  router.navigate({ page: "learn", levelId: 1, stage: "practice" });
  expect(state().currentStage).toBe("practice");
  expect(window.location.hash).toContain("/practice");
  router.destroy();
});
test("unmapped old numbered link opens archive instead of silently treating it as new lesson", () => {
  const { router, state } = setup("#level=1");
  expect(state().currentPage).toBe("archive");
  expect(window.location.hash).toBe("#/archive/1");
  router.destroy();
});
