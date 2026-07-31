import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";
import { AppDriver } from "./helpers/app-driver.js";

const STORAGE_KEY = "teaching-myself:python-quest:v1";
const DESKTOP_SCROLL_REGIONS = [
  { selector: ".trail-nav", label: "Quest trail" },
  { selector: ".mission-main", label: "Current lesson" },
  { selector: ".workspace", label: "Code and results" },
];
const GEOMETRY_TOLERANCE = 0.5;
const level18Reference = await readFile(
  new URL("../fixtures/v2/reference-solutions/level-18.py", import.meta.url),
  "utf8",
);

function storedState(settings = { motion: "system", fontScale: "normal" }) {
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
    settings,
  };
}

async function seedStorage(page, state = storedState()) {
  await page.addInitScript(
    ({ key, value }) => {
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    { key: STORAGE_KEY, value: state },
  );
}

async function desktopScrollMetrics(page) {
  return page.evaluate((regions) => {
    const bounds = (element) => {
      const rect = element.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom };
    };
    const header = document.querySelector(".app-header");
    return {
      documentMetrics: {
        clientHeight: document.documentElement.clientHeight,
        scrollHeight: document.documentElement.scrollHeight,
      },
      header: bounds(header),
      viewportBottom: window.innerHeight,
      regions: regions.map(({ selector }) => {
        const element = document.querySelector(selector);
        return {
          selector,
          clientHeight: element.clientHeight,
          scrollHeight: element.scrollHeight,
          overflowY: getComputedStyle(element).overflowY,
          tabIndex: element.tabIndex,
          label: element.getAttribute("aria-label"),
          ...bounds(element),
        };
      }),
    };
  }, DESKTOP_SCROLL_REGIONS);
}

async function resetDesktopScrollOffsets(page) {
  await page.evaluate((regions) => {
    window.scrollTo(0, 0);
    for (const { selector } of regions) {
      document.querySelector(selector).scrollTop = 0;
    }
  }, DESKTOP_SCROLL_REGIONS);
}

async function scrollOffsets(page) {
  return page.evaluate(
    (regions) => ({
      page: window.scrollY,
      regions: regions.map(({ selector }) => ({
        selector,
        scrollTop: document.querySelector(selector).scrollTop,
      })),
    }),
    DESKTOP_SCROLL_REGIONS,
  );
}

async function waitForCardReveal(page) {
  await expect
    .poll(() =>
      page.evaluate(() =>
        [
          ...document.querySelectorAll(
            ".field-card, .shell-region, .feedback-host",
          ),
        ]
          .flatMap((element) => element.getAnimations())
          .every((animation) => animation.playState === "finished"),
      ),
    )
    .toBe(true);
}

async function waitForDesktopScrollToSettle(page) {
  let previousOffsets = null;
  await expect
    .poll(
      async () => {
        const offsets = await scrollOffsets(page);
        const settled = JSON.stringify(offsets) === previousOffsets;
        previousOffsets = JSON.stringify(offsets);
        return settled;
      },
      { intervals: [100, 150, 250, 500] },
    )
    .toBe(true);
}

function expectDesktopRegionsToBeBounded(metrics) {
  expect(metrics.documentMetrics.scrollHeight).toBeLessThanOrEqual(
    metrics.documentMetrics.clientHeight,
  );
  const scrollableSelectors = [];
  for (const [index, region] of metrics.regions.entries()) {
    expect(region.overflowY).toBe("auto");
    expect(region.scrollHeight).toBeGreaterThanOrEqual(region.clientHeight);
    expect(region.top).toBeGreaterThanOrEqual(
      metrics.header.bottom - GEOMETRY_TOLERANCE,
    );
    expect(region.bottom).toBeLessThanOrEqual(
      metrics.viewportBottom + GEOMETRY_TOLERANCE,
    );
    expect(region.tabIndex).toBe(0);
    expect(region.label).toBe(DESKTOP_SCROLL_REGIONS[index].label);
    if (region.scrollHeight > region.clientHeight) {
      scrollableSelectors.push(region.selector);
    }
  }
  return scrollableSelectors;
}

