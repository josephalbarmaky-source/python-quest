/* @vitest-environment jsdom */
import { afterEach, expect, test, vi } from "vitest";
import { createInitialState } from "../../src/state/reducer.js";
import { renderPage } from "../../src/ui/page-views.js";

function home() {
  const host = document.createElement("div");
  renderPage(host, "home", createInitialState(), {
    now: "2026-12-17T10:00:00.000Z",
  });
  return host;
}

afterEach(() => vi.unstubAllEnvs());

test("the standalone course names Python Quest without a local RPG link", () => {
  const host = home();
  expect(host.textContent).toMatch(/Python Quest/i);
  expect(host.querySelector('a[href*="8765"]')).toBeNull();
});

test("the paired course offers optional practice and explains separate saves", () => {
  vi.stubEnv("VITE_TRAILCRAFT_PRACTICE_PORT", "18765");
  vi.stubEnv("VITE_TRAILCRAFT_QUESTS", "321");
  const host = home();
  const practice = host.querySelector('a[href="http://127.0.0.1:18765/"]');
  expect(practice).not.toBeNull();
  expect(practice.textContent).toMatch(/Open practice RPG/i);
  expect(host.textContent).toMatch(/321 quests/i);
  expect(host.textContent).toMatch(/progress.*separate/i);
});
