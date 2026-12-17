/* @vitest-environment jsdom */
import { beforeEach, expect, test, vi } from "vitest";
import { renderTrailPage } from "../../src/ui/trail-view.js";
import { createInitialState } from "../../src/state/reducer.js";
import { levels } from "../../src/curriculum/index.js";

beforeEach(() => {
  document.body.replaceChildren();
});
function setup(overrides = {}, widgets = {}) {
  const body = document.createElement("div");
  document.body.append(body);
  const onLesson = vi.fn();
  renderTrailPage(
    document,
    body,
    { ...createInitialState(), ...overrides },
    { onLesson, widgets },
  );
  return { body, onLesson };
}
function named(body, name) {
  return [...body.querySelectorAll("button")].find((node) =>
    node.textContent.includes(name),
  );
}
function allMissions(body) {
  named(body, "All 160 missions").click();
  return [...body.querySelectorAll("[data-catalog-mission]")];
}

test("all 160 missions are discoverable in curriculum order, including locked missions", () => {
  const { body } = setup();
  const missions = allMissions(body);
  expect(missions.map((node) => Number(node.dataset.catalogMission))).toEqual(
    levels.map((level) => level.id),
  );
  expect(missions[0].textContent).toContain(levels[0].title);
  expect(missions[159].textContent).toContain(levels[159].title);
  expect(missions[159].disabled).toBe(false);
  expect(missions[159].getAttribute("aria-label")).toContain("Locked");
});

test("a locked mission opens an honest preview but cannot start; the first mission can", () => {
  const { body, onLesson } = setup();
  allMissions(body).at(-1).click();
  const preview = body.querySelector("[data-mission-preview]");
  expect(preview.textContent).toContain(levels[159].title);
  expect(preview.textContent).toContain("Complete the earlier missions");
  expect(preview.querySelector("button").disabled).toBe(true);
  preview.querySelector("button").click();
  expect(onLesson).not.toHaveBeenCalled();
  body.querySelector('[data-catalog-mission="1"]').click();
  preview.querySelector("button").click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(1);
});

test("chapter controls expose each chapter in curriculum keyboard order and keep the control focused", () => {
  const { body } = setup();
  const chapter4 = named(body, "Units 16–19");
  chapter4.focus();
  chapter4.click();
  const nodes = [...body.querySelectorAll("[data-trail-mission]")];
  expect(nodes.map((node) => Number(node.dataset.trailMission))).toEqual(
    levels.filter((level) => level.unitId >= 16).map((level) => level.id),
  );
  expect(chapter4.getAttribute("aria-pressed")).toBe("true");
  expect(document.activeElement).toBe(chapter4);
  named(body, "Units 1–5").click();
  expect(body.querySelector('[data-trail-mission="1"]')).not.toBeNull();
});

test("search matches lesson titles and unit names; no results and clearing restore the full catalog", () => {
  const { body } = setup();
  allMissions(body);
  const search = body.querySelector('input[type="search"]');
  search.value = "basic classes";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  const found = [...body.querySelectorAll("[data-catalog-mission]")];
  expect(found.map((node) => Number(node.dataset.catalogMission))).toEqual(
    levels.filter((level) => level.unitId === 17).map((level) => level.id),
  );
  search.value = "nothing can match this";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  expect(body.querySelector("[data-catalog-mission]")).toBeNull();
  expect(body.textContent).toContain("No missions found");
  named(body, "Clear search").click();
  expect(body.querySelectorAll("[data-catalog-mission]")).toHaveLength(160);
  expect(document.activeElement).toBe(search);
});

test("completion gaps choose the first accessible unfinished mission, while completed work stays replayable", () => {
  const { body, onLesson } = setup({
    currentLevelId: 17,
    completed: { 17: { passedAt: "2026-09-24T12:00:00.000Z" } },
  });
  expect(
    body.querySelector('[data-trail-mission="1"]').getAttribute("aria-current"),
  ).toBe("step");
  expect(body.querySelector("[data-mission-preview]").textContent).toContain(
    levels[0].title,
  );
  allMissions(body);
  const complete = body.querySelector('[data-catalog-mission="17"]');
  expect(complete.getAttribute("aria-label")).toContain("Completed");
  expect(complete.classList.contains("complete")).toBe(true);
  complete.click();
  named(
    body.querySelector("[data-mission-preview]"),
    "Revisit mission",
  ).click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(17);
});

