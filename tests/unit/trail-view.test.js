/* @vitest-environment jsdom */
import { beforeEach, expect, test, vi } from "vitest";
import { renderTrailPage } from "../../src/ui/trail-view.js";
import { createInitialState } from "../../src/state/reducer.js";
import { levels } from "../../src/curriculum/index.js";
import { UNITS } from "../../src/curriculum/structure.js";

const passed = { passedAt: "2026-09-24T12:00:00.000Z" };
beforeEach(() => document.body.replaceChildren());

function setup(state = {}, handlers = {}) {
  const body = document.createElement("div");
  document.body.append(body);
  const onLesson = vi.fn();
  renderTrailPage(
    document,
    body,
    { ...createInitialState(), ...state },
    { onLesson, ...handlers },
  );
  const mission = (id) => body.querySelector(`[data-trail-mission="${id}"]`);
  const ids = () =>
    [...body.querySelectorAll("[data-trail-mission]")].map((node) =>
      Number(node.dataset.trailMission),
    );
  const find = (text) => {
    const search = body.querySelector('input[type="search"]');
    search.value = text;
    search.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const preview = body.querySelector("[data-mission-preview]");
  return { body, onLesson, mission, ids, find, preview };
}

test("shows all 160 missions in order, grouped into named units", () => {
  const { body, mission, ids } = setup();
  expect(ids()).toEqual(levels.map(({ id }) => id));
  expect([...body.querySelectorAll(".trail-unit h2")]).toHaveLength(
    UNITS.length,
  );
  for (const unit of UNITS) expect(body.textContent).toContain(unit.title);
  expect(mission(160).getAttribute("aria-label")).toContain("Locked");
  expect(mission(160).getAttribute("aria-label")).toContain(levels[159].title);
});

test("a locked mission can be previewed but not opened; the first one can", () => {
  const { mission, preview, onLesson } = setup();
  mission(160).click();
  expect(preview.textContent).toContain(levels[159].title);
  expect(preview.textContent).toContain("Finish the missions before it");
  expect(preview.querySelector("button").disabled).toBe(true);
  mission(160).click();
  preview.querySelector("button").click();
  expect(onLesson).not.toHaveBeenCalled();
  mission(1).click();
  preview.querySelector("button").click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(1);
});

test("search matches titles and unit names, and clearing it restores everything", () => {
  const { body, ids, find } = setup();
  find("basic classes");
  expect(ids()).toEqual(
    levels.filter(({ unitId }) => unitId === 17).map(({ id }) => id),
  );
  find("nothing can match this");
  expect(ids()).toEqual([]);
  expect(body.textContent).toContain("No missions found");
  [...body.querySelectorAll("button")]
    .find((node) => node.textContent === "Clear search")
    .click();
  expect(ids()).toHaveLength(160);
  expect(document.activeElement).toBe(
    body.querySelector('input[type="search"]'),
  );
});

test("the first open unfinished mission is current, and finished ones stay open", () => {
  const { mission, preview, onLesson } = setup({
    currentLevelId: 17,
    completed: { 17: passed },
  });
  expect(mission(1).getAttribute("aria-current")).toBe("step");
  expect(mission(17).getAttribute("aria-label")).toContain("Completed");
  expect(preview.querySelector("button").textContent).toBe("Open again");
  preview.querySelector("button").click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(17);
});

test("opens on the current mission and its unit", () => {
  const { mission, preview } = setup({
    currentLevelId: 121,
    completed: Object.fromEntries(
      levels.slice(0, 120).map(({ id }) => [id, passed]),
    ),
  });
  expect(mission(121).getAttribute("aria-current")).toBe("step");
  expect(preview.textContent).toContain("Useful Modules");
});

test("search text is never treated as HTML", () => {
  const { body, onLesson, find } = setup();
  find('<img src=x onerror="alert(1)">');
  expect(body.querySelector("img")).toBeNull();
  expect(onLesson).not.toHaveBeenCalled();
});

test("a search from the title bar opens with its results", () => {
  const { body, ids } = setup({}, { initialSearch: "basic classes" });
  expect(body.querySelector('input[type="search"]').value).toBe(
    "basic classes",
  );
  expect(ids()).toHaveLength(12);
});
