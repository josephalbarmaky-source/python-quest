import { describe, expect, test } from "vitest";
import {
  ACTIONS,
  createInitialState,
  reduce,
} from "../../src/state/reducer.js";
import * as selectors from "../../src/state/selectors.js";
import { getLevel } from "../../src/curriculum/index.js";
import {
  LEGACY_BACKUP_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
  loadProgress,
  repairProgress,
  saveProgress,
  serializeProgress,
} from "../../src/persistence/progress-store.js";

const TODAY = "2026-09-25T12:00:00.000Z";

function finish(state, occurredAt = TODAY, overrides = {}) {
  const { stage = "practice", runId = occurredAt, verified = true } = overrides;
  const current = { ...createInitialState(), ...state, currentStage: stage };
  const started = reduce(current, {
    type: ACTIONS.RUN_STARTED,
    levelId: 1,
    stage,
    runId,
  });
  return reduce(started, {
    type: ACTIONS.RUN_FINISHED,
    levelId: 1,
    stage,
    runId,
    occurredAt,
    offsetMinutes: 0,
    result: { verified },
    ...overrides,
  });
}

function summary(state, now = TODAY, offsetMinutes = 0) {
  return selectors.selectActivity(state, { now, offsetMinutes });
}

function storage(initial = {}) {
  const records = new Map(Object.entries(initial));
  return {
    records,
    getItem: (key) => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
  };
}

