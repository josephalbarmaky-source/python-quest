import { expect, test } from "@playwright/test";

import { levels } from "../../src/curriculum/index.js";
import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const PAGES = [
  "home",
  "trail",
  "shelf",
  "notes",
  "mastery",
  "portfolio",
  "settings",
];

// Anything that would need scrolling, as "name:pixels".
const overflow = (page, selectors) =>
  page.evaluate((selectors) => {
    const found = [];
    const root = document.documentElement;
    if (root.scrollHeight > innerHeight + 1)
      found.push(`page:${root.scrollHeight - innerHeight}`);
    if (root.scrollWidth > innerWidth + 1)
      found.push(`page width:${root.scrollWidth - innerWidth}`);
    for (const selector of selectors)
      for (const node of document.querySelectorAll(selector)) {
        const extra = node.scrollHeight - node.clientHeight;
        if (node.offsetParent && extra > 1) found.push(`${selector}:${extra}`);
      }
    return found;
  }, selectors);

test.describe.configure({ mode: "parallel" });

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
]) {
  const size = `${viewport.width}x${viewport.height}`;

  test(`every tab of all 160 missions fits on one screen at ${size}`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith("mobile"), "Desktop sizes");
    test.setTimeout(240_000);
    await page.setViewportSize(viewport);
    const app = new AppDriver(page);
    await app.open({ seedState: buildProgressThrough(160) });
    const problems = [];
    for (const level of levels)
      for (const stage of ["learn", "practice", "task"]) {
        await app.goToLevel(level.id, stage);
        const found = await overflow(page, [
          ".mission-body",
          ".result-column",
          ".program-input",
        ]);
        if (found.length) problems.push(`${level.id} ${stage} ${found}`);
      }
    expect(problems).toEqual([]);
  });

  for (const done of [1, 160])
    test(`every page fits on one screen at ${size}, on mission ${done}`, async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name.startsWith("mobile"), "Desktop sizes");
      await page.setViewportSize(viewport);
      const app = new AppDriver(page);
      await app.open({ seedState: buildProgressThrough(done) });
      for (const name of PAGES) {
        await page.goto(`/#/${name}`);
        await expect(page.locator(`.page-${name}`)).toBeVisible();
        expect(await overflow(page, [".page-content"]), name).toEqual([]);
        // No mission number is wider than its box on the Trail Map.
        expect(
          await page.evaluate(
            () =>
              [...document.querySelectorAll("[data-trail-mission]")].filter(
                (node) => node.scrollWidth > node.clientWidth,
              ).length,
          ),
        ).toBe(0);
      }
    });
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 720, height: 450 },
  { width: 390, height: 844 },
])
  test(`no page is wider than the window at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const app = new AppDriver(page);
    await app.open({ seedState: buildProgressThrough(40) });
    for (const name of [...PAGES, "learn"]) {
      if (name === "learn") await app.goToLevel(40);
      else await page.goto(`/#/${name}`);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(extra, name).toBeLessThanOrEqual(0);
    }
  });

test("a phone keeps the task, the code and Run on one screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 712 });
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(3) });
  await app.goToLevel(1);
  await expect(page.locator(".mission-goal")).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".mission-facts")).toContainText("53456");
  await expect(page.locator(".mission-facts")).toBeInViewport({ ratio: 1 });
  await expect(app.editor).toBeInViewport();
  await expect(app.runButton).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".result-panel")).toBeHidden();
  await expect(page.locator(".chat-panel")).toBeHidden();
});

test("a beginner can finish a mission on a phone by tapping", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 712 });
  const app = new AppDriver(page);
  await app.open();
  await app.startCourse();
  await app.waitForPython();
  await app.runButton.click();
  await page.getByRole("button", { name: "Start practice" }).click();
  await expect(page.locator(".workbench")).toHaveAttribute(
    "data-stage",
    "practice",
  );
  await page.locator("button[data-stage='task']").click();

  // The first tap lands on the comment, and code still goes below it.
  await page.locator(".cm-line").first().click();
  await expect(page.locator(".key-bar")).toBeVisible();
  const box = await page.locator(".cm-line").nth(1).boundingBox();
  expect(box.y, "the code stays above a phone keyboard").toBeLessThan(712 / 2);
  const tap = async (...keys) => {
    for (const key of keys)
      await page
        .getByRole("button", { name: `Insert ${key}`, exact: true })
        .click();
  };
  await tap("print()", "98456", "+", "45000");
  await app.runButton.click();
  await expect(page.locator(".key-bar")).toBeHidden();
  await expect(app.feedbackHost).toHaveAttribute("data-status", "failed");
  await expect(app.output).toHaveText("143456");
  await page.getByRole("button", { name: "Back to my code" }).click();

  await app.setEditorCode("");
  await tap("print()", "98456", "-", "45000");
  await expect(app.editor).toHaveText("print(98456 - 45000)");
  await app.runButton.click();
  await expect(app.feedbackHost).toHaveAttribute("data-status", "passed");
  await page.getByRole("button", { name: "Next mission" }).last().click();
  await expect(app.missionTitle).toHaveText(levels[1].title);
});

test("the chat never covers the Run button after the window gets smaller", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith("mobile"), "Desktop sizes");
  await page.setViewportSize({ width: 1440, height: 900 });
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(3) });
  await app.waitForPython();
  await app.goToLevel(2);
  await expect(page.locator(".chat-panel")).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(page.locator(".chat-panel")).toBeHidden();
  await app.runButton.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".chat-panel")).toBeVisible();
});

test("motion follows the computer unless the learner chooses", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const app = new AppDriver(page);
  await app.open();
  await app.openPage("Settings");
  const moving = () =>
    page.evaluate(() =>
      [...document.querySelectorAll("*")].some((node) => {
        const style = getComputedStyle(node);
        return [style.animationDuration, style.transitionDuration].some(
          (value) => value.split(",").some((v) => Number.parseFloat(v) > 0.01),
        );
      }),
    );
  expect(await moving()).toBe(false);
  await page.getByLabel("Full motion", { exact: true }).check();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  expect(await moving()).toBe(true);
  await page.getByLabel("Less motion", { exact: true }).check();
  expect(await moving()).toBe(false);
});
