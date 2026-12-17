/* @vitest-environment jsdom */
import { afterEach, expect, test } from "vitest";
import { createAppShell } from "../../src/ui/app-shell.js";
import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createActivity, recordActivity } from "../../src/state/activity.js";

let controller;
afterEach(() => {
  controller?.destroy();
  controller = null;
});

test("same-day clock rollback and recovery refresh dashboard facts without replacing the editor", () => {
  document.body.innerHTML = '<div id="app"></div>';
  const localHour = (hour) => new Date(2026, 8, 25, hour).toISOString();
  let clock = localHour(12);
  const activity = recordActivity(createActivity(), {
    occurredAt: clock,
    offsetMinutes: -new Date(clock).getTimezoneOffset(),
    lessonKey: "variables-input/profit",
    stage: "practice",
    kind: "practice",
    runId: 1,
  });
  const elements = createAppShell(document.querySelector("#app"));
  controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      activity,
      onboardingComplete: true,
      currentPage: "home",
      currentStage: "practice",
      practiceDrafts: { 1: { code: "", updatedAt: clock, baseSnapshot: null } },
    },
    storage: { getItem: () => null, setItem: () => {} },
    now: () => clock,
  });
  controller.start();
  const editor = elements.editorMount.querySelector(".cm-editor");
  const streak = () =>
    elements.pageHost.querySelector(".streak-hero strong").textContent;
  expect(streak()).toBe("1");
  expect(elements.pageHost.querySelectorAll(".activity-item")).toHaveLength(1);

  clock = localHour(11);
  document.dispatchEvent(new Event("visibilitychange"));
  expect(streak()).toBe("0");
  expect(elements.pageHost.textContent).toContain("Some saved dates are ahead");
  expect(elements.pageHost.querySelectorAll(".activity-item")).toHaveLength(0);

  clock = localHour(13);
  window.dispatchEvent(new Event("focus"));
  expect(streak()).toBe("1");
  expect(elements.pageHost.textContent).not.toContain(
    "Some saved dates are ahead",
  );
  expect(elements.pageHost.querySelectorAll(".activity-item")).toHaveLength(1);
  expect(elements.editorMount.querySelector(".cm-editor")).toBe(editor);
  expect(controller.getState().practiceDrafts[1].code).toBe("");
});