describe("dated learning activity", () => {
  test("new visitors start at Home with honest empty history", () => {
    const state = createInitialState();
    expect(state.currentPage).toBe("home");
    expect(summary(state)).toMatchObject({
      currentStreak: 0,
      bestStreak: 0,
      activeDays: 0,
      hasHistory: false,
      qualifyingToday: false,
    });
    expect(summary(state).recent).toEqual([]);
    expect(summary(state).heatmap).toHaveLength(84);
  });

  test("successful practice records a stable lesson identity without granting rewards", () => {
    const state = finish(createInitialState());
    expect(summary(state)).toMatchObject({
      currentStreak: 1,
      bestStreak: 1,
      activeDays: 1,
      qualifyingToday: true,
    });
    expect(summary(state).recent[0]).toMatchObject({
      lessonKey: getLevel(1).key,
      stage: "practice",
      kind: "practice",
      occurredAt: TODAY,
      localDate: "2026-09-25",
    });
    expect(state.completed).toEqual({});
    expect(state.xp).toBe(0);
  });

  test.each(["learn", "failed"])("%s runs do not qualify a day", (kind) => {
    const state = finish(
      createInitialState(),
      TODAY,
      kind === "learn" ? { stage: "learn" } : { verified: false },
    );
    expect(summary(state).activeDays).toBe(0);
    expect(summary(state).recent).toEqual([]);
  });

  test("two real successes on a day count as one streak day", () => {
    let state = finish(createInitialState());
    state = finish(state, "2026-09-25T12:01:00.000Z", { stage: "task" });
    const value = summary(state, "2026-09-25T12:02:00Z");
    expect(value).toMatchObject({ activeDays: 1, currentStreak: 1 });
    expect(value.recent).toHaveLength(2);
    expect(value.weeklyDays.find((day) => day.isToday)).toMatchObject({
      count: 2,
      practicePasses: 1,
      taskPasses: 1,
      active: true,
    });
  });

  test("a repeated result callback does not create another event", () => {
    const state = finish(createInitialState());
    const replay = reduce(state, {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      stage: "practice",
      runId: TODAY,
      occurredAt: TODAY,
      result: { verified: true },
    });
    expect(replay).toBe(state);
    expect(summary(replay).recent).toHaveLength(1);
  });

  test("wrong run ownership cannot record activity", () => {
    const state = { ...createInitialState(), currentStage: "practice" };
    const started = reduce(state, {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "practice",
      runId: "current",
    });
    const stale = reduce(started, {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      stage: "practice",
      runId: "old",
      occurredAt: TODAY,
      result: { verified: true },
    });
    expect(stale).toBe(started);
    expect(summary(stale).activeDays).toBe(0);
  });

  test("task completions and replays have distinct truthful activity labels", () => {
    let state = finish(createInitialState(), TODAY, { stage: "task" });
    state = reduce(state, {
      type: ACTIONS.LEVEL_PASSED,
      levelId: 1,
      stage: "task",
      runId: TODAY,
      result: { verified: true, passedAt: TODAY, passingCode: "print(53456)" },
    });
    state = finish(state, "2026-09-26T12:00:00.000Z", { stage: "task" });
    expect(
      summary(state, "2026-09-26T13:00:00Z").recent.map((event) => event.kind),
    ).toEqual(["revisited", "completed"]);
    expect(state.xp).toBe(getLevel(1).reward.xp);
  });

  test("yesterday remains current until a full calendar day is missed", () => {
    let state = finish(createInitialState(), "2026-09-23T12:00:00Z");
    state = finish(state, "2026-09-24T12:00:00Z");
    expect(summary(state)).toMatchObject({
      currentStreak: 2,
      bestStreak: 2,
      qualifyingToday: false,
    });
    expect(summary(state, "2026-09-26T00:00:00Z")).toMatchObject({
      currentStreak: 0,
      bestStreak: 2,
    });
  });

  test("a gap breaks the current streak without removing the best", () => {
    let state = finish(createInitialState(), "2026-09-20T12:00:00Z");
    state = finish(state, "2026-09-21T12:00:00Z");
    state = finish(state, TODAY);
    expect(summary(state)).toMatchObject({
      currentStreak: 1,
      bestStreak: 2,
      activeDays: 3,
    });
  });

  test("local midnight determines the recorded day rather than UTC midnight", () => {
    const state = finish(createInitialState(), "2026-09-24T21:00:00Z", {
      offsetMinutes: 240,
    });
    expect(summary(state, "2026-09-24T22:00:00Z", 240)).toMatchObject({
      today: "2026-09-25",
      qualifyingToday: true,
    });
    expect(state.activity.recent[0].localDate).toBe("2026-09-25");
  });

  test.each([
    [
      "2024-02-28T12:00:00Z",
      "2024-02-29T12:00:00Z",
      "2024-03-01T12:00:00Z",
      0,
      0,
      0,
    ],
    [
      "2026-03-07T17:00:00Z",
      "2026-03-08T16:00:00Z",
      "2026-03-09T16:00:00Z",
      -300,
      -240,
      -240,
    ],
    [
      "2026-10-31T16:00:00Z",
      "2026-11-01T17:00:00Z",
      "2026-11-02T17:00:00Z",
      -240,
      -300,
      -300,
    ],
  ])(
    "calendar arithmetic handles leap and DST boundaries (%s)",
    (first, second, third, offset1, offset2, offset3) => {
      let state = finish(createInitialState(), first, {
        offsetMinutes: offset1,
      });
      state = finish(state, second, { offsetMinutes: offset2 });
      state = finish(state, third, { offsetMinutes: offset3 });
      expect(summary(state, third, offset3).currentStreak).toBe(3);
    },
  );

  test("future observations and an invalid current clock cannot claim activity", () => {
    const state = finish(createInitialState(), "2099-09-25T12:00:00Z");
    expect(summary(state)).toMatchObject({
      currentStreak: 0,
      bestStreak: 0,
      activeDays: 0,
      clockWarning: true,
    });
    expect(summary(state).recent).toEqual([]);
    expect(summary(state, "invalid clock")).toMatchObject({
      today: null,
      currentStreak: 0,
      clockWarning: true,
    });
  });

  test("malformed timestamps do not qualify a run", () => {
    for (const occurredAt of [
      "not a date",
      "2026-02-30T12:00:00Z",
      "2026-09-25",
      null,
    ]) {
      expect(summary(finish(createInitialState(), occurredAt)).activeDays).toBe(
        0,
      );
    }
  });

  test("a clock rollback does not display future success counts for today", () => {
    let state = finish(createInitialState());
    state = finish(state, "2026-09-25T13:00:00Z");
    const value = summary(state);
    expect(value.clockWarning).toBe(true);
    expect(value.currentStreak).toBe(1);
    expect(value.weeklyDays.find((day) => day.isToday).count).toBe(1);
    expect(value.recent).toHaveLength(1);
  });

  test("weekly and heatmap cells include empty days and mark future days", () => {
    const state = finish(createInitialState());
    const value = summary(state);
    expect(value.weeklyDays.map((day) => day.date)).toEqual([
      "2026-09-21",
      "2026-09-22",
      "2026-09-23",
      "2026-09-24",
      "2026-09-25",
      "2026-09-26",
      "2026-09-27",
    ]);
    expect(value.heatmap[0].date).toBe("2026-07-06");
    expect(value.heatmap.at(-1)).toMatchObject({
      date: "2026-09-27",
      isFuture: true,
      active: false,
      count: 0,
    });
  });

  test("history stays bounded while long streaks and lifetime best survive compaction", () => {
    let state = createInitialState();
    const first = Date.parse("2024-01-01T12:00:00Z");
    for (let day = 0; day < 420; day += 1)
      state = finish(state, new Date(first + day * 86400000).toISOString());
    const now = new Date(first + 419 * 86400000).toISOString();
    expect(state.activity.recent.length).toBeLessThanOrEqual(200);
    expect(state.activity.days.length).toBeLessThanOrEqual(400);
    expect(summary(state, now)).toMatchObject({
      currentStreak: 420,
      bestStreak: 420,
      activeDays: 420,
    });
    expect(
      summary(repairProgress(serializeProgress(state)), now),
    ).toMatchObject({ currentStreak: 420, bestStreak: 420, activeDays: 420 });
  });

  test("out-of-order local days within retained history bridge a real gap", () => {
    let state = finish(createInitialState(), "2026-09-23T12:00:00Z");
    state = finish(state, TODAY);
    state = finish(state, "2026-09-24T12:00:00Z");
    expect(summary(state)).toMatchObject({
      currentStreak: 3,
      bestStreak: 3,
      activeDays: 3,
    });
  });

  test("a compacted best streak survives a later gap and cannot count after a clock rollback", () => {
    let state = createInitialState();
    const first = Date.parse("2024-01-01T12:00:00Z");
    for (let day = 0; day < 405; day += 1) {
      state = finish(state, new Date(first + day * 86400000).toISOString());
    }
    const afterGap = new Date(first + 410 * 86400000).toISOString();
    state = finish(state, afterGap);
    expect(summary(state, afterGap)).toMatchObject({
      currentStreak: 1,
      bestStreak: 405,
      activeDays: 406,
    });
    expect(summary(state, "2023-12-31T12:00:00Z")).toMatchObject({
      currentStreak: 0,
      bestStreak: 0,
      activeDays: 0,
      clockWarning: true,
    });
  });

  test("day labels are preserved when the local timezone changes", () => {
    let state = finish(createInitialState(), "2026-09-24T21:00:00Z", {
      offsetMinutes: 240,
    });
    state = finish(state, "2026-09-25T13:00:00Z", { offsetMinutes: -420 });
    expect(summary(state, "2026-09-25T14:00:00Z", -420)).toMatchObject({
      activeDays: 1,
      currentStreak: 1,
    });
    const reloaded = repairProgress(serializeProgress(state));
    expect(reloaded.activity.days[0]).toMatchObject({
      date: "2026-09-25",
      firstOffsetMinutes: 240,
      lastOffsetMinutes: -420,
    });
  });
});

