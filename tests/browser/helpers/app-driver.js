import { expect } from "@playwright/test";

export class AppDriver {
  constructor(page) {
    this.page = page;
    this.runtimeStatus = page.locator(".runtime-status");
    this.startButton = page.getByRole("button", { name: "Start level 1" });
    this.runButton = page.getByRole("button", { name: "Run" });
  }

  async open() {
    await this.page.goto("/");
    await expect(this.startButton).toBeVisible();
  }

  async completeOnboarding() {
    await this.startButton.click();
    await expect(this.page.locator("#onboarding")).toBeHidden();
    await expect(this.page.locator(".app-layout")).toBeVisible();
  }
}
