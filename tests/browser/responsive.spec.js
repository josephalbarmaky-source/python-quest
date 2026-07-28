import { expect, test } from "@playwright/test";

const STORAGE_KEY = "teaching-myself:python-quest:v1";

function storedState() {
  return {
    schemaVersion: 1,
    onboardingComplete: true,
    currentLevelId: 1,
    highestUnlockedLevelId: 1,
    completed: {},
    drafts: {},
    attempts: {},
    revealedHints: {},
    projectSnapshots: {},
    xp: 0,
    badges: [],
    settings: { motion: "system", fontScale: "normal" },
  };
}

async function seedStorage(page) {
  await page.addInitScript(
    ({ key, value }) => {
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    { key: STORAGE_KEY, value: storedState() },
  );
}

async function expectNoPageHorizontalOverflow(page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    overflowing: [...document.querySelectorAll("*")]
      .map((element) => {
        const bounds = element.getBoundingClientRect();
        return {
          tag: element.tagName,
          className: element.className,
          right: Math.round(bounds.right),
          width: Math.round(bounds.width),
        };
      })
      .filter(({ right, width }) => width > 0 && right > innerWidth + 1)
      .slice(0, 8),
  }));
  expect(
    dimensions.scrollWidth,
    JSON.stringify(dimensions.overflowing),
  ).toBeLessThanOrEqual(dimensions.clientWidth);
}

async function expectVisibleButtonsAreTouchSized(page) {
  const undersized = await page
    .locator("button:visible")
    .evaluateAll((buttons) =>
      buttons
        .map((button) => {
          const bounds = button.getBoundingClientRect();
          return {
            name: button.textContent.trim(),
            width: bounds.width,
            height: bounds.height,
          };
        })
        .filter(({ width, height }) => width < 43.9 || height < 43.9),
    );
  expect(undersized).toEqual([]);
}

async function expectRequiredTextStaysWithinTheViewport(page) {
  const clipped = await page
    .locator("h1, h2, h3, p, button:visible")
    .evaluateAll((elements) =>
      elements
        .map((element) => {
          const bounds = element.getBoundingClientRect();
          return {
            text: element.textContent.trim().slice(0, 80),
            left: bounds.left,
            right: bounds.right,
          };
        })
        .filter(({ left, right }) => left < -0.5 || right > innerWidth + 0.5),
    );
  expect(clipped).toEqual([]);
}

test("defined viewports and 200 percent viewport emulation avoid horizontal page overflow", async ({
  page,
}) => {
  await seedStorage(page);
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 640 },
    { width: 720, height: 450, label: "200 percent viewport emulation" },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/#level=1");
    await expect(page.locator(".app-layout")).toBeVisible();
    await expectNoPageHorizontalOverflow(page);
    await expectVisibleButtonsAreTouchSized(page);
    await expectRequiredTextStaysWithinTheViewport(page);
  }
});

test("desktop, tablet, and mobile preserve the required visual order", async ({
  page,
}) => {
  await seedStorage(page);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#level=1");
  const desktop = await page.evaluate(() => {
    const bounds = (selector) =>
      document.querySelector(selector).getBoundingClientRect();
    return {
      map: bounds(".trail-nav"),
      mission: bounds(".mission-main"),
      workspace: bounds(".workspace"),
    };
  });
  expect(desktop.map.left).toBeLessThan(desktop.mission.left);
  expect(desktop.mission.left).toBeLessThan(desktop.workspace.left);

  for (const viewport of [
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/#level=1");
    const tablet = await page.evaluate(() => {
      const bounds = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      return {
        map: bounds(".trail-nav"),
        mission: bounds(".mission-main"),
        workspace: bounds(".workspace"),
      };
    });
    expect(tablet.map.top).toBeLessThan(tablet.mission.top);
    expect(tablet.mission.left).toBeLessThan(tablet.workspace.left);
  }

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 360, height: 640 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/#level=1");
    const mobile = await page.evaluate(() => {
      const bounds = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      return {
        header: bounds(".app-header"),
        mission: bounds(".mission-main"),
        editor: bounds("#editor-region"),
        controls: bounds(".run-controls"),
        console: bounds("#console-region"),
        feedback: bounds("#feedback-region"),
        hints: bounds(".hints-host"),
        navigation: bounds(".level-navigation"),
      };
    });
    expect(mobile.header.top).toBeLessThan(mobile.mission.top);
    expect(mobile.mission.top).toBeLessThan(mobile.editor.top);
    expect(mobile.editor.top).toBeLessThan(mobile.controls.top);
    expect(mobile.controls.top).toBeLessThan(mobile.console.top);
    expect(mobile.console.top).toBeLessThan(mobile.feedback.top);
    expect(mobile.feedback.top).toBeLessThan(mobile.hints.top);
    expect(mobile.hints.top).toBeLessThan(mobile.navigation.top);
  }
});

test("keyboard focus remains visibly indicated at mobile size and 200 percent viewport emulation", async ({
  page,
}) => {
  await seedStorage(page);
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 720, height: 450 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/#level=1");
    const skipLink = page.getByRole("link", {
      name: "Skip to current mission",
    });
    await skipLink.focus();
    await expect(skipLink).toBeFocused();
    const focus = await skipLink.evaluate((link) => {
      const styles = getComputedStyle(link);
      const bounds = link.getBoundingClientRect();
      return {
        outlineWidth: styles.outlineWidth,
        outlineOffset: styles.outlineOffset,
        top: bounds.top,
        bottom: bounds.bottom,
      };
    });
    expect(focus.outlineWidth).toBe("2px");
    expect(focus.outlineOffset).toBe("2px");
    expect(focus.top).toBeGreaterThanOrEqual(0);
    expect(focus.bottom).toBeLessThanOrEqual(viewport.height);
  }
});

test("motion follows the system setting, persists explicit overrides, and removes animation under reduction", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedStorage(page);
  await page.goto("/");

  async function animationDuration() {
    return page
      .locator(".onboarding-card")
      .evaluate((card) =>
        Number.parseFloat(getComputedStyle(card).animationDuration),
      );
  }

  expect(await animationDuration()).toBeLessThan(0.01);
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Full motion", { exact: true }).check();
  expect(await animationDuration()).toBeGreaterThan(0.1);
  await page.getByRole("button", { name: "Close" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  expect(await animationDuration()).toBeGreaterThan(0.1);

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Follow system", { exact: true }).check();
  expect(await animationDuration()).toBeLessThan(0.01);
  await page.getByLabel("Reduced motion", { exact: true }).check();
  expect(await animationDuration()).toBeLessThan(0.01);
  const reducedMotionStyles = await page
    .locator(".onboarding-card")
    .evaluate((card) => {
      const styles = getComputedStyle(card);
      return {
        animation: styles.animationDuration,
        transition: styles.transitionDuration,
      };
    });
  expect(Number.parseFloat(reducedMotionStyles.animation)).toBeLessThan(0.01);
  expect(Number.parseFloat(reducedMotionStyles.transition)).toBeLessThan(0.01);
});