async function expectOnlyRegionToScroll(page, selector) {
  await resetDesktopScrollOffsets(page);
  await page.locator(selector).hover();
  await page.mouse.wheel(0, 500);
  await expect
    .poll(async () => {
      const offsets = await scrollOffsets(page);
      return (
        offsets.page === 0 &&
        offsets.regions.every((region) =>
          region.selector === selector
            ? region.scrollTop > 0
            : region.scrollTop === 0,
        )
      );
    })
    .toBe(true);
  const offsets = await scrollOffsets(page);
  for (const region of offsets.regions) {
    if (region.selector === selector) {
      expect(region.scrollTop).toBeGreaterThan(0);
    } else {
      expect(region.scrollTop).toBe(0);
    }
  }
  expect(offsets.page).toBe(0);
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
            insideUnitSelector: element.closest(".unit-selector") !== null,
          };
        })
        .filter(
          ({ left, right, insideUnitSelector }) =>
            !insideUnitSelector && (left < -0.5 || right > innerWidth + 0.5),
        ),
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

test("desktop columns keep wheel scrolling isolated from the document", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.use.isMobile === true,
    "Desktop scrolling input is covered by desktop browser projects",
  );
  await seedStorage(page);
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto("/#level=1");
  await waitForCardReveal(page);

  const metrics = await desktopScrollMetrics(page);
  const scrollableSelectors = expectDesktopRegionsToBeBounded(metrics);
  for (const selector of scrollableSelectors) {
    await expectOnlyRegionToScroll(page, selector);
  }
});