test("the selected current mission chooses its chapter and its actual unit", () => {
  const completed = Object.fromEntries(
    levels
      .slice(0, 120)
      .map((level) => [level.id, { passedAt: "2026-09-24T12:00:00.000Z" }]),
  );
  const { body } = setup({ currentLevelId: 121, completed });
  expect(named(body, "Units 16–19").getAttribute("aria-pressed")).toBe("true");
  expect(
    body
      .querySelector('[data-trail-mission="121"]')
      .getAttribute("aria-current"),
  ).toBe("step");
  expect(body.querySelector("[data-mission-preview]").textContent).toContain(
    "Useful Modules",
  );
});

test("shared widgets are rendered through their stable injected contract", () => {
  const widgets = Object.fromEntries(
    ["progress", "streak", "activity", "milestone"].map((name) => [
      name,
      vi.fn((d) => {
        const node = d.createElement("section");
        node.textContent = `Real ${name}`;
        return node;
      }),
    ]),
  );
  const { body } = setup({}, widgets);
  for (const [name, widget] of Object.entries(widgets)) {
    if (name === "streak") {
      expect(widget).not.toHaveBeenCalled();
      continue;
    }
    expect(widget).toHaveBeenCalledOnce();
    expect(body.textContent).toContain(`Real ${name}`);
  }
});

test("mission search renders untrusted input as text and never changes exercise access", () => {
  const { body, onLesson } = setup();
  allMissions(body);
  const search = body.querySelector('input[type="search"]');
  search.value = '<img src=x onerror="alert(1)">';
  search.dispatchEvent(new Event("input", { bubbles: true }));
  expect(body.querySelector("img")).toBeNull();
  expect(onLesson).not.toHaveBeenCalled();
});

test("illustrated mission hit targets stay separated at the smallest illustrated width", () => {
  const { body } = setup();
  for (const control of body.querySelectorAll(".journey-chapter")) {
    control.click();
    const centers = [...body.querySelectorAll("[data-trail-mission]")].map(
      (node) => [
        parseFloat(node.style.getPropertyValue("--mission-x")) * 7.6,
        parseFloat(node.style.getPropertyValue("--mission-y")) * 4.6,
      ],
    );
    for (let a = 0; a < centers.length; a += 1) {
      for (let b = a + 1; b < centers.length; b += 1) {
        const distance = Math.hypot(
          centers[a][0] - centers[b][0],
          centers[a][1] - centers[b][1],
        );
        expect(
          distance,
          `Chapter ${control.textContent}: markers ${a + 1} and ${b + 1}`,
        ).toBeGreaterThanOrEqual(44);
      }
    }
  }
});

test("unit label bands do not cover mission controls in any illustrated chapter", () => {
  const { body } = setup();
  for (const control of body.querySelectorAll(".journey-chapter")) {
    control.click();
    for (const label of body.querySelectorAll(".journey-unit-label")) {
      const left = parseFloat(label.style.getPropertyValue("--label-x")) * 7.6;
      const top =
        parseFloat(label.style.getPropertyValue("--label-y")) * 4.6 - 11;
      const width = 760 * 0.6;
      for (const node of body.querySelectorAll("[data-trail-mission]")) {
        const x = parseFloat(node.style.getPropertyValue("--mission-x")) * 7.6;
        const y = parseFloat(node.style.getPropertyValue("--mission-y")) * 4.6;
        const dx = Math.max(left - x, x - left - width, 0);
        const dy = Math.max(top - y, y - top - 22, 0);
        expect(
          Math.hypot(dx, dy),
          `${label.textContent} versus mission ${node.dataset.trailMission}`,
        ).toBeGreaterThanOrEqual(22);
      }
    }
  }
});

test("an incoming header search opens matching missions and then allows local edits", () => {
  const body = document.createElement("div");
  document.body.append(body);
  renderTrailPage(document, body, createInitialState(), {
    onLesson: vi.fn(),
    initialSearch: "basic classes",
  });
  expect(named(body, "All 160 missions").getAttribute("aria-pressed")).toBe(
    "true",
  );
  const search = body.querySelector('input[type="search"]');
  expect(search.value).toBe("basic classes");
  expect(body.querySelectorAll("[data-catalog-mission]")).toHaveLength(12);
  search.value = "numeric calculations";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  expect(body.querySelectorAll("[data-catalog-mission]")).toHaveLength(8);
});

test("catalog preview and start action precede the catalog in visual and keyboard order", () => {
  const { body } = setup();
  allMissions(body);
  const preview = body.querySelector("[data-mission-preview]");
  const catalog = body.querySelector(".journey-catalog");
  expect(
    preview.compareDocumentPosition(catalog) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).not.toBe(0);
  named(body, "Illustrated journey").click();
  const map = body.querySelector(".journey-map-view");
  expect(
    map.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).not.toBe(0);
});
