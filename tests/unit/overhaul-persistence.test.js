import { describe, expect, test } from "vitest";

import { levels, getLevel } from "../../src/curriculum/index.js";
import * as defaults from "../../src/persistence/defaults.js";
import * as persistence from "../../src/persistence/progress-store.js";
import * as legacyMap from "../../src/persistence/legacy-map.js";
import {
  ACTIONS,
  createInitialState,
  reduce,
} from "../../src/state/reducer.js";
import {
  selectCanNavigateTo,
  selectMastery,
} from "../../src/state/selectors.js";

const TIME = "2026-09-24T10:00:00.000Z";
function memoryStorage(raw = null) {
  const items = new Map(
    raw === null ? [] : [[persistence.PROGRESS_STORAGE_KEY, raw]],
  );
  return {
    items,
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
  };
}
function completion(overrides = {}) {
  return {
    passedAt: TIME,
    attemptsAtPass: 2,
    hintsUsed: 1,
    passingCode: "print('saved')\n",
    projectRevision: null,
    xpAwarded: 10,
    ...overrides,
  };
}
function legacy(overrides = {}) {
  return {
    schemaVersion: 3,
    onboardingComplete: true,
    currentLevelId: 86,
    highestUnlockedLevelId: 86,
    completed: { 1: completion(), 85: completion({ projectRevision: 2 }) },
    notes: {
      1: { text: "Remember this", updatedAt: TIME },
      86: { text: "Project note", updatedAt: TIME },
    },
    drafts: {
      86: {
        code: "# unfinished old project",
        updatedAt: TIME,
        baseSnapshot: { levelId: 85, revision: 2 },
      },
    },
    projectSnapshots: {
      85: { code: "# old working project", revision: 2, savedAt: TIME },
    },
    xp: 930,
    badges: ["First Signal", "Object Builder"],
    ...overrides,
  };
}
function taskState() {
  return { ...createInitialState(), currentStage: "task" };
}

