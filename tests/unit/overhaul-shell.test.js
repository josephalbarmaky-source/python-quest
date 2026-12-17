/* @vitest-environment jsdom */
import { describe, test, expect } from "vitest";
import { createAppShell } from "../../src/ui/app-shell.js";

describe("Trailcraft page shell", () => {
  test("provides dedicated navigation and one permanent editor mount", () => {
    document.body.innerHTML = '<div id="app"></div>';
    const shell = createAppShell(document.querySelector("#app"));
    expect(
      [...shell.platformNav.querySelectorAll("[data-page]")].map(
        (n) => n.dataset.page,
      ),
    ).toEqual([
      "home",
      "learn",
      "trail",
      "shelf",
      "notes",
      "mastery",
      "portfolio",
      "settings",
    ]);
    expect(shell.stageNav.querySelectorAll("button")).toHaveLength(3);
    expect(shell.pageHost).toBeInstanceOf(HTMLElement);
    expect(shell.root.querySelectorAll(".editor-mount")).toHaveLength(1);
    expect(shell.menuButton.getAttribute("aria-controls")).toBe(
      shell.sidebar.id,
    );
  });
});
