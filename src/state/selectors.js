import { getLevel, levels } from "../curriculum/index.js";
import { canAccessLevel } from "./access.js";
import { TOTAL_LEVELS } from "../persistence/defaults.js";
export { selectActivity } from "./activity.js";

function isLevelId(value) {
  return Number.isInteger(value) && value >= 1 && value <= TOTAL_LEVELS;
}

function completedCount(state) {
  return Object.keys(state.completed).length;
}

export function selectCurrentLevel(state) {
  return getLevel(state.currentLevelId);
}

export function selectCanNavigateTo(state, levelId) {
  return (
    isLevelId(levelId) &&
    canAccessLevel(
      state.completed,
      levels.find((level) => level.id === levelId),
      levels,
    )
  );
}

export function selectProgress(state) {
  const completed = completedCount(state);
  return {
    completed,
    total: TOTAL_LEVELS,
    percent: Math.round((completed / TOTAL_LEVELS) * 100),
    xp: state.xp,
    trailTokens: state.xp,
    badges: [...state.badges],
  };
}

export function selectMastery(state) {
  const sum = (record) =>
    Object.values(record ?? {}).reduce((total, count) => total + count, 0);
  const taskRuns = sum(state.attempts);
  const practiceRuns = sum(state.practiceAttempts);
  const learningRuns = sum(state.learningRuns);
  return {
    completed: completedCount(state),
    attempted: Object.values(state.attempts).filter((count) => count > 0)
      .length,
    attempts: Object.values(state.attempts).reduce(
      (total, count) => total + count,
      0,
    ),
    taskRuns,
    practiceRuns,
    learningRuns,
    runs: taskRuns + practiceRuns + learningRuns,
    hintsUsed: sum(state.revealedHints) + sum(state.practiceHints),
  };
}

export function selectPortfolio(state) {
  return Object.entries(state.projectSnapshots)
    .map(([key, snapshot]) => {
      const levelId = Number(key);
      const level = getLevel(levelId);
      return {
        levelId,
        title: level.title,
        code: snapshot.code,
        revision: snapshot.revision,
        savedAt: snapshot.savedAt,
      };
    })
    .sort((left, right) => left.levelId - right.levelId);
}

export function selectCurrentUnit(state) {
  return selectCurrentLevel(state).unitId;
}

export function selectNextLevel(state) {
  const levelId = state.currentLevelId;
  if (!state.completed[levelId] || levelId >= TOTAL_LEVELS) {
    return null;
  }
  const nextLevelId = levelId + 1;
  return selectCanNavigateTo(state, nextLevelId) ? getLevel(nextLevelId) : null;
}

export function selectNavigation(state) {
  const next = selectNextLevel(state);
  return {
    previous:
      state.currentLevelId > 1 &&
      selectCanNavigateTo(state, state.currentLevelId - 1)
        ? state.currentLevelId - 1
        : null,
    next: next?.id ?? null,
    canAdvance: next !== null,
  };
}

export function selectResolvedStarter(
  state,
  level,
  stage = state.currentStage ?? "task",
) {
  if (stage === "learn")
    return { code: level.lesson.example.code, baseSnapshot: null };
  if (stage === "practice")
    return {
      code: state.practiceDrafts?.[level.id]?.code ?? level.practice.starter,
      baseSnapshot: null,
    };
  const draft = state.drafts[level.id];
  if (draft) {
    return { code: draft.code, baseSnapshot: draft.baseSnapshot };
  }

  const starter = level.challenge.starter;
  if (starter.kind === "inline") {
    return { code: starter.code, baseSnapshot: null };
  }

  const snapshot = state.projectSnapshots[starter.fromLevelId];
  if (snapshot) {
    return {
      code: `${snapshot.code}${starter.append}`,
      baseSnapshot: {
        levelId: starter.fromLevelId,
        revision: snapshot.revision,
      },
    };
  }

  return { code: starter.code, baseSnapshot: null };
}

export function selectLineageStatus(state, level = selectCurrentLevel(state)) {
  const starter = level.challenge.starter;
  if (starter.kind !== "carry-forward") {
    return {
      isProject: false,
      upstream: null,
      baseSnapshot: null,
      isOutdated: false,
      canUseLatest: false,
    };
  }

  const draft = state.drafts[level.id];
  const upstream = state.projectSnapshots[starter.fromLevelId] ?? null;
  const baseSnapshot = draft?.baseSnapshot ?? null;
  const isOutdated = Boolean(
    upstream && baseSnapshot && upstream.revision > baseSnapshot.revision,
  );
  return {
    isProject: true,
    upstream,
    baseSnapshot,
    isOutdated,
    canUseLatest: isOutdated,
  };
}

export function selectEffectiveMotion(state, prefersReducedMotion = false) {
  if (state.settings.motion === "reduced") {
    return "reduced";
  }
  if (state.settings.motion === "full") {
    return "full";
  }
  return prefersReducedMotion ? "reduced" : "full";
}

export function selectRootAttributes(state) {
  return {
    "data-motion": state.settings.motion,
    "data-font-scale": state.settings.fontScale,
    "data-theme": state.settings.theme,
  };
}