describe("curriculum-independent persistence and recovery", () => {
  test("starts with separate stage records and independent schema and curriculum versions", () => {
    expect(createInitialState()).toMatchObject({
      currentPage: "home",
      currentStage: "learn",
      practiceDrafts: {},
      practiceAttempts: {},
      learningRuns: {},
      archive: null,
    });
    expect(defaults.SCHEMA_VERSION).toBeGreaterThan(3);
    expect(createInitialState().curriculumVersion).toBeDefined();
  });

  test("backs up the byte-for-byte original before any migrated save", () => {
    const raw = JSON.stringify(legacy(), null, 2);
    const storage = memoryStorage(raw);
    const loaded = persistence.loadProgress(storage, levels);
    expect(
      [...storage.items.entries()].some(
        ([key, value]) =>
          key !== persistence.PROGRESS_STORAGE_KEY && value === raw,
      ),
    ).toBe(true);
    expect(loaded.migration.backupKey).toBeTruthy();
    expect(persistence.saveProgress(storage, loaded)).toEqual({ ok: true });
    expect(storage.getItem(loaded.migration.backupKey)).toBe(raw);
  });

  test("preserves incompatible work and reward provenance in a readable archive", () => {
    const loaded = persistence.loadProgress(
      memoryStorage(JSON.stringify(legacy())),
      levels,
    );
    expect(loaded.xp).toBe(930);
    expect(loaded.legacyRewards).toMatchObject({
      xp: 930,
      badges: ["First Signal", "Object Builder"],
      sourceCurriculumVersion: "legacy-100",
    });
    expect(
      loaded.archive.lessons.find((lesson) => lesson.legacyLevelId === 86),
    ).toMatchObject({
      title: "Project: Build QuestPack",
      note: { text: "Project note" },
      draft: { code: "# unfinished old project" },
    });
    expect(
      loaded.archive.lessons.find((lesson) => lesson.legacyLevelId === 85),
    ).toMatchObject({
      completion: { passingCode: "print('saved')\n" },
      projectSnapshot: { code: "# old working project", revision: 2 },
    });
    expect(loaded.completed[1]).toBeUndefined();
  });

  test("does not overwrite a legacy save when backup fails, and retries safely", () => {
    const raw = JSON.stringify(legacy());
    const storage = memoryStorage(raw);
    const write = storage.setItem;
    let fail = true;
    storage.setItem = (key, value) => {
      if (fail && key !== persistence.PROGRESS_STORAGE_KEY)
        throw new Error("quota");
      write(key, value);
    };
    const loaded = persistence.loadProgress(storage, levels);
    expect(loaded.persistence.status).toBe("backup-failed");
    expect(persistence.saveProgress(storage, loaded).ok).toBe(false);
    expect(storage.getItem(persistence.PROGRESS_STORAGE_KEY)).toBe(raw);
    fail = false;
    expect(persistence.saveProgress(storage, loaded)).toEqual({ ok: true });
    const reloaded = persistence.loadProgress(storage, levels);
    expect(reloaded.xp).toBe(930);
    expect(reloaded.archive.lessons).toEqual(loaded.archive.lessons);
  });

  test("retains different originals without replacing an earlier backup", () => {
    const storage = memoryStorage(JSON.stringify(legacy({ xp: 20 })));
    const first = persistence.loadProgress(storage, levels);
    const original = storage.getItem(first.migration.backupKey);
    storage.setItem(
      persistence.PROGRESS_STORAGE_KEY,
      JSON.stringify(legacy({ xp: 40 })),
    );
    const second = persistence.loadProgress(storage, levels);
    expect(second.migration.backupKey).not.toBe(first.migration.backupKey);
    expect(storage.getItem(first.migration.backupKey)).toBe(original);
    expect(storage.getItem(second.migration.backupKey)).toContain('"xp":40');
  });

  test("refuses a silent backup write failure and protects originals even when save is called directly", () => {
    const raw = JSON.stringify(legacy());
    const storage = memoryStorage(raw);
    const write = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === persistence.PROGRESS_STORAGE_KEY) write(key, value);
    };
    expect(persistence.saveProgress(storage, createInitialState()).ok).toBe(
      false,
    );
    expect(storage.getItem(persistence.PROGRESS_STORAGE_KEY)).toBe(raw);
  });

  test("an unreadable existing save cannot be replaced by a fallback state", () => {
    let writes = 0;
    const storage = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        writes += 1;
      },
    };
    const state = persistence.loadProgress(storage, levels);
    expect(state.persistence.status).toBe("read-failed");
    expect(persistence.saveProgress(storage, state).ok).toBe(false);
    expect(writes).toBe(0);
  });

  test("backs up malformed and future-version originals before a fallback may save", () => {
    for (const raw of [
      "{broken",
      JSON.stringify({ schemaVersion: 999, valuable: "future work" }),
    ]) {
      const storage = memoryStorage(raw);
      const state = persistence.loadProgress(storage, levels);
      expect(storage.getItem(state.migration.backupKey)).toBe(raw);
      expect(persistence.saveProgress(storage, state).ok).toBe(true);
      expect(storage.getItem(state.migration.backupKey)).toBe(raw);
    }
  });

  test("a fully completed old course keeps all 100 solutions and lifetime rewards", () => {
    const completed = Object.fromEntries(
      Array.from({ length: 100 }, (_, index) => [
        index + 1,
        completion({ passingCode: `# solution ${index + 1}` }),
      ]),
    );
    const state = persistence.loadProgress(
      memoryStorage(
        JSON.stringify(legacy({ currentLevelId: 100, completed, xp: 1400 })),
      ),
      levels,
    );
    expect(
      state.archive.lessons.filter((lesson) => lesson.completion),
    ).toHaveLength(100);
    expect(state.xp).toBe(1400);
    expect(state.completed[1]).toBeUndefined();
    expect(Object.keys(state.completed)).toHaveLength(8);
    expect(state.highestUnlockedLevelId).toBe(1);
  });

  test("transfers only reviewed equivalents with provenance and never awards their tokens again", () => {
    const storage = memoryStorage(
      JSON.stringify(legacy({ completed: { 17: completion() }, xp: 10 })),
    );
    const imported = persistence.loadProgress(storage, levels);
    const destination = getLevel("decisions/three-categories");
    expect(imported.completed[destination.id]).toMatchObject({
      xpAwarded: 0,
      importedFrom: { curriculumVersion: "legacy-100", levelId: 17 },
    });
    expect(selectCanNavigateTo(imported, destination.id)).toBe(true);
    expect(selectCanNavigateTo(imported, destination.id + 1)).toBe(false);
    const replay = reduce(
      {
        ...imported,
        runtime: createInitialState().runtime,
        currentLevelId: destination.id,
        currentStage: "task",
      },
      {
        type: ACTIONS.LEVEL_PASSED,
        levelId: destination.id,
        stage: "task",
        result: { verified: true, passingCode: "# revised", passedAt: TIME },
      },
    );
    expect(replay.xp).toBe(10);
    expect(persistence.saveProgress(storage, replay).ok).toBe(true);
    expect(persistence.loadProgress(storage, levels).xp).toBe(10);
  });

  test("all old numeric routes have an explicit destination independent of completion transfer", () => {
    expect(Object.keys(legacyMap.LEGACY_ROUTE_MAP)).toHaveLength(100);
    for (let id = 1; id <= 100; id += 1) {
      expect(Object.hasOwn(legacyMap.LEGACY_ROUTE_MAP, id)).toBe(true);
      const key = legacyMap.LEGACY_ROUTE_MAP[id];
      if (key !== null) expect(getLevel(key).key).toBe(key);
    }
    expect(legacyMap.LEGACY_ROUTE_MAP[1]).toBeNull();
    expect(legacyMap.LEGACY_ROUTE_MAP[17]).toBe("decisions/three-categories");
    expect(legacyMap.LEGACY_COMPLETION_EQUIVALENCES[17]).toBe(
      "decisions/three-categories",
    );
  });

  test.each([
    [25, "lists/literal"],
    [26, "lists/length"],
    [43, "functions/first-function"],
    [68, "modules/mean"],
    [75, "classes/initializer"],
    [78, "classes/two-attributes"],
    [79, "classes/method"],
  ])(
    "transfers reviewed legacy mission %i without bypassing new gaps",
    (legacyId, key) => {
      const imported = persistence.loadProgress(
        memoryStorage(
          JSON.stringify(
            legacy({ completed: { [legacyId]: completion() }, xp: 10 }),
          ),
        ),
        levels,
      );
      const lesson = getLevel(key);
      expect(imported.completed[lesson.id]).toMatchObject({
        xpAwarded: 0,
        importedFrom: { levelId: legacyId },
      });
      expect(legacyMap.LEGACY_ROUTE_MAP[legacyId]).toBe(key);
      expect(imported.xp).toBe(10);
      expect(imported.highestUnlockedLevelId).toBe(1);
      expect(selectCanNavigateTo(imported, lesson.id + 1)).toBe(false);
    },
  );

  test("older schemas retain their own provenance without invented 100-course titles or rewards", () => {
    const raw = legacy({
      schemaVersion: 2,
      xp: undefined,
      completed: { 17: completion({ xpAwarded: 77 }) },
    });
    const state = persistence.loadProgress(
      memoryStorage(JSON.stringify(raw)),
      levels,
    );
    expect(state.archive).toMatchObject({
      sourceSchemaVersion: 2,
      sourceCurriculumVersion: "legacy-schema-2",
    });
    expect(state.archive.lessons[16]).toMatchObject({
      title: "Previous lesson 17",
      brief: "",
      completion: { xpAwarded: 77 },
    });
    expect(state.xp).toBe(77);
    expect(state.completed).toEqual({});
    expect(state.legacyRewards.sourceCurriculumVersion).toBe("legacy-schema-2");
  });

  test("stable lesson keys survive reordering independently of display numbers", () => {
    const first = getLevel(1);
    const second = getLevel(2);
    const reordered = [
      { ...second, id: 1 },
      { ...first, id: 2 },
    ];
    const state = persistence.repairProgress(
      {
        ...taskState(),
        currentLessonKey: first.key,
        completed: { [first.key]: completion() },
        notes: {
          [first.key]: { text: "Keep with first identity", updatedAt: TIME },
        },
      },
      reordered,
    );
    expect(state.currentLevelId).toBe(2);
    expect(state.completed[2].passingCode).toBe("print('saved')\n");
    expect(state.notes[2].text).toBe("Keep with first identity");
    expect(state.completed[1]).toBeUndefined();
  });

  test("restores project lineage from a stable upstream key", () => {
    const base = {
      ...getLevel(1),
      key: "project/base",
      kind: "project",
      prerequisites: [],
    };
    const next = {
      ...getLevel(2),
      key: "project/next",
      kind: "project",
      prerequisites: [base.key],
      challenge: {
        ...getLevel(2).challenge,
        starter: {
          kind: "carry-forward",
          fromLevelId: 1,
          append: "# next",
          code: "",
        },
      },
    };
    const state = persistence.repairProgress(
      {
        ...taskState(),
        completed: { [base.key]: completion({ projectRevision: 2 }) },
        drafts: {
          [next.key]: {
            code: "# my next draft",
            updatedAt: TIME,
            baseSnapshot: { lessonKey: base.key, revision: 1 },
          },
        },
      },
      [base, next],
    );
    expect(state.drafts[2].baseSnapshot).toEqual({ levelId: 1, revision: 1 });
  });

  test("saves current project lineage by stable key and preserves its older revision on reload", () => {
    const state = {
      ...taskState(),
      currentLevelId: 153,
      completed: { 153: completion({ projectRevision: 2 }) },
      drafts: {
        154: {
          code: "# independent project draft",
          updatedAt: TIME,
          baseSnapshot: { levelId: 153, revision: 1 },
        },
      },
    };
    const storage = memoryStorage();
    expect(persistence.saveProgress(storage, state).ok).toBe(true);
    const serialized = JSON.parse(
      storage.getItem(persistence.PROGRESS_STORAGE_KEY),
    );
    expect(serialized.drafts[getLevel(154).key].baseSnapshot).toEqual({
      lessonKey: getLevel(153).key,
      revision: 1,
    });
    expect(
      persistence.loadProgress(storage, levels).drafts[154].baseSnapshot,
    ).toEqual({ levelId: 153, revision: 1 });
  });

  test("rejects unreviewed imported completion claims instead of granting access", () => {
    const state = persistence.repairProgress(
      {
        ...taskState(),
        completed: {
          2: completion({
            importedFrom: { curriculumVersion: "legacy-100", levelId: 17 },
          }),
        },
      },
      levels,
    );
    expect(state.completed[2]).toBeUndefined();
    expect(selectCanNavigateTo(state, 2)).toBe(false);
  });

  test("repairs malformed current archives to bounded readable records", () => {
    const state = persistence.repairProgress(
      {
        ...taskState(),
        archive: {
          sourceSchemaVersion: 3,
          sourceCurriculumVersion: "legacy-100",
          lessons: [
            null,
            {
              legacyLevelId: 1,
              title: { broken: true },
              note: { text: "kept", updatedAt: TIME },
              draft: { code: "x".repeat(21 * 1024) },
            },
            { legacyLevelId: 999, note: { text: "invalid id" } },
          ],
        },
      },
      levels,
    );
    expect(state.archive.lessons).toHaveLength(100);
    expect(state.archive.lessons[0]).toMatchObject({
      title: "Show Your First Text",
      note: { text: "kept" },
      draft: null,
    });
  });

  test("repeated migration and reload do not add rewards or duplicate archive entries", () => {
    const raw = JSON.stringify(legacy());
    const storage = memoryStorage(raw);
    const first = persistence.loadProgress(storage, levels);
    expect(persistence.loadProgress(storage, levels)).toEqual(first);
    persistence.saveProgress(storage, first);
    const second = persistence.loadProgress(storage, levels);
    persistence.saveProgress(storage, second);
    expect(persistence.loadProgress(storage, levels)).toEqual(second);
    expect(second.xp).toBe(930);
    expect(
      new Set(second.archive.lessons.map((lesson) => lesson.legacyLevelId))
        .size,
    ).toBe(second.archive.lessons.length);
  });

  test("serializes lesson records using stable keys and restores both drafts", () => {
    const state = {
      ...taskState(),
      drafts: { 1: { code: "# task", updatedAt: TIME, baseSnapshot: null } },
      practiceDrafts: {
        1: { code: "# practice", updatedAt: TIME, baseSnapshot: null },
      },
      practiceAttempts: { 1: 3 },
      learningRuns: { 1: 2 },
      attempts: { 1: 1 },
    };
    const storage = memoryStorage();
    persistence.saveProgress(storage, state);
    const saved = JSON.parse(storage.getItem(persistence.PROGRESS_STORAGE_KEY));
    expect(Object.keys(saved.drafts)).toEqual([getLevel(1).key]);
    expect(saved.currentLessonKey).toBe(getLevel(1).key);
    expect(saved).not.toHaveProperty("runtime");
    expect(persistence.loadProgress(storage, levels)).toMatchObject({
      drafts: state.drafts,
      practiceDrafts: state.practiceDrafts,
      attempts: { 1: 1 },
      practiceAttempts: { 1: 3 },
      learningRuns: { 1: 2 },
    });
  });

  test("exports latest in-memory work even when browser storage refuses saving", () => {
    const state = {
      ...taskState(),
      drafts: {
        1: {
          code: "# unsaved latest edit",
          updatedAt: TIME,
          baseSnapshot: null,
        },
      },
    };
    expect(
      persistence.saveProgress(
        {
          setItem: () => {
            throw new Error("quota");
          },
        },
        state,
      ).ok,
    ).toBe(false);
    expect(typeof persistence.serializeProgress).toBe("function");
    const exported = persistence.serializeProgress(state);
    expect(exported.drafts[getLevel(1).key].code).toBe("# unsaved latest edit");
    expect(exported).not.toHaveProperty("runtime");
  });

  test("preserves later completions across gaps without unlocking missing prerequisites", () => {
    const state = persistence.repairProgress(
      { ...taskState(), completed: { 3: completion() }, currentLevelId: 3 },
      levels,
    );
    expect(state.completed[3]).toBeDefined();
    expect(state.currentLevelId).toBe(3);
    expect(selectCanNavigateTo(state, 1)).toBe(true);
    expect(selectCanNavigateTo(state, 2)).toBe(false);
    expect(selectCanNavigateTo(state, 3)).toBe(true);
    expect(selectCanNavigateTo(state, 4)).toBe(false);
  });
});

