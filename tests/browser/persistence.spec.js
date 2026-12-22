import { expect, test } from "@playwright/test";

import { fixtures } from "../fixtures/v3/index.js";

import { getLevel } from "../../src/curriculum/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const FIXED_TIME = "2026-07-28T10:00:00.000Z";
const referenceLevelOne = fixtures.find(
  ({ levelId }) => levelId === 1,
).reference;

test("Python loads only when the course starts, and a reload keeps all work", async ({
  page,
}) => {
  const runtimeRequests = [];
  page.on("request", (request) => {
    if (request.url().includes("/assets/pyodide/"))
      runtimeRequests.push(request.url());
  });
  const app = new AppDriver(page);
  await app.open();
  await expect(app.runtimeStatus).toHaveText(
    "Python starts with your first mission",
  );
  await page.waitForTimeout(100);
  expect(runtimeRequests).toEqual([]);

  await app.startCourse();
  await app.waitForPython();
  expect(runtimeRequests.length).toBeGreaterThan(0);
  await app.goToStage("task");
  await app.showHint();
  await app.setEditorCode(referenceLevelOne);
  expect((await app.runCode()).status).toBe("passed");
  await app.goToNextMission();
  await expect(app.missionTitle).toHaveText(getLevel(2).title);
  await app.goToStage("task");
  await app.setEditorCode('print("saved mission two code")\n');
  await page.waitForTimeout(450);

  await app.goToLevel(1);
  await page.goBack();
  await expect(app.missionTitle).toHaveText(getLevel(2).title);
  await expect(app.editor).toContainText("saved mission two code");

  await page.reload();
  await app.waitForPython();
  await expect(app.missionTitle).toHaveText(getLevel(2).title);
  await expect(app.editor).toContainText("saved mission two code");
  await expect(page.locator(".xp-status")).toHaveText("10 tokens");
  const saved = await app.readNumberedProgress();
  expect(saved.completed[1].passingCode).toBe(referenceLevelOne);
  expect(saved.attempts[1]).toBe(1);
  expect(saved.revealedHints).toEqual({ 1: 1 });
});

test("the course still works, with a clear warning, when nothing can be saved", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("quota unavailable", "QuotaExceededError");
    };
  });
  await page.goto("/");
  const app = new AppDriver(page);
  await app.startCourse();
  const warning = page.getByRole("alert").filter({
    hasText: "Progress cannot be saved in this browser session",
  });
  await expect(warning).toBeVisible();
  await expect(page.locator(".local-status")).toHaveText("Saving unavailable");
  await app.goToStage("task");
  await app.showHint();
  await expect(page.locator(".hint-card")).toBeVisible();
  await app.waitForPython();
  await app.setEditorCode(referenceLevelOne);
  expect((await app.runCode()).status).toBe("passed");
  await expect(warning).toBeVisible();
});

test("settings repair bad values, apply at once and survive a reload", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await app.open({
    seedState: {
      ...buildProgressThrough(1),
      settings: { motion: "warp", fontScale: "giant", theme: "sepia" },
    },
  });
  await app.openPage("Settings");
  const option = (label) => page.getByLabel(label, { exact: true });
  for (const label of ["Dark Modern", "Standard", "Same as my computer"])
    await expect(option(label)).toBeChecked();
  const textSize = () =>
    page
      .locator(".settings-option")
      .first()
      .evaluate((node) => Number.parseFloat(getComputedStyle(node).fontSize));
  const standard = await textSize();

  await option("Full motion").check();
  await option("Large (115%)").check();
  await option("Light Modern").check();
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(root).toHaveAttribute("data-motion", "full");
  expect((await textSize()) / standard).toBeCloseTo(1.15, 1);
  await option("Blue-green dark").check();

  await page.reload();
  await expect(option("Blue-green dark")).toBeChecked();
  await expect(option("Large (115%)")).toBeChecked();
  await expect(option("Full motion")).toBeChecked();
  await expect(root).toHaveAttribute("data-theme", "decoder");
  expect((await app.readProgress()).settings).toEqual({
    motion: "full",
    fontScale: "large",
    theme: "decoder",
  });
});

test("Reset replaces only the code; clearing the course leaves other data alone", async ({
  page,
}) => {
  const app = new AppDriver(page);
  await page.addInitScript(() => {
    localStorage.setItem("unrelated:key", "keep me");
    localStorage.setItem("trailcraft:assistant:v1", '{"model":"small"}');
  });
  await app.open({
    seedState: {
      ...buildProgressThrough(2, new Map([[1, referenceLevelOne]])),
      drafts: {
        1: {
          code: 'print("my own code")\n',
          updatedAt: FIXED_TIME,
          baseSnapshot: null,
        },
      },
      attempts: { 1: 3 },
      revealedHints: { 1: 2 },
    },
  });
  await app.goToLevel(1);
  await expect(app.editor).toContainText("my own code");
  await app.showPane("code");
  await app.resetButton.click();
  const reset = page.getByRole("dialog", { name: "Reset your code?" });
  await expect(reset.getByRole("button", { name: "Cancel" })).toBeFocused();
  await reset.getByRole("button", { name: "Cancel" }).click();
  await expect(app.editor).toContainText("my own code");
  await app.resetButton.click();
  await reset.getByRole("button", { name: "Reset code" }).click();
  await expect(app.editor).toContainText("Write your code here.");
  await expect(app.resetButton).toBeHidden();
  const kept = await app.readNumberedProgress();
  expect(kept.completed[1].passingCode).toBe(referenceLevelOne);
  expect(kept.attempts[1]).toBe(3);
  expect(kept.revealedHints[1]).toBe(2);
  expect(kept.xp).toBe(10);

  await app.openPage("Settings");
  await page.getByRole("button", { name: "Clear new-course work" }).click();
  const clear = page.getByRole("dialog", {
    name: "Clear new-course progress and work?",
  });
  await expect(clear.getByRole("button", { name: "Cancel" })).toBeFocused();
  await clear.getByRole("button", { name: "Clear new-course work" }).click();
  await expect(app.startButton).toBeVisible();
  const after = await app.readNumberedProgress();
  expect(after.completed).toEqual({});
  expect(after.drafts).toEqual({});
  expect(
    await page.evaluate(() => [
      localStorage.getItem("unrelated:key"),
      localStorage.getItem("trailcraft:assistant:v1"),
    ]),
  ).toEqual(["keep me", '{"model":"small"}']);
});
