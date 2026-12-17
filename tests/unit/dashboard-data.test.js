/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import { levels } from "../../src/curriculum/index.js";
import { createInitialState } from "../../src/state/reducer.js";
import { selectPortfolio } from "../../src/state/selectors.js";
import { createProjectsCard } from "../../src/ui/dashboard-widgets.js";
import { renderPage } from "../../src/ui/page-views.js";

test("recent projects show the newest saved revisions, including earlier milestones", () => {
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
  const card = createProjectsCard(document, state, { onLesson });
  const links = [...card.querySelectorAll("button")];
  expect(links.map((node) => node.querySelector("strong").textContent)).toEqual(
    [projects[0].title, projects[3].title, projects[2].title],
  );
  expect(links[0].textContent).toContain("Revision 2");
  links[0].click();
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
  const upcoming = [...host.querySelectorAll(".unearned-badge")];
  const rewards = levels.filter((level) => level.reward.badgeId).slice(0, 3);
  expect(upcoming).toHaveLength(rewards.length);
  expect(
    upcoming.map((node) => node.querySelector("span").textContent),
  ).toEqual(rewards.map((level) => level.reward.badgeId));
  expect(host.querySelectorAll(".refined-badges .badge")).toHaveLength(0);
});
