import { expect } from "@playwright/test";

import { PROGRESS_STORAGE_KEY } from "../../../src/persistence/progress-store.js";

export class AppDriver {
  constructor(page) {
    this.page = page;
    this.storageKey = PROGRESS_STORAGE_KEY;
    this.feedbackHost = page.locator(".feedback-host");
    this.consoleStdout = page.locator("#console-region .stdout");
    this.consoleError = page.locator("#console-region .console-error");
    this.editor = page.locator(".cm-content");
    this.runtimeStatus = page.locator(".runtime-status");
    this.startButton = page.getByRole("button", { name: /Start learning/ });
    this.runButton = page.getByRole("button", {
      name: /^Run( example| code)?$/,
    });
  }

  async open({ seedState = null, clearStorage = true } = {}) {
    if (clearStorage) {
      await this.page.addInitScript(
        ({ key }) => {
          window.localStorage.removeItem(key);
        },
        { key: this.storageKey },
      );
    }

    if (seedState !== null) {
      await this.page.addInitScript(
        ({ key, value }) => {
          window.localStorage.setItem(key, JSON.stringify(value));
        },
        { key: this.storageKey, value: seedState },
      );
    }

    await this.page.goto("/");
    if (seedState !== null) {
      await expect(this.page.locator(".app-body")).toBeVisible();
      return;
    }
    await expect(this.startButton).toBeVisible();
  }

  async runCode({ inputAnswers = null } = {}) {
    await this.runButton.click();
    const inputDialog = this.page.getByRole("dialog", {
      name: "Your program is waiting for input",
    });
    const feedbackCard = this.feedbackHost
      .locator(".feedback-card, .celebration-card")
      .first();
    const outcome = await Promise.race([
      inputDialog
        .waitFor({ state: "visible", timeout: 5000 })
        .then(() => "input"),
      feedbackCard
        .waitFor({ state: "visible", timeout: 5000 })
        .then(() => "feedback"),
    ]).catch(() => null);
    if (outcome === "input") {
      const answers =
        inputAnswers ??
        (await this.page.evaluate(
          async ({ key }) => {
            const { levels, getValidation } =
              await import("/src/curriculum/index.js");
            const raw = JSON.parse(window.localStorage.getItem(key) ?? "null");
            const level =
              levels.find((entry) => entry.key === raw?.currentLessonKey) ??
              levels[0];
            const validation = getValidation(level.challenge.validationId);
            const visible =
              validation.cases.find(
                (testCase) => testCase.visibility === "visible",
              ) ?? validation.cases[0];
            return visible.inputs ?? [];
          },
          { key: this.storageKey },
        ));
      const fields = await inputDialog.getByRole("textbox").all();
      expect(fields).toHaveLength(answers.length);
      for (const [index, field] of fields.entries()) {
        await field.fill(answers[index]);
      }
      await inputDialog
        .getByRole("button", { name: "Run with these answers" })
        .click();
    }
    const feedback = await this.page.waitForFunction(() => {
      if (document.querySelector(".feedback-host .celebration-card")) {
        return { status: "passed" };
      }
      const card = document.querySelector(".feedback-host .feedback-card");
      if (!card) {
        return null;
      }
      if (card.classList.contains("success-feedback")) {
        return { status: "passed" };
      }
      if (card.classList.contains("failure-feedback")) {
        return { status: "failed" };
      }
      return null;
    });
    const error = (await this.consoleError.count())
      ? ((await this.consoleError.textContent()) ?? "")
      : "";
    const failureCard = this.page.locator(".feedback-host .failure-feedback");
    return {
      ...(await feedback.jsonValue()),
      stdout: await this.lastConsoleText(),
      feedback: await this.lastFeedbackText(),
      error,
      failureCode: (await failureCard.count())
        ? await failureCard.getAttribute("data-failure-code")
        : null,
    };
  }

  async readProgress() {
    return this.page.evaluate((key) => {
      const value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    }, this.storageKey);
  }

  async seedProgress(state) {
    await this.page.evaluate(
      ({ key, value }) => {
        window.localStorage.setItem(key, JSON.stringify(value));
      },
      { key: this.storageKey, value: state },
    );
  }

  async reloadAfterSeed(state = null) {
    if (state !== null) {
      await this.seedProgress(state);
    }
    await this.page.reload();
    await expect(this.page.locator(".app-body")).toBeVisible();
  }

  async goToLevel(levelId) {
    await this.page.evaluate(
      async ({ id }) => {
        const { levels } = await import("/src/curriculum/index.js");
        const level = levels.find((entry) => entry.id === id);
        const path = level.key.split("/").map(encodeURIComponent).join("/");
        window.location.hash = `#/learn/${path}/task`;
      },
      { id: levelId },
    );
    await expect(this.page.locator(".cm-editor")).toBeVisible();
  }

  async goToStage(stage) {
    await this.page.locator(`button[data-stage='${stage}']`).click();
    await expect(
      this.page.locator(`button[data-stage='${stage}']`),
    ).toHaveClass(/active/);
  }

  async setEditorCode(code) {
    await expect(this.editor).toBeVisible();
    await this.editor.click();
    await this.editor.press("ControlOrMeta+A");
    await this.page.keyboard.insertText(code);
  }

  async lastConsoleText() {
    const stdout = await this.consoleStdout.textContent();
    return stdout === "(no output)" ? "" : (stdout ?? "");
  }

  async lastFeedbackText() {
    return this.feedbackHost.innerText();
  }

  async completeOnboarding() {
    await this.startButton.click();
    await expect(this.page.getByLabel("Welcome to Trailcraft")).toBeHidden();
    await expect(this.page.locator(".app-body")).toBeVisible();
    const resume = this.page.getByRole("button", {
      name: /Continue learning/,
    });
    if (await resume.isVisible().catch(() => false)) await resume.click();
  }
}
