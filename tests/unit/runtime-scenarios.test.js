import { describe, expect, test } from "vitest";
import { getLevel, levels } from "../../src/curriculum/index.js";
import { selectActivity } from "../../src/state/selectors.js";
import {
  loadProgress,
  PROGRESS_STORAGE_KEY,
} from "../../src/persistence/progress-store.js";

const module = await import("../../src/qa/scenarios.js").catch(() => ({}));

function browser() {
  const values = new Map();
  return {
    values,
    sessionStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key),
    },
    get localStorage() {
      throw new Error("QA must never touch learner localStorage");
    },
  };
}

describe("isolated development walkthrough scenarios", () => {
  test("activity seeds an honest-labelled isolated twelve-week visual sample through course actions", () => {
    const now = new Date(2031, 2, 10, 0, 1);
    const window = browser();
    expect(module.WALKTHROUGH_NAMES).toContain("activity");
    const storage = module.prepareWalkthrough("activity", window, { now });
    const state = loadProgress(storage);
    const summary = selectActivity(state, { now });
    expect(storage.walkthrough).toEqual({
      name: "activity",
      synthetic: true,
      storage: "sessionStorage",
    });
    expect(state.migration).toMatchObject({
      source: "qa-walkthrough",
      scenario: "activity",
      synthetic: true,
      seededAt: now.toISOString(),
    });
    expect(state).toMatchObject({
      currentPage: "home",
      currentLevelId: 25,
      currentStage: "learn",
      onboardingComplete: true,
    });
    expect(Object.keys(state.completed)).toEqual(
      levels.slice(0, 24).map(({ id }) => String(id)),
    );
    expect(state.xp).toBe(
      levels.slice(0, 24).reduce((total, level) => total + level.reward.xp, 0),
    );
    expect(summary).toMatchObject({
      currentStreak: 7,
      bestStreak: 7,
      qualifyingToday: true,
      clockWarning: false,
    });
    expect(summary.heatmap).toHaveLength(84);
    for (let week = 0; week < 12; week += 1) {
      expect(
        summary.heatmap.slice(week * 7, week * 7 + 7).some((day) => day.active),
      ).toBe(true);
    }
    expect(
      new Set(summary.heatmap.map((day) => day.count)).size,
    ).toBeGreaterThan(2);
    expect(new Set(summary.recent.map((event) => event.kind))).toEqual(
      new Set(["practice", "completed", "revisited"]),
    );
    expect(state.attempts[1]).toBeGreaterThan(1);
    expect(Object.keys(state.practiceAttempts).length).toBeGreaterThan(1);
    expect(
      state.activity.recent.every(
        (event) => Date.parse(event.occurredAt) <= now.getTime(),
      ),
    ).toBe(true);
    expect(
      [...window.values.keys()].every((key) =>
        key.startsWith("trailcraft:qa:walkthrough:activity:"),
      ),
    ).toBe(true);
    expect(window.values.has(PROGRESS_STORAGE_KEY)).toBe(false);
  });

  test("activity walkthrough reload never fabricates a newer qualifying day or overwrites edits", () => {
    const now = new Date(2031, 9, 26, 23, 59);
    const window = browser();
    const first = module.prepareWalkthrough("activity", window, { now });
    const original = first.getItem(PROGRESS_STORAGE_KEY);
    const later = new Date(now);
    later.setDate(later.getDate() + 2);
    const again = module.prepareWalkthrough("activity", window, { now: later });
    expect(again.getItem(PROGRESS_STORAGE_KEY)).toBe(original);
    expect(
      selectActivity(loadProgress(again), { now: later }).currentStreak,
    ).toBe(0);
    again.setItem(PROGRESS_STORAGE_KEY, "learner edit in isolated walkthrough");
    expect(
      module
        .prepareWalkthrough("activity", window, { now: later })
        .getItem(PROGRESS_STORAGE_KEY),
    ).toBe("learner edit in isolated walkthrough");
  });

  test("seeds numeric prerequisites and stores every write only in its session namespace", () => {
    expect(module.prepareWalkthrough).toBeTypeOf("function");
    const window = browser();
    const storage = module.prepareWalkthrough("numeric", window);
    const state = loadProgress(storage);
    const level = getLevel("expressions/restaurant");
    expect(state.currentLevelId).toBe(level.id);
    expect(state.currentStage).toBe("task");
    expect(Object.keys(state.completed)).toHaveLength(level.id - 1);
    expect(
      [...window.values.keys()].every((key) =>
        key.startsWith("trailcraft:qa:walkthrough:numeric:"),
      ),
    ).toBe(true);
    expect(window.values.has(PROGRESS_STORAGE_KEY)).toBe(false);
  });

  test("reload preserves edits and an explicit reset does not reseed completed samples", () => {
    expect(module.prepareWalkthrough).toBeTypeOf("function");
    const window = browser();
    const storage = module.prepareWalkthrough("numeric", window);
    storage.setItem(PROGRESS_STORAGE_KEY, "draft-edit");
    expect(
      module
        .prepareWalkthrough("numeric", window)
        .getItem(PROGRESS_STORAGE_KEY),
    ).toBe("draft-edit");
    storage.removeItem(PROGRESS_STORAGE_KEY);
    expect(
      module
        .prepareWalkthrough("numeric", window)
        .getItem(PROGRESS_STORAGE_KEY),
    ).toBeNull();
  });

  test("scenarios have independent originals and production migration creates isolated backups", () => {
    expect(module.prepareWalkthrough).toBeTypeOf("function");
    const window = browser();
    const partial = module.prepareWalkthrough("legacy-partial", window);
    const original = partial.getItem(PROGRESS_STORAGE_KEY);
    const loaded = loadProgress(partial);
    expect(
      loaded.archive.lessons.some(({ note, draft }) => note && draft),
    ).toBe(true);
    expect(partial.getItem(loaded.migration.backupKey)).toBe(original);
    const fresh = module.prepareWalkthrough("fresh", window);
    expect(loadProgress(fresh).onboardingComplete).toBe(false);
    expect(loadProgress(fresh).archive).toBeNull();
    expect(partial.getItem(PROGRESS_STORAGE_KEY)).toBe(original);
  });

  test("completion-gap keeps a later lesson completed while earlier requirements stay open", () => {
    expect(module.prepareWalkthrough).toBeTypeOf("function");
    const state = loadProgress(
      module.prepareWalkthrough("completion-gap", browser()),
    );
    expect(Object.keys(state.completed)).toEqual(["3"]);
    expect(state.highestUnlockedLevelId).toBe(1);
    expect(state.currentLevelId).toBe(3);
  });

  test("rejects unknown scenarios before touching storage", () => {
    expect(module.prepareWalkthrough).toBeTypeOf("function");
    const window = browser();
    expect(() => module.prepareWalkthrough("typo", window)).toThrow(
      "Unknown walkthrough",
    );
    expect(window.values.size).toBe(0);
  });

  test("fully completed legacy walkthrough preserves all archived work through migration", () => {
    const storage = module.prepareWalkthrough("legacy-complete", browser());
    const original = JSON.parse(storage.getItem(PROGRESS_STORAGE_KEY));
    const state = loadProgress(storage);
    expect(
      state.archive.lessons.filter(({ completion }) => completion),
    ).toHaveLength(100);
    expect(state.legacyRewards.xp).toBe(original.xp);
    expect(state.legacyRewards.badges).toEqual([...new Set(original.badges)]);
  });

  test.each([
    ["decisions", "decisions/"],
    ["loops", "while-loops/"],
  ])("opens %s at its first authored unit mission", (name, prefix) => {
    const state = loadProgress(module.prepareWalkthrough(name, browser()));
    expect(getLevel(state.currentLevelId).key.startsWith(prefix)).toBe(true);
    expect(Object.keys(state.completed)).toHaveLength(state.currentLevelId - 1);
  });
});
