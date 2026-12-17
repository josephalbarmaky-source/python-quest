import { levels, getLevel } from "../curriculum/index.js";
import { createDefaultState } from "../persistence/defaults.js";
import { LEGACY_LESSONS } from "../persistence/legacy-catalog.js";
import {
  PROGRESS_STORAGE_KEY,
  saveProgress,
} from "../persistence/progress-store.js";
import { fixtures } from "../../tests/fixtures/v3/index.js";
import { ACTIONS, reduce } from "../state/reducer.js";

export const WALKTHROUGH_NAMES = Object.freeze([
  "fresh",
  "activity",
  "numeric",
  "decisions",
  "loops",
  "project",
  "legacy-partial",
  "legacy-complete",
  "completion-gap",
]);
const SEED_TIME = "2026-09-24T12:00:00.000Z";

function completion(level, code) {
  return {
    passedAt: SEED_TIME,
    attemptsAtPass: 1,
    hintsUsed: 0,
    xpAwarded: level.reward.xp,
    passingCode: code,
    projectRevision: ["project", "final"].includes(level.kind) ? 1 : null,
  };
}

function sampleLegacy(complete) {
  const included = LEGACY_LESSONS.filter(
    ({ id }) => complete || id <= 18 || id === 85,
  );
  const completed = Object.fromEntries(
    included.map((level) => [
      level.id,
      completion(
        level,
        level.id === 17
          ? 'score = int(input("Score: "))\nif score < 5:\n    print("low")\nelif score < 10:\n    print("middle")\nelse:\n    print("high")'
          : `# Synthetic archived solution for previous mission ${level.id}\nprint("QA sample")`,
      ),
    ]),
  );
  return {
    schemaVersion: 3,
    onboardingComplete: true,
    currentLevelId: complete ? 100 : 86,
    highestUnlockedLevelId: complete ? 100 : 86,
    completed,
    drafts: {
      86: {
        code: "# QA sample: unfinished previous-course project",
        updatedAt: SEED_TIME,
        baseSnapshot: { levelId: 85, revision: 1 },
      },
    },
    notes: {
      86: {
        text: "QA sample note: keep my earlier project work.",
        updatedAt: SEED_TIME,
      },
    },
    projectSnapshots: {
      85: { code: completed[85].passingCode, revision: 1, savedAt: SEED_TIME },
    },
    xp: included.reduce((sum, level) => sum + level.reward.xp, 0),
    badges: included.map((level) => level.reward.badgeId).filter(Boolean),
    settings: { motion: "reduced", fontScale: "normal", theme: "dark" },
    qaProvenance: {
      synthetic: true,
      purpose: "isolated migration walkthrough",
    },
  };
}

function targetFor(name) {
  if (name === "numeric") return getLevel("expressions/restaurant");
  const prefix = {
    decisions: "decisions/",
    loops: "while-loops/",
    project: "project/",
  }[name];
  const target = levels.find((level) => level.key.startsWith(prefix));
  if (!target)
    throw new Error(
      `The ${name} walkthrough requires its authored curriculum unit`,
    );
  return target;
}

function sampleState(name) {
  const state = createDefaultState();
  state.migration = {
    source: "qa-walkthrough",
    scenario: name,
    synthetic: true,
    seededAt: SEED_TIME,
  };
  if (name === "fresh") return state;
  const target = name === "completion-gap" ? getLevel(3) : targetFor(name);
  const selected =
    name === "completion-gap"
      ? [target]
      : levels.filter((level) => level.id < target.id);
  const byKey = new Map(fixtures.map((fixture) => [fixture.key, fixture]));
  state.completed = Object.fromEntries(
    selected.map((level) => {
      const fixture = byKey.get(level.key);
      if (!fixture?.reference)
        throw new Error(
          `Missing walkthrough prerequisite fixture ${level.key}`,
        );
      return [level.id, completion(level, fixture.reference)];
    }),
  );
  state.onboardingComplete = true;
  state.currentLevelId = target.id;
  state.currentStage = "task";
  return state;
}

