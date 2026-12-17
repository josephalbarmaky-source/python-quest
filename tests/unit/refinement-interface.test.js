/* @vitest-environment jsdom */
import { afterEach, expect, test, vi } from "vitest";
import { createAppShell } from "../../src/ui/app-shell.js";
import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { renderPage } from "../../src/ui/page-views.js";
import { getLevel } from "../../src/curriculum/index.js";
import { bootstrap } from "../../src/app/bootstrap.js";

let active;
afterEach(() => {
  active?.destroy();
  active = null;
});
function mount(state = {}) {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  active = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentPage: "learn",
      ...state,
    },
    storage: { getItem: () => null, setItem: vi.fn() },
    now: () => "2026-09-25T10:00:00.000Z",
  });
  active.start();
  return elements;
}

test("Home offers an honest fresh learning dashboard and real navigation", () => {
  const host = document.createElement("div");
  const onLesson = vi.fn(),
    onPage = vi.fn();
  renderPage(host, "home", createInitialState(), {
    onLesson,
    onPage,
    now: "2026-09-25T10:00:00.000Z",
  });
  expect(host.textContent).toContain("Welcome to Trailcraft");
  expect(host.textContent).toContain("Your learning streak");
  expect(host.textContent).toContain("Recent activity");
  expect(host.textContent).toContain("Your activity starts here");
  host.querySelector('[data-action="continue-learning"]').click();
  expect(onLesson).toHaveBeenCalledWith(1);
  host.querySelector('[data-destination="trail"]').click();
  expect(onPage).toHaveBeenCalledWith("trail");
});

test("Learn presents a runnable worked example instead of a prefilled exercise editor", () => {
  const e = mount();
  expect(e.editorMount.hidden).toBe(true);
  expect(e.exampleCode.hidden).toBe(false);
  expect(e.exampleCode.textContent).toBe(getLevel(1).lesson.example.code);
  expect(e.runButton.textContent).toBe("Run example");
  expect(e.editorTitle.textContent).toContain("Worked example");
  e.stageNav.querySelector('[data-stage="practice"]').click();
  expect(e.editorMount.hidden).toBe(false);
  expect(e.exampleCode.hidden).toBe(true);
  expect(e.editorContext.textContent).toContain("Write your code");
  expect(e.runButton.textContent).toBe("Run code");
});

test("Home navigation preserves the same editor and saved empty exercise", () => {
  const e = mount({
    currentStage: "practice",
    practiceDrafts: { 1: { code: "", updatedAt: "2026-09-25T09:00:00.000Z" } },
  });
  const editor = e.editorMount.querySelector(".cm-editor");
  e.homeButton.click();
  expect(active.getState().currentPage).toBe("home");
  expect(e.pageHost.textContent).toContain("Welcome back");
  e.learnButton.click();
  expect(e.editorMount.querySelector(".cm-editor")).toBe(editor);
  expect(active.getState().practiceDrafts[1].code).toBe("");
});

test("an ordinary visit opens Home while explicit lesson links still open the lesson", () => {
  document.body.innerHTML = '<div id="app"></div>';
  window.history.replaceState(null, "", "/");
  active = bootstrap({
    root: document.querySelector("#app"),
    storage: { getItem: () => null, setItem: vi.fn() },
    window,
  });
  expect(active.getState().currentPage).toBe("home");
  expect(document.querySelector(".page-home")).not.toBeNull();
  expect(document.querySelector(".onboarding-card").hidden).toBe(true);
  document.querySelector('[data-action="continue-learning"]').click();
  expect(active.getState().currentPage).toBe("learn");
  expect(active.getState().onboardingComplete).toBe(true);
  expect(document.querySelector(".onboarding-card").hidden).toBe(true);
  expect(document.querySelector("#editor-region").textContent).toContain(
    "Worked example",
  );
});

test("drawer keyboard cycle excludes the new header brand and search", () => {
  const e = mount();
  e.menuButton.click();
  e.menuButton.focus();
  const tab = new KeyboardEvent("keydown", {
    key: "Tab",
    bubbles: true,
    cancelable: true,
  });
  e.menuButton.dispatchEvent(tab);
  expect(tab.defaultPrevented).toBe(true);
  expect(document.activeElement).toBe(e.homeButton);
  const back = new KeyboardEvent("keydown", {
    key: "Tab",
    shiftKey: true,
    bubbles: true,
    cancelable: true,
  });
  e.homeButton.dispatchEvent(back);
  expect(back.defaultPrevented).toBe(true);
  expect(document.activeElement).toBe(e.menuButton);
});

test("header search does not reappear after clearing it and leaving Trail", () => {
  const e = mount();
  e.searchInput.value = "restaurant";
  e.headerSearch.dispatchEvent(
    new Event("submit", { bubbles: true, cancelable: true }),
  );
  expect(e.pageHost.textContent).toContain(
    "1 of 160 missions match your search",
  );
  [...e.pageHost.querySelectorAll("button")]
    .find((b) => b.textContent === "Clear search")
    .click();
  expect(e.pageHost.textContent).toContain("160 of 160 missions");
  e.homeButton.click();
  e.trailButton.click();
  expect(e.searchInput.value).toBe("");
  expect(e.pageHost.querySelector('input[type="search"]').value).toBe("");
});
