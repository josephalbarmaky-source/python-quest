import { expect } from "@playwright/test";

import { PROGRESS_STORAGE_KEY } from "../../../src/persistence/progress-store.js";

export class AppDriver {
  constructor(page) {
    this.page = page;
    this.storageKey = PROGRESS_STORAGE_KEY;
    this.feedbackHost = page.locator(".feedback-host");
    this.output = page.locator(".output-column pre[aria-label='Your output']");
    this.pythonError = page.locator(".output-column .result-error");
    this.programInput = page.locator("#program-input");
    this.editor = page.locator(".cm-content");
    this.missionTitle = page.locator(".mission-header h1");
    this.runtimeStatus = page.locator(".runtime-status");
    this.startButton = page.locator("[data-action='continue-learning']");
    this.runButton = page.locator(".run-button");
    this.resetButton = page.getByRole("button", { name: "Reset", exact: true });
    // Found by attribute, so their state can be read on a phone's other tabs.
    this.nextButton = page.locator(
      ".mission-navigation [aria-label='Next mission']",
    );
    this.previousButton = page.locator(
      ".mission-navigation [aria-label='Previous mission']",
    );
  }

  async open({ seedState = null, clearStorage = true, path = "/" } = {}) {
    // Seeds once per tab, so a reload keeps what the learner did.
    await this.page.addInitScript(
      ({ key, value, clear }) => {
        if (window.sessionStorage.getItem("test-seeded")) return;
        window.sessionStorage.setItem("test-seeded", "yes");
        if (clear) window.localStorage.removeItem(key);
        if (value) window.localStorage.setItem(key, JSON.stringify(value));
      },
      { key: this.storageKey, value: seedState, clear: clearStorage },
    );
    await this.page.goto(path);
    await expect(this.page.locator(".app-body")).toBeVisible();
  }

  async waitForPython() {
    await expect(this.runtimeStatus).toHaveText("Python ready", {
      timeout: 60_000,
    });
  }

  async startCourse() {
    await this.startButton.click();
    await expect(this.missionTitle).toBeVisible();
  }

  // On a phone the result and the chat open over the mission and its code.
  async isPhone() {
    return this.page.evaluate(
      () => window.matchMedia("(max-width: 899px)").matches,
    );
  }

  async showPane(pane) {
    if (!(await this.isPhone())) return;
    const workbench = this.page.locator(".workbench");
    const shown = pane === "code" ? "mission" : pane;
    if (pane !== "code") {
      const done = this.page.locator(".done-button");
      if (await done.isVisible()) await done.click();
    }
    if ((await workbench.getAttribute("data-pane")) === shown) return;
    for (const close of [".chat-close", ".close-results"]) {
      const node = this.page.locator(close);
      if (await node.isVisible()) await node.click();
    }
    if (shown === "mission") return;
    await this.page
      .locator(".tool-button")
      .filter({ hasText: shown === "chat" ? "Ask" : /Result|Input/ })
      .click();
  }

  async openPage(name) {
    const home = this.page.locator(".home-link");
    if (await home.isVisible()) {
      await this.showPane("mission");
      await home.click();
    }
    const menu = this.page.getByRole("button", { name: "More", exact: true });
    if (await menu.isVisible()) await menu.click();
    await this.page
      .getByRole("navigation", { name: "Trailcraft sections" })
      .getByRole("button", { name, exact: true })
      .click();
  }

  async runCode({ inputAnswers = null } = {}) {
    if (inputAnswers !== null) {
      await this.showPane("output");
      await this.programInput.fill(inputAnswers.join("\n"));
    }
    await this.showPane("code");
    await this.runButton.click();
    await expect(this.feedbackHost).toHaveAttribute(
      "data-status",
      /^(passed|failed)$/,
      { timeout: 20_000 },
    );
    await this.showPane("output");
    const text = async (locator) =>
      (await locator.count())
        ? ((await locator.first().textContent()) ?? "")
        : "";
    return {
      status: await this.feedbackHost.getAttribute("data-status"),
      stdout: await text(this.output),
      feedback: await this.feedbackHost.innerText(),
      error: await text(this.pythonError),
      failureCode: await this.feedbackHost.getAttribute("data-failure-code"),
    };
  }

  async readProgress() {
    return this.page.evaluate((key) => {
      const value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    }, this.storageKey);
  }

  // The same progress, with missions numbered instead of keyed.
  async readNumberedProgress() {
    return this.page.evaluate(async () => {
      const { loadProgress } =
        await import("/src/persistence/progress-store.js");
      const { levels } = await import("/src/curriculum/index.js");
      return loadProgress(window.localStorage, levels);
    });
  }

  async goToLevel(levelId, stage = "task") {
    const title = await this.page.evaluate(
      async ({ id, stage }) => {
        const { getLevel } = await import("/src/curriculum/index.js");
        const level = getLevel(id);
        window.location.hash = `#/learn/${level.key}/${stage}`;
        return level.title;
      },
      { id: levelId, stage },
    );
    await expect(this.missionTitle).toHaveText(title);
    await expect(this.page.locator(".workbench")).toHaveAttribute(
      "data-stage",
      stage,
    );
  }

  async goToStage(stage) {
    await this.showPane("code");
    await this.page.locator(`button[data-stage='${stage}']`).click();
    await expect(this.page.locator(".workbench")).toHaveAttribute(
      "data-stage",
      stage,
    );
  }

  async showHint() {
    await this.showPane("mission");
    await (
      (await this.isPhone())
        ? this.page.locator(".tool-button", { hasText: "Hint" })
        : this.page.locator("[data-action='show-hint']")
    ).click();
  }

  async goToNextMission() {
    await this.showPane("mission");
    await this.nextButton.click();
  }

  async setEditorCode(code) {
    await this.showPane("code");
    await expect(this.editor).toBeVisible();
    await this.editor.click();
    await this.editor.press("ControlOrMeta+A");
    await this.page.keyboard.press("Delete");
    if (code) await this.page.keyboard.insertText(code);
  }
}