describe("activity persistence compatibility", () => {
  test("schema-4 work and explicit pages survive with empty unbackfilled history", () => {
    const old = {
      ...createInitialState(),
      currentPage: "notes",
      completed: {
        1: {
          passingCode: "print(53456)",
          passedAt: TODAY,
          projectRevision: null,
        },
      },
      drafts: { 1: { code: "# saved", updatedAt: TODAY } },
      attempts: { 1: 8 },
    };
    delete old.activity;
    const saved = storage({ [PROGRESS_STORAGE_KEY]: JSON.stringify(old) });
    const state = loadProgress(saved);
    expect(state.currentPage).toBe("notes");
    expect(state.drafts[1].code).toBe("# saved");
    expect(state.completed[1].passingCode).toBe("print(53456)");
    expect(summary(state).hasHistory).toBe(false);
    expect(saved.getItem(LEGACY_BACKUP_STORAGE_KEY)).toBeNull();
  });

  test("legacy raw backups and reward provenance survive without invented activity", () => {
    const raw = JSON.stringify({
      schemaVersion: 3,
      xp: 90,
      completed: { 17: { passingCode: "print('pass')", passedAt: TODAY } },
    });
    const saved = storage({ [PROGRESS_STORAGE_KEY]: raw });
    const state = loadProgress(saved);
    expect(summary(state).activeDays).toBe(0);
    expect(state.legacyRewards.xp).toBe(90);
    expect(saved.getItem(LEGACY_BACKUP_STORAGE_KEY)).toBe(raw);
    saveProgress(saved, finish(state));
    expect(saved.getItem(LEGACY_BACKUP_STORAGE_KEY)).toBe(raw);
    expect(summary(loadProgress(saved)).activeDays).toBe(1);
  });

  test("export retains activity after storage failure", () => {
    const state = finish(createInitialState());
    expect(
      saveProgress(
        {
          getItem: () => null,
          setItem: () => {
            throw new Error("quota");
          },
        },
        state,
      ).ok,
    ).toBe(false);
    expect(summary(repairProgress(serializeProgress(state))).activeDays).toBe(
      1,
    );
  });

  test("malformed history is repaired without inventing qualifying days", () => {
    const state = repairProgress({
      ...createInitialState(),
      activity: {
        version: 1,
        recent: [null, { occurredAt: "yesterday" }],
        days: [{ date: "2026-02-30", practicePasses: 5 }],
        earlier: { activeDays: 900, bestStreak: 1000 },
      },
    });
    expect(summary(state)).toMatchObject({
      currentStreak: 0,
      bestStreak: 0,
      activeDays: 0,
    });
  });

  test("duplicate saved dates and event identities cannot multiply history", () => {
    const state = finish(createInitialState());
    const duplicate = repairProgress({
      ...state,
      activity: {
        ...state.activity,
        days: [...state.activity.days, ...state.activity.days],
        recent: [...state.activity.recent, ...state.activity.recent],
      },
    });
    expect(summary(duplicate)).toMatchObject({
      activeDays: 1,
      currentStreak: 1,
    });
    expect(summary(duplicate).recent).toHaveLength(1);
  });

  test("reset clears current activity but retains legacy history and imported rewards", () => {
    const legacy = {
      xp: 90,
      badges: ["legacy"],
      sourceCurriculumVersion: "legacy-100",
    };
    const state = finish({ ...createInitialState(), legacyRewards: legacy });
    const resetDraft = reduce(state, {
      type: ACTIONS.RESET_DRAFT,
      levelId: 1,
      stage: "practice",
      confirmed: true,
      updatedAt: TODAY,
    });
    expect(summary(resetDraft).activeDays).toBe(1);
    const resetAll = reduce(state, { type: ACTIONS.RESET_ALL });
    expect(summary(resetAll).hasHistory).toBe(false);
    expect(resetAll.legacyRewards).toBe(legacy);
    expect(resetAll.currentPage).toBe("home");
  });
});