function sampleActivityState(now) {
  let state = reduce(createDefaultState(), {
    type: ACTIONS.ONBOARDING_COMPLETED,
  });
  state.migration = {
    source: "qa-walkthrough",
    scenario: "activity",
    synthetic: true,
    seededAt: now.toISOString(),
  };
  const byKey = new Map(fixtures.map((fixture) => [fixture.key, fixture]));
  let runSequence = 0;
  let completed = 0;
  function pass(levelId, stage, occurredAt) {
    const level = getLevel(levelId);
    const fixture = byKey.get(level.key);
    const code = stage === "practice" ? fixture.practice : fixture.reference;
    const runId = `synthetic-activity-${++runSequence}`;
    const result = {
      verified: true,
      status: "passed",
      passingCode: code,
      passedAt: occurredAt,
    };
    for (const action of [
      { type: ACTIONS.SELECT_LEVEL, levelId, updatedAt: occurredAt },
      { type: ACTIONS.SELECT_STAGE, stage },
      {
        type: ACTIONS.DRAFT_CHANGED,
        levelId,
        stage,
        code,
        updatedAt: occurredAt,
      },
      { type: ACTIONS.RUN_STARTED, levelId, stage, runId },
      {
        type: ACTIONS.RUN_FINISHED,
        levelId,
        stage,
        runId,
        occurredAt,
        result,
      },
      ...(stage === "task"
        ? [{ type: ACTIONS.LEVEL_PASSED, levelId, stage, runId, result }]
        : []),
    ])
      state = reduce(state, action);
  }

  // Seed the exact twelve calendar weeks shown by the activity heatmap. Local
  // date arithmetic survives DST; today's events never postdate the QA clock.
  const weekday = (now.getDay() + 6) % 7;
  for (let daysAgo = 77 + weekday; daysAgo >= 0; daysAgo -= 1) {
    const recentWeek = daysAgo <= 6;
    if (!recentWeek && (daysAgo === 7 || ![0, 2, 3, 5].includes(daysAgo % 7)))
      continue;
    const at = new Date(now);
    if (daysAgo) {
      at.setHours(12, 0, 0, 0);
      at.setDate(at.getDate() - daysAgo);
    }
    const occurredAt = at.toISOString();
    for (let repeat = 0; repeat <= daysAgo % 3; repeat += 1) {
      const practiced = 1 + ((daysAgo + repeat) % Math.max(1, completed));
      pass(practiced, "practice", occurredAt);
    }
    if (completed < 24) {
      pass(++completed, "task", occurredAt);
    } else if (daysAgo % 4 === 0) {
      pass(1 + (daysAgo % completed), "task", occurredAt);
    }
  }
  state = reduce(state, {
    type: ACTIONS.SELECT_LEVEL,
    levelId: 25,
    updatedAt: now.toISOString(),
  });
  state = reduce(state, { type: ACTIONS.SELECT_STAGE, stage: "learn" });
  return reduce(state, { type: ACTIONS.SELECT_PAGE, page: "home" });
}

export function prepareWalkthrough(name, window, { now = new Date() } = {}) {
  if (!import.meta.env.DEV)
    throw new Error("Walkthroughs are available only in development");
  if (!WALKTHROUGH_NAMES.includes(name))
    throw new Error(`Unknown walkthrough ${name}`);
  const session = window.sessionStorage;
  const prefix = `trailcraft:qa:walkthrough:${name}:`;
  const storage = {
    getItem: (key) => session.getItem(prefix + key),
    setItem: (key, value) => session.setItem(prefix + key, value),
    removeItem: (key) => session.removeItem(prefix + key),
    walkthrough: Object.freeze({
      name,
      synthetic: true,
      storage: "sessionStorage",
    }),
  };
  const marker = `${prefix}seeded`;
  if (session.getItem(marker) !== null) return storage;
  if (name.startsWith("legacy-")) {
    storage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify(sampleLegacy(name === "legacy-complete")),
    );
  } else {
    const result = saveProgress(
      storage,
      name === "activity"
        ? sampleActivityState(new Date(now))
        : sampleState(name),
    );
    if (!result.ok) throw result.error;
  }
  session.setItem(
    marker,
    JSON.stringify({
      name,
      synthetic: true,
      seededAt: name === "activity" ? new Date(now).toISOString() : SEED_TIME,
    }),
  );
  return storage;
}