test("desktop columns keep keyboard scrolling and focus inside the viewport", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.use.isMobile === true,
    "Desktop scrolling input is covered by desktop browser projects",
  );
  await seedStorage(page);
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto("/#level=1");
  await waitForCardReveal(page);

  const initiallyScrollable = new Set(
    expectDesktopRegionsToBeBounded(await desktopScrollMetrics(page)),
  );
  for (const { selector } of DESKTOP_SCROLL_REGIONS) {
    await resetDesktopScrollOffsets(page);
    const region = page.locator(selector);
    await region.focus();
    await expect(region).toBeFocused();
    if (initiallyScrollable.has(selector)) {
      await page.keyboard.press("PageDown");
      await expect
        .poll(async () => {
          const offsets = await scrollOffsets(page);
          return (
            offsets.page === 0 &&
            offsets.regions.every((candidate) =>
              candidate.selector === selector
                ? candidate.scrollTop > 0
                : candidate.scrollTop === 0,
            )
          );
        })
        .toBe(true);
    }
    const focus = await region.evaluate((element) => {
      const styles = getComputedStyle(element);
      const bounds = element.getBoundingClientRect();
      return {
        outlineWidth: styles.outlineWidth,
        outlineOffset: styles.outlineOffset,
        top: bounds.top,
        bottom: bounds.bottom,
        scrollTop: element.scrollTop,
      };
    });
    if (initiallyScrollable.has(selector)) {
      expect(focus.scrollTop).toBeGreaterThan(0);
    }
    expect(focus.outlineWidth).toBe("2px");
    expect(focus.outlineOffset).toBe("2px");
    expect(focus.top).toBeGreaterThanOrEqual(0);
    expect(focus.bottom).toBeLessThanOrEqual(600);
    await waitForDesktopScrollToSettle(page);
  }

  await page.evaluate(
    ({ key, value }) => localStorage.setItem(key, JSON.stringify(value)),
    {
      key: STORAGE_KEY,
      value: storedState({ motion: "system", fontScale: "large" }),
    },
  );
  await page.goto("/#level=1");
  await waitForCardReveal(page);
  expectDesktopRegionsToBeBounded(await desktopScrollMetrics(page));
  for (const { selector } of DESKTOP_SCROLL_REGIONS) {
    const region = page.locator(selector);
    await region.focus();
    const focus = await region.evaluate((element) => {
      const styles = getComputedStyle(element);
      const bounds = element.getBoundingClientRect();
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
    expect(focus.bottom).toBeLessThanOrEqual(600);
  }

  for (const viewport of [
    { width: 1024, height: 768 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/#level=1");
    const metrics = await desktopScrollMetrics(page);
    expect(metrics.documentMetrics.scrollHeight).toBeGreaterThan(
      metrics.documentMetrics.clientHeight,
    );
    for (const region of metrics.regions) {
      expect(region.overflowY).not.toBe("auto");
    }
  }
});

test("desktop workspace keeps success feedback clear of the enabled Next button", async ({
  page,
}) => {
  await seedStorage(page);
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto("/#level=1");
  await waitForCardReveal(page);
  await page.evaluate(async () => {
    const { renderFeedback } = await import("/src/ui/feedback-view.js");
    renderFeedback(document.querySelector(".feedback-host"), {
      status: "passed",
      message: "All public checks passed.",
      firstPassXp: 10,
    });
    const next = [
      ...document.querySelectorAll(".level-navigation button"),
    ].find((button) => button.textContent === "Next");
    next.disabled = false;
    const workspace = document.querySelector(".workspace");
    workspace.scrollTop = workspace.scrollHeight;
  });

  const workspaceLayout = await page.evaluate(() => {
    const children = [...document.querySelector(".workspace").children].map(
      (child) => ({
        className: child.className,
        ...child.getBoundingClientRect().toJSON(),
      }),
    );
    const feedback = document.querySelector(".success-feedback");
    const navigation = document.querySelector(".level-navigation");
    const next = [
      ...document.querySelectorAll(".level-navigation button"),
    ].find((button) => button.textContent === "Next");
    const nextBounds = next.getBoundingClientRect();
    const hit = document.elementFromPoint(
      nextBounds.left + nextBounds.width / 2,
      nextBounds.top + nextBounds.height / 2,
    );
    return {
      children,
      feedbackBottom: feedback.getBoundingClientRect().bottom,
      navigationTop: navigation.getBoundingClientRect().top,
      nextHitIsActionable: hit === next || next.contains(hit),
    };
  });

  for (let index = 0; index < workspaceLayout.children.length - 1; index += 1) {
    const current = workspaceLayout.children[index];
    const next = workspaceLayout.children[index + 1];
    expect(
      current.bottom,
      `${current.className} overlaps ${next.className}`,
    ).toBeLessThanOrEqual(next.top);
  }
  expect(workspaceLayout.feedbackBottom).toBeLessThanOrEqual(
    workspaceLayout.navigationTop,
  );
  expect(workspaceLayout.nextHitIsActionable).toBe(true);
});

test("desktop checkpoint completion keeps its full card inside the feedback pane", async ({
  page,
}) => {
  await seedStorage(page);
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto("/#level=1");
  await waitForCardReveal(page);

  const completionLayout = await page.evaluate(async () => {
    const [{ getLevel }, { renderCelebration }] = await Promise.all([
      import("/src/curriculum/index.js"),
      import("/src/ui/celebration.js"),
    ]);
    const feedback = document.querySelector(".feedback-host");
    const navigation = document.querySelector(".level-navigation");
    renderCelebration(feedback, {
      level: getLevel(12),
      firstPass: true,
      nextLevelId: 13,
    });
    const card = feedback.querySelector(".celebration-card");
    const nextAction = card.querySelector(".primary-button");
    const persistentNext = [...navigation.querySelectorAll("button")].find(
      (button) => button.textContent === "Next",
    );
    persistentNext.disabled = false;
    feedback.scrollTop = feedback.scrollHeight;
    const actionBounds = nextAction.getBoundingClientRect();
    const persistentNextBounds = persistentNext.getBoundingClientRect();
    const hit = document.elementFromPoint(
      actionBounds.left + actionBounds.width / 2,
      actionBounds.top + actionBounds.height / 2,
    );
    const persistentNextHit = document.elementFromPoint(
      persistentNextBounds.left + persistentNextBounds.width / 2,
      persistentNextBounds.top + persistentNextBounds.height / 2,
    );
    return {
      cardOverflow: getComputedStyle(card).overflow,
      feedback: feedback.getBoundingClientRect().toJSON(),
      feedbackClientHeight: feedback.clientHeight,
      feedbackScrollHeight: feedback.scrollHeight,
      feedbackScrollTop: feedback.scrollTop,
      navigation: navigation.getBoundingClientRect().toJSON(),
      action: actionBounds.toJSON(),
      actionIsActionable: hit === nextAction || nextAction.contains(hit),
      persistentNextIsActionable:
        persistentNextHit === persistentNext ||
        persistentNext.contains(persistentNextHit),
    };
  });

  expect(completionLayout.cardOverflow).toBe("hidden");
  expect(completionLayout.feedbackScrollHeight).toBeGreaterThan(
    completionLayout.feedbackClientHeight,
  );
  expect(completionLayout.feedbackScrollTop).toBeGreaterThan(0);
  expect(completionLayout.action.top).toBeGreaterThanOrEqual(
    completionLayout.feedback.top,
  );
  expect(completionLayout.action.bottom).toBeLessThanOrEqual(
    completionLayout.feedback.bottom,
  );
  expect(completionLayout.feedback.bottom).toBeLessThanOrEqual(
    completionLayout.navigation.top,
  );
  expect(completionLayout.actionIsActionable).toBe(true);
  expect(completionLayout.persistentNextIsActionable).toBe(true);
});

test("normal desktop checkpoint completion shows its actions without scrolling", async ({
  page,
}) => {
  await seedStorage(page);
  await page.setViewportSize({ width: 1360, height: 848 });
  await page.goto("/#level=1");
  await waitForCardReveal(page);

  const completionLayout = await page.evaluate(async () => {
    const [{ getLevel }, { renderCelebration }] = await Promise.all([
      import("/src/curriculum/index.js"),
      import("/src/ui/celebration.js"),
    ]);
    const feedback = document.querySelector(".feedback-host");
    const navigation = document.querySelector(".level-navigation");
    renderCelebration(feedback, {
      level: getLevel(12),
      firstPass: true,
      nextLevelId: 13,
    });
    const nextAction = feedback.querySelector(
      ".celebration-card .primary-button",
    );
    const action = nextAction.getBoundingClientRect();
    return {
      feedback: feedback.getBoundingClientRect().toJSON(),
      feedbackClientHeight: feedback.clientHeight,
      feedbackScrollHeight: feedback.scrollHeight,
      navigation: navigation.getBoundingClientRect().toJSON(),
      action: action.toJSON(),
    };
  });

  expect(completionLayout.feedbackScrollHeight).toBeLessThanOrEqual(
    completionLayout.feedbackClientHeight,
  );
  expect(completionLayout.action.top).toBeGreaterThanOrEqual(
    completionLayout.feedback.top,
  );
  expect(completionLayout.action.bottom).toBeLessThanOrEqual(
    completionLayout.feedback.bottom,
  );
  expect(completionLayout.feedback.bottom).toBeLessThanOrEqual(
    completionLayout.navigation.top,
  );
});

test("completed Level 18 keeps its two-input transcript, feedback actions, and navigation in distinct desktop panels", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const progress = buildProgressThrough(18, new Map([[18, level18Reference]]));

  for (const viewport of [
    { width: 1360, height: 848, label: "normal" },
    { width: 1440, height: 600, label: "short" },
  ]) {
    await page.setViewportSize(viewport);
    const app = new AppDriver(page);
    await app.open({ seedState: progress, clearStorage: true });
    await app.goToLevel(18);
    await app.setEditorCode(level18Reference);

    const incomplete = await page.evaluate(() => {
      const workspace = document.querySelector(".workspace");
      const navigation = document.querySelector(".level-navigation");
      return {
        workspace: workspace.getBoundingClientRect().toJSON(),
        workspaceClientHeight: workspace.clientHeight,
        workspaceScrollHeight: workspace.scrollHeight,
        navigation: navigation.getBoundingClientRect().toJSON(),
      };
    });
    expect(
      incomplete.workspaceScrollHeight,
      `${viewport.label} incomplete workspace overflow`,
    ).toBeLessThanOrEqual(incomplete.workspaceClientHeight);
    expect(incomplete.navigation.bottom).toBeLessThanOrEqual(
      incomplete.workspace.bottom + GEOMETRY_TOLERANCE,
    );

    const result = await app.runCode({ inputAnswers: ["Noa", "18"] });
    expect(result.status).toBe("passed");
    await expect(page.locator(".input-row")).toHaveCount(2);
    const celebration = page.locator(".celebration-card");
    await expect(celebration).toContainText("Path Chooser");
    await expect(celebration).toContainText("30 Trail Tokens earned.");
    await expect(
      celebration.getByRole("button", { name: "Rest here" }),
    ).toBeVisible();
    await expect(
      celebration.getByRole("button", { name: "Continue to level 19" }),
    ).toBeVisible();

    const layout = await page.evaluate(() => {
      const workspace = document.querySelector(".workspace");
      const editor = document.querySelector("#editor-region");
      const editorSurface = document.querySelector(".cm-editor");
      const consoleRegion = document.querySelector("#console-region");
      const feedback = document.querySelector(".feedback-host");
      const navigation = document.querySelector(".level-navigation");
      const transcriptRows = [...document.querySelectorAll(".input-row")];
      const actions = [
        ...document.querySelectorAll(".celebration-actions button"),
        ...navigation.querySelectorAll("button"),
      ];

      editor.scrollTop = editor.scrollHeight;
      consoleRegion.scrollTop = consoleRegion.scrollHeight;
      feedback.scrollTop = feedback.scrollHeight;
      const bounds = (element) => element.getBoundingClientRect().toJSON();
      const editorBounds = bounds(editor);
      const editorSurfaceBounds = bounds(editorSurface);
      const consoleBounds = bounds(consoleRegion);
      const consoleHit = document.elementFromPoint(
        consoleBounds.left + consoleBounds.width / 2,
        consoleBounds.top + consoleBounds.height / 2,
      );
      const actionMetrics = actions.map((action) => {
        const rect = action.getBoundingClientRect();
        const hit = document.elementFromPoint(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
        );
        return {
          name: action.textContent.trim(),
          bounds: rect.toJSON(),
          hit: hit === action || action.contains(hit),
        };
      });

      return {
        documentScrollHeight: document.documentElement.scrollHeight,
        documentClientHeight: document.documentElement.clientHeight,
        workspaceClientHeight: workspace.clientHeight,
        workspaceScrollHeight: workspace.scrollHeight,
        workspaceScrollTop: workspace.scrollTop,
        editorOverflowY: getComputedStyle(editor).overflowY,
        editorSurfaceVisibleHeight: Math.max(
          0,
          Math.min(editorBounds.bottom, editorSurfaceBounds.bottom) -
            Math.max(editorBounds.top, editorSurfaceBounds.top),
        ),
        consoleOwnsCenterHit:
          consoleHit === consoleRegion || consoleRegion.contains(consoleHit),
        consoleOverflowY: getComputedStyle(consoleRegion).overflowY,
        feedbackOverflowY: getComputedStyle(feedback).overflowY,
        regions: [
          ["editor", bounds(editor)],
          ["console", bounds(consoleRegion)],
          ["feedback", bounds(feedback)],
          ["navigation", bounds(navigation)],
        ],
        transcriptRows: transcriptRows.map(bounds),
        feedback: bounds(feedback),
        actions: actionMetrics,
      };
    });

    expect(layout.documentScrollHeight).toBeLessThanOrEqual(
      layout.documentClientHeight,
    );
    expect(
      layout.workspaceScrollHeight,
      `${viewport.label} completed workspace overflow`,
    ).toBeLessThanOrEqual(layout.workspaceClientHeight);
    expect(layout.workspaceScrollTop).toBe(0);
    expect(layout.editorOverflowY).toBe("auto");
    expect(layout.editorSurfaceVisibleHeight).toBeGreaterThan(60);
    expect(layout.consoleOwnsCenterHit).toBe(true);
    expect(layout.consoleOverflowY).toBe("auto");
    expect(layout.feedbackOverflowY).toBe("auto");
    for (let index = 0; index < layout.regions.length - 1; index += 1) {
      const [name, current] = layout.regions[index];
      const [nextName, next] = layout.regions[index + 1];
      expect(
        current.bottom,
        `${viewport.label}: ${name} overlaps ${nextName}`,
      ).toBeLessThanOrEqual(next.top + GEOMETRY_TOLERANCE);
    }
    expect(layout.transcriptRows).toHaveLength(2);
    for (const action of layout.actions) {
      expect(
        action.bounds.width,
        `${viewport.label}: ${action.name}`,
      ).toBeGreaterThan(0);
      expect(
        action.bounds.height,
        `${viewport.label}: ${action.name}`,
      ).toBeGreaterThan(0);
      expect(action.hit, `${viewport.label}: ${action.name} is covered`).toBe(
        true,
      );
    }
  }
});

test("desktop, tablet, and mobile preserve the required visual order", async ({
  page,
}) => {
  await seedStorage(page);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#level=1");
  await expect(page.locator(".hints-host")).toHaveCount(0);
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
    await page.evaluate(async () => {
      const { renderFeedback } = await import("/src/ui/feedback-view.js");
      renderFeedback(document.querySelector(".feedback-host"), {
        status: "failed",
        message: "Check the example and try again.",
        expected: "Expected output",
        actual: "Actual output",
      });
    });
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
        navigation: bounds(".level-navigation"),
      };
    });
    expect(mobile.header.top).toBeLessThan(mobile.mission.top);
    expect(mobile.mission.top).toBeLessThan(mobile.editor.top);
    expect(mobile.editor.top).toBeLessThan(mobile.controls.top);
    expect(mobile.controls.top).toBeLessThan(mobile.console.top);
    expect(mobile.console.top).toBeLessThan(mobile.feedback.top);
    expect(mobile.feedback.top).toBeLessThan(mobile.navigation.top);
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