describe("lesson stages and correlated runtime state", () => {
  test("resetting current-course work retains previous-course history and imported reward credits", () => {
    const loaded = persistence.loadProgress(
      memoryStorage(
        JSON.stringify(legacy({ completed: { 17: completion() }, xp: 90 })),
      ),
      levels,
    );
    const state = {
      ...loaded,
      runtime: createInitialState().runtime,
      completed: { ...loaded.completed, 1: completion() },
      drafts: {
        1: { code: "# reset me", updatedAt: TIME, baseSnapshot: null },
      },
      xp: 100,
    };
    const reset = reduce(state, { type: ACTIONS.RESET_ALL });
    expect(reset.archive).toBe(state.archive);
    expect(reset.migration).toBe(state.migration);
    expect(reset.legacyRewards).toBe(state.legacyRewards);
    expect(reset.completed[getLevel("decisions/three-categories").id]).toEqual(
      loaded.completed[getLevel("decisions/three-categories").id],
    );
    expect(reset.completed[1]).toBeUndefined();
    expect(reset.drafts).toEqual({});
    expect(reset.xp).toBe(90);
  });
  test("keeps practice and task drafts independent, including resets", () => {
    let state = reduce(taskState(), {
      type: ACTIONS.DRAFT_CHANGED,
      levelId: 1,
      stage: "task",
      code: "# task",
      updatedAt: TIME,
    });
    state = reduce(state, { type: ACTIONS.SELECT_STAGE, stage: "practice" });
    state = reduce(state, {
      type: ACTIONS.DRAFT_CHANGED,
      levelId: 1,
      stage: "practice",
      code: "# practice",
      updatedAt: TIME,
    });
    expect(state.drafts[1].code).toBe("# task");
    expect(state.practiceDrafts[1].code).toBe("# practice");
    const reset = reduce(state, {
      type: ACTIONS.RESET_DRAFT,
      levelId: 1,
      stage: "practice",
      confirmed: true,
      updatedAt: TIME,
    });
    expect(reset.practiceDrafts[1].code).toBe(getLevel(1).practice.starter);
    expect(reset.drafts[1]).toBe(state.drafts[1]);
  });

  test("a stale reset confirmation cannot replace another lesson or stage draft", () => {
    const state = {
      ...taskState(),
      completed: { 1: completion() },
      currentLevelId: 2,
      drafts: { 1: { code: "# keep", updatedAt: TIME, baseSnapshot: null } },
    };
    expect(
      reduce(state, {
        type: ACTIONS.RESET_DRAFT,
        levelId: 1,
        stage: "task",
        confirmed: true,
        updatedAt: TIME,
      }),
    ).toBe(state);
    const practice = { ...state, currentLevelId: 1, currentStage: "practice" };
    expect(
      reduce(practice, {
        type: ACTIONS.RESET_DRAFT,
        levelId: 1,
        stage: "task",
        confirmed: true,
        updatedAt: TIME,
      }),
    ).toBe(practice);
  });

  test("practice and teaching runs never inflate task attempts", () => {
    let state = reduce(createInitialState(), {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "learn",
      runId: "learn-1",
    });
    expect(state.learningRuns).toEqual({ 1: 1 });
    state = reduce(state, {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      stage: "learn",
      runId: "learn-1",
      result: {},
    });
    state = reduce(state, { type: ACTIONS.SELECT_STAGE, stage: "practice" });
    state = reduce(state, {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "practice",
      runId: "practice-1",
    });
    expect(state.practiceAttempts).toEqual({ 1: 1 });
    expect(state.attempts).toEqual({});
    expect(selectMastery(state)).toMatchObject({
      taskRuns: 0,
      practiceRuns: 1,
      learningRuns: 1,
      runs: 2,
    });
  });

  test("only the current task can complete a lesson, and replay never awards twice", () => {
    const result = {
      verified: true,
      passedAt: TIME,
      passingCode: "print('pass')",
    };
    const practice = { ...taskState(), currentStage: "practice" };
    expect(
      reduce(practice, {
        type: ACTIONS.LEVEL_PASSED,
        levelId: 1,
        stage: "practice",
        result,
      }),
    ).toBe(practice);
    expect(
      reduce(practice, {
        type: ACTIONS.LEVEL_PASSED,
        levelId: 1,
        stage: "task",
        result,
      }),
    ).toBe(practice);
    const passed = reduce(taskState(), {
      type: ACTIONS.LEVEL_PASSED,
      levelId: 1,
      stage: "task",
      result,
    });
    const replayed = reduce(passed, {
      type: ACTIONS.LEVEL_PASSED,
      levelId: 1,
      stage: "task",
      result,
    });
    expect(passed.xp).toBe(getLevel(1).reward.xp);
    expect(replayed.xp).toBe(passed.xp);
  });

  test("page changes retain execution, but stage changes invalidate old results", () => {
    const running = reduce(taskState(), {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "task",
      runId: "run-a",
    });
    const browsing = reduce(running, {
      type: ACTIONS.SELECT_PAGE,
      page: "notes",
    });
    expect(browsing.currentPage).toBe("notes");
    expect(browsing.runtime).toBe(running.runtime);
    expect(
      reduce(browsing, { type: ACTIONS.SELECT_STAGE, stage: "practice" }),
    ).toBe(browsing);
    const stopped = reduce(browsing, {
      type: ACTIONS.RUNTIME_STATUS_CHANGED,
      status: "ready",
    });
    const practice = reduce(stopped, {
      type: ACTIONS.SELECT_STAGE,
      stage: "practice",
    });
    const stale = {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      stage: "task",
      runId: "run-a",
      result: { passed: true },
    };
    expect(reduce(practice, stale)).toBe(practice);
    const taskAgain = reduce(practice, {
      type: ACTIONS.SELECT_STAGE,
      stage: "task",
    });
    expect(
      reduce(taskAgain, {
        ...stale,
        type: ACTIONS.LEVEL_PASSED,
        result: { verified: true, passedAt: TIME, passingCode: "old" },
      }),
    ).toBe(taskAgain);
  });

  test("rejects old run ids even on the same lesson and stage", () => {
    const state = reduce(taskState(), {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "task",
      runId: "new",
    });
    expect(
      reduce(state, {
        type: ACTIONS.RUN_PROGRESS,
        levelId: 1,
        stage: "task",
        runId: "old",
        progress: {},
      }),
    ).toBe(state);
    expect(
      reduce(state, {
        type: ACTIONS.RUN_FINISHED,
        levelId: 1,
        stage: "task",
        runId: "old",
        result: {},
      }),
    ).toBe(state);
  });

  test("runner status callbacks preserve the origin required to accept its result", () => {
    const started = reduce(taskState(), {
      type: ACTIONS.RUN_STARTED,
      levelId: 1,
      stage: "task",
      runId: 1,
    });
    const running = reduce(started, {
      type: ACTIONS.RUNTIME_STATUS_CHANGED,
      status: "running",
    });
    expect(running.runtime.origin).toEqual(started.runtime.origin);
    const finished = reduce(running, {
      type: ACTIONS.RUN_FINISHED,
      levelId: 1,
      stage: "task",
      runId: 1,
      result: { passed: true },
    });
    expect(finished.runtime.status).toBe("ready");
    expect(finished.runtime.result).toEqual({ passed: true });
  });

  test("guided hints do not reveal assessed hints and both contribute to real metrics", () => {
    const practicing = { ...createInitialState(), currentStage: "practice" };
    const hinted = reduce(practicing, {
      type: ACTIONS.HINT_REVEALED,
      levelId: 1,
      stage: "practice",
      hintIndex: 1,
    });
    expect(hinted.practiceHints).toEqual({ 1: 2 });
    expect(hinted.revealedHints).toEqual({});
    expect(selectMastery(hinted).hintsUsed).toBe(2);
    const storage = memoryStorage();
    persistence.saveProgress(storage, hinted);
    expect(persistence.loadProgress(storage, levels).practiceHints).toEqual({
      1: 2,
    });
  });
});

