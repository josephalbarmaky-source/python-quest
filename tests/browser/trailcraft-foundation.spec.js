import { expect, test } from "@playwright/test";

import { AppDriver } from "./helpers/app-driver.js";

async function boxesDoNotOverlap(page, selectors) {
  const boxes = await Promise.all(
    selectors.map((selector) => page.locator(selector).boundingBox()),
  );
  for (let leftIndex = 0; leftIndex < boxes.length; leftIndex += 1) {
    for (
      let rightIndex = leftIndex + 1;
      rightIndex < boxes.length;
      rightIndex += 1
    ) {
      const left = boxes[leftIndex];
      const right = boxes[rightIndex];
      expect(left).not.toBeNull();
      expect(right).not.toBeNull();
      const overlaps =
        left.x < right.x + right.width &&
        left.x + left.width > right.x &&
        left.y < right.y + right.height &&
        left.y + left.height > right.y;
      expect(overlaps).toBe(false);
    }
  }
}

test("Trailcraft shell keeps Learn intact and local Notes survive reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const app = new AppDriver(page);
  await app.open({ clearStorage: false });
  await expect(page).toHaveTitle("Trailcraft");
  await expect(
    page.getByRole("heading", { name: "Trailcraft", exact: true }),
  ).toBeVisible();
  await app.completeOnboarding();

  await expect(
    page.getByRole("navigation", { name: "Trailcraft sections" }),
  ).toBeVisible();
  await boxesDoNotOverlap(page, [".app-sidebar", ".main-content"]);
  await boxesDoNotOverlap(page, [".instruction-card", ".workspace"]);

  await page.getByRole("button", { name: "Study Shelf" }).click();
  await expect(page.locator(".page-host")).toContainText(
    "Store meaningful values",
  );
  await page.getByRole("button", { name: "Learn" }).click();

  await page.getByRole("button", { name: "Notes" }).click();
  const note = page.getByLabel("Lesson note");
  await note.fill("print() shows one value in the console.");
  await page.getByRole("button", { name: "Save note" }).click();
  await page.reload();
  await expect(page.locator(".app-body")).toBeVisible();
  await page.getByRole("button", { name: "Notes" }).click();
  await expect(page.getByLabel("Lesson note")).toHaveValue(
    "print() shows one value in the console.",
  );
});

test("dark Foundation theme and three-column workspace remain usable at short desktop height", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 640 });
  const app = new AppDriver(page);
  await app.open();
  await app.completeOnboarding();

  const colors = await page.evaluate(() => ({
    body: getComputedStyle(document.body).backgroundColor,
    card: getComputedStyle(document.querySelector(".instruction-card"))
      .backgroundColor,
    accent: getComputedStyle(document.querySelector(".platform-button")).color,
  }));
  const bodyChannels = colors.body.match(/\d+/g).map(Number);
  expect(Math.max(...bodyChannels)).toBeLessThan(60);
  expect(colors.card).not.toBe(colors.body);
  expect(colors.accent).not.toBe("");
  await boxesDoNotOverlap(page, [".app-sidebar", ".main-content"]);
  await boxesDoNotOverlap(page, [".instruction-card", ".workspace"]);

  await expect(page.getByRole("button", { name: "Run" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Previous" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  await expect(page.locator(".workspace")).toBeVisible();
});

test("CodeMirror fills its allocated desktop editor panel", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const app = new AppDriver(page);
  await app.open();
  await app.completeOnboarding();
  await app.goToStage("task");
  await expect(page.locator(".cm-editor")).toBeVisible();

  const layout = await page.evaluate(() => {
    const editorRegion = document.querySelector("#editor-region");
    const editorMount = document.querySelector(".editor-mount");
    const editorSurface = document.querySelector(".cm-editor");
    const tabModeStatus = document.querySelector(".editor-tab-mode-status");
    const regionBounds = editorRegion.getBoundingClientRect();
    const regionStyles = getComputedStyle(editorRegion);

    return {
      regionContentBottom:
        regionBounds.bottom -
        Number.parseFloat(regionStyles.paddingBottom) -
        Number.parseFloat(regionStyles.borderBottomWidth),
      tabModeStatusBottom: tabModeStatus.getBoundingClientRect().bottom,
      editorMountHeight: editorMount.getBoundingClientRect().height,
      editorSurfaceHeight: editorSurface.getBoundingClientRect().height,
    };
  });

  expect(layout.tabModeStatusBottom).toBeLessThanOrEqual(
    layout.regionContentBottom,
  );
  expect(layout.editorSurfaceHeight).toBeCloseTo(layout.editorMountHeight, 0);
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1440, height: 640 },
]) {
  test(`editor header controls align above the editor at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const app = new AppDriver(page);
    await app.open();
    await app.completeOnboarding();
    await app.goToStage("task");

    const editorRegion = page.locator("#editor-region");
    const heading = editorRegion.getByRole("heading", {
      name: /main\.py/,
      exact: true,
    });
    const runControls = editorRegion.locator(".run-controls");
    const runButton = runControls.getByRole("button", {
      name: /^Run( example| code)?$/,
    });
    const resetButton = runControls.getByRole("button", {
      name: "Reset starter",
      exact: true,
    });
    const editor = editorRegion.locator(".cm-editor");

    await expect(editorRegion).toHaveCount(1);
    await expect(runControls).toHaveCount(1);
    await expect(heading).toBeVisible();
    await expect(runButton).toBeVisible();
    await expect(resetButton).toBeVisible();
    await expect(editor).toBeVisible();

    const [headingBox, runBox, resetBox, editorBox] = await Promise.all([
      heading.boundingBox(),
      runButton.boundingBox(),
      resetButton.boundingBox(),
      editor.boundingBox(),
    ]);
    expect(headingBox).not.toBeNull();
    expect(runBox).not.toBeNull();
    expect(resetBox).not.toBeNull();
    expect(editorBox).not.toBeNull();

    const headingCenter = headingBox.y + headingBox.height / 2;
    const runCenter = runBox.y + runBox.height / 2;
    const resetCenter = resetBox.y + resetBox.height / 2;
    expect(Math.abs(headingCenter - runCenter)).toBeLessThan(1);
    expect(Math.abs(headingCenter - resetCenter)).toBeLessThan(1);

    const controlsBottom = Math.max(
      runBox.y + runBox.height,
      resetBox.y + resetBox.height,
    );
    const editorGap = editorBox.y - controlsBottom;
    expect(
      editorGap,
      `${viewport.width}x${viewport.height} editor header control gap`,
    ).toBeGreaterThanOrEqual(8);
  });
}
