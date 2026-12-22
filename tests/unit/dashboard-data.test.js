/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import { levels } from "../../src/curriculum/index.js";
import { createInitialState } from "../../src/state/reducer.js";
import { selectPortfolio } from "../../src/state/selectors.js";
import { renderPage } from "../../src/ui/page-views.js";

test("Portfolio opens the newest project step and lets the learner read earlier ones", () => {
  const projects = levels
    .filter((level) => ["project", "final"].includes(level.kind))
    .slice(0, 4);
  const savedAt = [
    "2026-09-25T12:00:00.000Z",
    "2026-09-24T11:00:00.000Z",
    "2026-09-24T13:00:00.000Z",
    "2026-09-24T14:00:00.000Z",
  ];
  const state = {
    ...createInitialState(),
    projectSnapshots: Object.fromEntries(
      projects.map((level, index) => [
        level.id,
        {
          code: `# My project ${level.id}`,
          revision: index === 0 ? 2 : 1,
          savedAt: savedAt[index],
        },
      ]),
    ),
  };
  const onLesson = vi.fn();
  const host = document.createElement("div");
  renderPage(host, "portfolio", state, { onLesson });
  const rows = [...host.querySelectorAll(".explorer-row")];
  expect(rows).toHaveLength(projects.length);
  const detail = host.querySelector(".explorer-detail");
  expect(detail.textContent).toContain(`# My project ${projects[3].id}`);
  rows[0].click();
  expect(detail.textContent).toContain(`# My project ${projects[0].id}`);
  expect(detail.textContent).toContain("Version 2");
  detail.querySelector("button").click();
  expect(onLesson).toHaveBeenCalledExactlyOnceWith(projects[0].id);
  expect(selectPortfolio(state).map((project) => project.levelId)).toEqual(
    projects.map((level) => level.id),
  );
});

test("future badge previews name rewards actually earned by curriculum checkpoints", () => {
  const host = document.createElement("div");
  renderPage(host, "mastery", createInitialState(), {
    now: "2026-09-25T12:00:00.000Z",
  });
  const rewards = levels.map((level) => level.reward.badgeId).filter(Boolean);
  const badges = [...host.querySelectorAll(".badge-list li")];
  expect(badges.map((node) => node.children[1].textContent)).toEqual(rewards);
  expect(host.querySelectorAll(".badge-list .is-earned")).toHaveLength(0);
});