describe("bounded storage for the full 160-mission course", () => {
  test("keeps the current mission draft even when it is old and completed", () => {
    const big = "x".repeat(defaults.MAX_CODE_BYTES - 100);
    const drafts = {};
    for (let id = 1; id <= 100; id += 1) {
      drafts[id] = {
        code: big,
        updatedAt: new Date(Date.UTC(2026, 8, 24, 10, 0, id)).toISOString(),
        baseSnapshot: null,
      };
    }
    const storage = memoryStorage();
    persistence.saveProgress(storage, {
      ...defaults.createDefaultState(),
      currentLevelId: 1,
      completed: { 1: completion() },
      drafts,
    });
    const saved = JSON.parse(storage.getItem(persistence.PROGRESS_STORAGE_KEY));
    expect(saved.drafts[getLevel(1).key]).toBeTruthy();
    expect(saved.drafts[getLevel(100).key]).toBeTruthy();
    expect(Object.keys(saved.drafts).length).toBeLessThan(100);
  });

  test("enforces the draft budget, keeping the newest drafts", () => {
    const big = "x".repeat(defaults.MAX_CODE_BYTES - 100);
    const drafts = {};
    for (let id = 1; id <= 100; id += 1) {
      drafts[id] = {
        code: big,
        updatedAt: new Date(Date.UTC(2026, 8, 24, 10, 0, id)).toISOString(),
        baseSnapshot: null,
      };
    }
    const storage = memoryStorage();
    persistence.saveProgress(storage, {
      ...defaults.createDefaultState(),
      drafts,
    });
    const raw = storage.getItem(persistence.PROGRESS_STORAGE_KEY);
    const saved = JSON.parse(raw);
    expect(raw.length).toBeLessThan(
      persistence.DRAFT_STORAGE_BUDGET_BYTES + 100_000,
    );
    expect(Object.keys(saved.drafts).length).toBeLessThan(100);
    expect(saved.drafts[getLevel(100).key]).toBeTruthy();
    expect(saved.drafts[getLevel(1).key]).toBeTruthy();
    expect(saved.drafts[getLevel(100).key]).toBeTruthy();
  });

  test("a realistic fully completed course is far below the quota", () => {
    const state = defaults.createDefaultState();
    for (let id = 1; id <= 160; id += 1) {
      const project = id > 152;
      state.completed[id] = completion(project ? { projectRevision: 1 } : {});
      state.drafts[id] = {
        code: "# draft\nprint('x')\n".repeat(20),
        updatedAt: TIME,
        baseSnapshot: null,
      };
      state.practiceDrafts[id] = {
        code: "# practice\nprint('y')\n".repeat(10),
        updatedAt: TIME,
        baseSnapshot: null,
      };
      state.notes[id] = {
        text: "Remember this idea. ".repeat(10),
        updatedAt: TIME,
      };
      if (project)
        state.projectSnapshots[id] = {
          code: "# project\n".repeat(50),
          revision: 1,
          savedAt: TIME,
        };
    }
    const storage = memoryStorage();
    persistence.saveProgress(storage, state);
    const raw = storage.getItem(persistence.PROGRESS_STORAGE_KEY);
    expect(raw.length).toBeLessThan(1_000_000);
    const restored = persistence.loadProgress(storage, levels);
    expect(restored.completed[160]).toBeTruthy();
    expect(restored.notes[160]).toBeTruthy();
  });
});
