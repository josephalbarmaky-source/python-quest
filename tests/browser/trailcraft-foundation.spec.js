import { expect, test } from "@playwright/test";

import { AppDriver } from "./helpers/app-driver.js";

test("the sections open, and a note survives a reload", async ({ page }) => {
  const app = new AppDriver(page);
  await app.open();
  await expect(page).toHaveTitle("Trailcraft");
  await expect(
    page.getByRole("heading", { name: "Trailcraft", exact: true }),
  ).toBeVisible();
  await app.startCourse();
  await app.openPage("Study Shelf");
  await expect(page.locator(".page-shelf .explorer-row")).toHaveCount(19);
  await app.openPage("Notes");
  await page.getByLabel("Lesson note").fill("print() shows one value.");
  await page.getByRole("button", { name: "Save note" }).click();
  await page.reload();
  await expect(page.getByLabel("Lesson note")).toHaveValue(
    "print() shows one value.",
  );
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1440, height: 640 },
])
  test(`the parts of the mission sit side by side at ${viewport.width}x${viewport.height}`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith("mobile"), "Desktop sizes");
    await page.setViewportSize(viewport);
    const app = new AppDriver(page);
    await app.open();
    await app.startCourse();
    await app.goToStage("task");
    await app.setEditorCode("print(1)");
    const boxes = [];
    for (const selector of [
      ".title-bar",
      ".mission-panel",
      ".editor-group",
      ".result-panel",
      ".chat-panel",
      ".status-bar",
    ]) {
      const box = await page.locator(selector).boundingBox();
      expect(box, selector).not.toBeNull();
      expect(box.height, selector).toBeGreaterThan(15);
      expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1);
      boxes.push(box);
    }
    boxes.forEach((left, index) => {
      for (const right of boxes.slice(index + 1)) {
        const overlap =
          left.x + 1 < right.x + right.width &&
          left.x + left.width > right.x + 1 &&
          left.y + 1 < right.y + right.height &&
          left.y + left.height > right.y + 1;
        expect(overlap).toBe(false);
      }
    });
    const [editor, mount] = await Promise.all(
      [".cm-editor", ".editor-mount"].map((selector) =>
        page.locator(selector).boundingBox(),
      ),
    );
    expect(editor.height).toBeCloseTo(mount.height, 0);
    const [run, reset] = await Promise.all([
      app.runButton.boundingBox(),
      app.resetButton.boundingBox(),
    ]);
    expect(
      Math.abs(run.y + run.height / 2 - reset.y - reset.height / 2),
    ).toBeLessThan(1);
    expect(run.y + run.height).toBeLessThanOrEqual(editor.y);
  });
