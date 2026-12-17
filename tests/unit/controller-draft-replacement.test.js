/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import { EditorView } from "@codemirror/view";
import { createController } from "../../src/app/controller.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { createInitialState } from "../../src/state/reducer.js";
import { getLevel, levels } from "../../src/curriculum/index.js";
import { PROGRESS_STORAGE_KEY } from "../../src/persistence/progress-store.js";

const TIME = "2026-09-24T12:00:00.000Z";

function harness(overrides = {}, failedStorage = false) {
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const saved = new Map();
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentStage: "task",
      ...overrides,
    },
    storage: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => {
        if (failedStorage) throw new Error("Storage unavailable");
        saved.set(key, value);
      },
    },
    now: () => TIME,
  });
  controller.start();
  controller.handleRuntimeState({ status: "ready" });
  const view = EditorView.findFromDOM(
    elements.editorMount.querySelector(".cm-editor"),
  );
  return { elements, controller, view, saved };
}

function edit(view, code) {
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert: code },
  });
}

test.each(["practice", "task"])(
  "confirmed %s reset survives a pending editor save, including reload data",
  (stage) => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const { elements, controller, view, saved } = harness({
      currentStage: stage,
    });
    try {
      const level = getLevel(1);
      const starter =
        stage === "practice"
          ? level.practice.starter
          : level.challenge.starter.code;
      const field = stage === "practice" ? "practiceDrafts" : "drafts";
      edit(view, "# pending before reset");
      elements.resetButton.click();
      elements.dialogHost.querySelector(".danger-button").click();
      expect(view.state.doc.toString()).toBe(starter);
      vi.advanceTimersByTime(500);
      expect(controller.getState()[field][1].code).toBe(starter);
      expect(
        JSON.parse(saved.get(PROGRESS_STORAGE_KEY))[field][level.key].code,
      ).toBe(starter);
    } finally {
      controller.destroy();
      vi.useRealTimers();
    }
  },
);

test("canceling reset retains the pending draft and saves it normally", () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const { elements, controller, view, saved } = harness();
  try {
    edit(view, "# keep this draft");
    elements.resetButton.click();
    elements.dialogHost.querySelector(".secondary-button").click();
    vi.advanceTimersByTime(500);
    expect(view.state.doc.toString()).toBe("# keep this draft");
    expect(controller.getState().drafts[1].code).toBe("# keep this draft");
    expect(
      JSON.parse(saved.get(PROGRESS_STORAGE_KEY)).drafts[getLevel(1).key].code,
    ).toBe("# keep this draft");
  } finally {
    controller.destroy();
    vi.useRealTimers();
  }
});

test("using the latest project snapshot survives a pending editor save", () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const level = levels.find(
    (entry) => entry.challenge.starter.kind === "carry-forward",
  );
  const upstreamId = level.challenge.starter.fromLevelId;
  const upstreamCode = "# latest passing project\n";
  const completed = Object.fromEntries(
    levels
      .filter((entry) => entry.id < level.id)
      .map((entry) => [
        entry.id,
        {
          passedAt: TIME,
          passingCode: entry.id === upstreamId ? upstreamCode : "# passed",
          xpAwarded: entry.reward.xp,
          ...(entry.id === upstreamId ? { projectRevision: 2 } : {}),
        },
      ]),
  );
  const { elements, controller, view, saved } = harness({
    currentLevelId: level.id,
    highestUnlockedLevelId: level.id,
    completed,
    projectSnapshots: {
      [upstreamId]: { code: upstreamCode, revision: 2, savedAt: TIME },
    },
    drafts: {
      [level.id]: {
        code: "# older project draft",
        updatedAt: TIME,
        baseSnapshot: { levelId: upstreamId, revision: 1 },
      },
    },
  });
  try {
    edit(view, "# pending before replacement");
    elements.controlsHost
      .querySelector('[data-action="use-latest-stage"]')
      .click();
    elements.dialogHost.querySelector(".danger-button").click();
    const expected = `${upstreamCode}${level.challenge.starter.append}`;
    expect(view.state.doc.toString()).toBe(expected);
    vi.advanceTimersByTime(500);
    expect(controller.getState().drafts[level.id].code).toBe(expected);
    expect(controller.getState().drafts[level.id].baseSnapshot.revision).toBe(
      2,
    );
    expect(
      JSON.parse(saved.get(PROGRESS_STORAGE_KEY)).drafts[level.key].code,
    ).toBe(expected);
  } finally {
    controller.destroy();
    vi.useRealTimers();
  }
});

test("export includes the latest in-memory edit when storage writes fail", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const { elements, controller, view } = harness({}, true);
  let blob;
  const oldCreate = URL.createObjectURL;
  const oldRevoke = URL.revokeObjectURL;
  URL.createObjectURL = (value) => {
    blob = value;
    return "blob:export-review";
  };
  URL.revokeObjectURL = () => {};
  const anchor = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {});
  try {
    edit(view, "# latest unsaved work");
    elements.settingsButton.click();
    [...elements.pageHost.querySelectorAll("button")]
      .find((button) => button.textContent.includes("Export"))
      .click();
    const text = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsText(blob);
    });
    const exported = JSON.parse(text);
    expect(exported.drafts[getLevel(1).key].code).toBe("# latest unsaved work");
    expect(exported.runtime).toBeUndefined();
  } finally {
    anchor.mockRestore();
    controller.destroy();
    URL.createObjectURL = oldCreate;
    URL.revokeObjectURL = oldRevoke;
    vi.useRealTimers();
  }
});
