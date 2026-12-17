/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import { EditorView } from "@codemirror/view";
import { createController } from "../../src/app/controller.js";
import { createInitialState } from "../../src/state/reducer.js";
import { createAppShell } from "../../src/ui/app-shell.js";
import { getLevel } from "../../src/curriculum/index.js";

function readBlob(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(JSON.parse(reader.result));
    reader.onerror = reject;
    reader.readAsText(blob);
  });
}

test("Settings export clicks a JSON download with current work after rerenders and storage failure", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  document.body.innerHTML = '<div id="app"></div>';
  const elements = createAppShell(document.querySelector("#app"));
  const storage = {
    getItem: vi.fn(() => {
      throw new Error("Storage read unavailable");
    }),
    setItem: vi.fn(() => {
      throw new Error("Storage full");
    }),
  };
  const controller = createController({
    elements,
    initialState: {
      ...createInitialState(),
      onboardingComplete: true,
      currentStage: "task",
    },
    storage,
  });
  const oldCreate = URL.createObjectURL;
  const oldRevoke = URL.revokeObjectURL;
  const blobs = [];
  URL.createObjectURL = vi.fn((blob) => {
    blobs.push(blob);
    return `blob:export-${blobs.length}`;
  });
  URL.revokeObjectURL = vi.fn();
  const clicks = [];
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function () {
      clicks.push({ href: this.href, download: this.download });
    });
  try {
    controller.start();
    const view = EditorView.findFromDOM(
      elements.editorMount.querySelector(".cm-editor"),
    );
    view.dispatch({
      changes: {
        from: 0,
        to: view.state.doc.length,
        insert: "# newest unsaved draft",
      },
    });
    elements.settingsButton.click();
    const firstButton = [...elements.pageHost.querySelectorAll("button")].find(
      (button) => button.textContent === "Export saved work",
    );
    expect(firstButton.onclick).toBeTypeOf("function");
    const readsBeforeExport = storage.getItem.mock.calls.length;
    firstButton.click();
    expect(storage.getItem).toHaveBeenCalledTimes(readsBeforeExport);
    const ready = elements.pageHost.querySelector("#export-status");
    expect(ready.textContent).toContain("Backup ready");
    const fallback = ready.querySelector("a[download]");
    expect(fallback.href).toBe("blob:export-1");
    expect(fallback.download).toBe("trailcraft-saved-work.json");
    vi.advanceTimersByTime(2000);
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
    const font = elements.pageHost.querySelector(
      'input[name="fontScale"][value="large"]',
    );
    font.checked = true;
    font.dispatchEvent(new Event("change", { bubbles: true }));
    const replacement = [...elements.pageHost.querySelectorAll("button")].find(
      (button) => button.textContent === "Export saved work",
    );
    expect(replacement).not.toBe(firstButton);
    expect(elements.pageHost.querySelector("#export-status a")).toBe(fallback);
    replacement.click();
    expect(clicks).toEqual([
      { href: "blob:export-1", download: "trailcraft-saved-work.json" },
      { href: "blob:export-2", download: "trailcraft-saved-work.json" },
    ]);
    expect(blobs.map((blob) => blob.type)).toEqual([
      "application/json",
      "application/json",
    ]);
    const exported = await readBlob(blobs[1]);
    expect(exported.drafts[getLevel(1).key].code).toBe(
      "# newest unsaved draft",
    );
    expect(exported.settings.fontScale).toBe("large");
    expect(exported).not.toHaveProperty("runtime");
    expect(elements.storageStatus.textContent).toContain("cannot be saved");
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:export-1");
    expect(URL.revokeObjectURL).not.toHaveBeenCalledWith("blob:export-2");
    URL.createObjectURL.mockImplementationOnce(() => {
      throw new Error("Download API unavailable");
    });
    replacement.click();
    expect(
      elements.pageHost.querySelector("#export-status").textContent,
    ).toContain("Could not prepare a backup");
    expect(clicks).toHaveLength(2);
    expect(controller.getState().drafts[1].code).toBe("# newest unsaved draft");
    click.mockImplementationOnce(() => {
      throw new Error("Automatic downloads blocked");
    });
    replacement.click();
    expect(
      elements.pageHost.querySelector("#export-status").textContent,
    ).toContain("Automatic download did not start");
    expect(elements.pageHost.querySelector("#export-status a").href).toBe(
      "blob:export-3",
    );
    expect(URL.revokeObjectURL).not.toHaveBeenCalledWith("blob:export-3");
    controller.destroy();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:export-3");
  } finally {
    controller.destroy();
    click.mockRestore();
    URL.createObjectURL = oldCreate;
    URL.revokeObjectURL = oldRevoke;
    vi.useRealTimers();
  }
});
