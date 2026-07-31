import { getLevel } from "../curriculum/index.js";
import {
  FONT_SCALE_VALUES,
  MAX_CODE_BYTES,
  MAX_NOTE_LENGTH,
  MOTION_VALUES,
  RUNTIME_STATUSES,
  THEME_VALUES,
  TOTAL_LEVELS,
  createDefaultState,
} from "../persistence/defaults.js";

export const ACTIONS = Object.freeze({
  HYDRATE: "HYDRATE",
  ONBOARDING_COMPLETED: "ONBOARDING_COMPLETED",
  SELECT_LEVEL: "SELECT_LEVEL",
  DRAFT_CHANGED: "DRAFT_CHANGED",
  HINT_REVEALED: "HINT_REVEALED",
  RUN_STARTED: "RUN_STARTED",
  RUN_PROGRESS: "RUN_PROGRESS",
  RUN_FINISHED: "RUN_FINISHED",
  LEVEL_PASSED: "LEVEL_PASSED",
  RESET_DRAFT: "RESET_DRAFT",
  PROJECT_USE_LATEST: "PROJECT_USE_LATEST",
  SETTINGS_CHANGED: "SETTINGS_CHANGED",
  NOTE_CHANGED: "NOTE_CHANGED",
  RUNTIME_STATUS_CHANGED: "RUNTIME_STATUS_CHANGED",
  RESET_ALL: "RESET_ALL",
});

const textEncoder = new TextEncoder();

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isLevelId(value) {
  return Number.isInteger(value) && value >= 1 && value <= TOTAL_LEVELS;
}

function isCode(value) {
  return (
    typeof value === "string" &&
    textEncoder.encode(value).byteLength <= MAX_CODE_BYTES
  );
}

function isTimestamp(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function getActionLevelId(state, action) {
  const levelId = action.levelId ?? state.currentLevelId;
  return isLevelId(levelId) ? levelId : null;
}

function isProjectLevel(level) {
  return level.kind === "project" || level.kind === "final";
}

function nextProjectDraft(state, level, updatedAt) {
  const starter = level.challenge.starter;
  if (starter.kind !== "carry-forward") {
    return null;
  }

  const snapshot = state.projectSnapshots[starter.fromLevelId];
  if (
    !isRecord(snapshot) ||
    !isCode(snapshot.code) ||
    !Number.isInteger(snapshot.revision)
  ) {
    return null;
  }

  return {
    code: `${snapshot.code}${starter.append}`,
    updatedAt: updatedAt ?? null,
    baseSnapshot: { levelId: starter.fromLevelId, revision: snapshot.revision },
  };
}

function materializeProjectDraft(state, levelId, updatedAt) {
  const level = getLevel(levelId);
  if (!isProjectLevel(level) || state.drafts[levelId]) {
    return state;
  }

  const draft = nextProjectDraft(state, level, updatedAt);
  if (!draft) {
    return state;
  }

  return { ...state, drafts: { ...state.drafts, [levelId]: draft } };
}

function createCompletion(state, level, result) {
  const prior = state.completed[level.id];
  const projectRevision = isProjectLevel(level)
    ? (prior?.projectRevision ?? 0) + 1
    : null;
  const firstPass = !prior;
  const xpAwarded = firstPass ? level.reward.xp : prior.xpAwarded;

  return {
    ...prior,
    passedAt: result.passedAt,
    attemptsAtPass: prior?.attemptsAtPass ?? state.attempts[level.id] ?? 0,
    hintsUsed: prior?.hintsUsed ?? state.revealedHints[level.id] ?? 0,
    xpAwarded,
    passingCode: result.passingCode,
    projectRevision,
  };
}

function resetDraft(state, levelId, updatedAt) {
  const level = getLevel(levelId);
  let draft;

  if (level.challenge.starter.kind === "inline") {
    draft = {
      code: level.challenge.starter.code,
      updatedAt: updatedAt ?? null,
      baseSnapshot: null,
    };
  } else {
    draft = nextProjectDraft(state, level, updatedAt);
  }

  if (!draft) {
    return state;
  }

  return { ...state, drafts: { ...state.drafts, [levelId]: draft } };
}

export function createInitialState() {
  return createDefaultState();
}

export function reduce(state, action) {
  if (
    !isRecord(state) ||
    !isRecord(action) ||
    typeof action.type !== "string"
  ) {
    return state;
  }

  if (action.type === ACTIONS.HYDRATE) {
    if (!isRecord(action.state) || !isLevelId(action.state.currentLevelId)) {
      return state;
    }
    return action.state;
  }

  if (action.type === ACTIONS.ONBOARDING_COMPLETED) {
    return state.onboardingComplete
      ? state
      : { ...state, onboardingComplete: true };
  }

  if (action.type === ACTIONS.SELECT_LEVEL) {
    if (
      !isLevelId(action.levelId) ||
      action.levelId > state.highestUnlockedLevelId
    ) {
      return state;
    }
    const selected = materializeProjectDraft(
      state,
      action.levelId,
      action.updatedAt,
    );
    if (selected.currentLevelId === action.levelId) {
      return selected;
    }
    return {
      ...selected,
      currentLevelId: action.levelId,
      runtime: {
        ...selected.runtime,
        progress: null,
        result: null,
      },
    };
  }

  if (action.type === ACTIONS.DRAFT_CHANGED) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      levelId > state.highestUnlockedLevelId ||
      !isCode(action.code) ||
      !isTimestamp(action.updatedAt)
    ) {
      return state;
    }
    const prior = state.drafts[levelId];
    const draft = {
      code: action.code,
      updatedAt: action.updatedAt,
      baseSnapshot: prior?.baseSnapshot ?? null,
    };
    return { ...state, drafts: { ...state.drafts, [levelId]: draft } };
  }

  if (action.type === ACTIONS.HINT_REVEALED) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      levelId > state.highestUnlockedLevelId ||
      !Number.isInteger(action.hintIndex) ||
      action.hintIndex < 0 ||
      action.hintIndex >= 3
    ) {
      return state;
    }
    const revealed = Math.max(
      state.revealedHints[levelId] ?? 0,
      action.hintIndex + 1,
    );
    if (revealed === state.revealedHints[levelId]) {
      return state;
    }
    return {
      ...state,
      revealedHints: { ...state.revealedHints, [levelId]: revealed },
    };
  }

  if (action.type === ACTIONS.RUN_STARTED) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      levelId !== state.currentLevelId ||
      (state.runtime.status !== "ready" && state.runtime.status !== "idle")
    ) {
      return state;
    }
    return {
      ...state,
      attempts: {
        ...state.attempts,
        [levelId]: (state.attempts[levelId] ?? 0) + 1,
      },
      runtime: { status: "running", progress: null, result: null },
    };
  }

  if (action.type === ACTIONS.RUN_PROGRESS) {
    if (
      !isLevelId(action.levelId) ||
      action.levelId !== state.currentLevelId ||
      state.runtime.status !== "running" ||
      !isRecord(action.progress)
    ) {
      return state;
    }
    return {
      ...state,
      runtime: { ...state.runtime, progress: action.progress },
    };
  }

  if (action.type === ACTIONS.RUN_FINISHED) {
    if (
      !isLevelId(action.levelId) ||
      action.levelId !== state.currentLevelId ||
      state.runtime.status !== "running"
    ) {
      return state;
    }
    return {
      ...state,
      runtime: {
        status: "ready",
        progress: null,
        result: action.result ?? null,
      },
    };
  }

  if (action.type === ACTIONS.LEVEL_PASSED) {
    const levelId = getActionLevelId(state, action);
    const result = action.result;
    if (
      levelId === null ||
      levelId !== state.currentLevelId ||
      levelId > state.highestUnlockedLevelId ||
      !isRecord(result) ||
      result.verified !== true ||
      !isCode(result.passingCode) ||
      !isTimestamp(result.passedAt)
    ) {
      return state;
    }

    const level = getLevel(levelId);
    const completion = createCompletion(state, level, result);
    const firstPass = !state.completed[levelId];
    const nextHighest =
      levelId === state.highestUnlockedLevelId
        ? Math.min(TOTAL_LEVELS, levelId + 1)
        : state.highestUnlockedLevelId;
    const badges =
      firstPass && level.reward.badgeId
        ? [...state.badges, level.reward.badgeId]
        : state.badges;
    const next = {
      ...state,
      highestUnlockedLevelId: nextHighest,
      completed: { ...state.completed, [levelId]: completion },
      xp: firstPass ? state.xp + level.reward.xp : state.xp,
      badges,
    };

    if (!isProjectLevel(level)) {
      return next;
    }

    return {
      ...next,
      projectSnapshots: {
        ...state.projectSnapshots,
        [levelId]: {
          code: result.passingCode,
          revision: completion.projectRevision,
          savedAt: result.passedAt,
        },
      },
    };
  }

  if (action.type === ACTIONS.RESET_DRAFT) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      action.confirmed !== true ||
      !isTimestamp(action.updatedAt)
    ) {
      return state;
    }
    return resetDraft(state, levelId, action.updatedAt);
  }

  if (action.type === ACTIONS.PROJECT_USE_LATEST) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      action.confirmed !== true ||
      !isTimestamp(action.updatedAt)
    ) {
      return state;
    }
    const level = getLevel(levelId);
    const draft = state.drafts[levelId];
    const snapshot =
      state.projectSnapshots[level.challenge.starter.fromLevelId];
    if (
      !isProjectLevel(level) ||
      level.challenge.starter.kind !== "carry-forward" ||
      !isRecord(draft) ||
      !isRecord(draft.baseSnapshot) ||
      !isRecord(snapshot) ||
      snapshot.revision <= draft.baseSnapshot.revision
    ) {
      return state;
    }
    return resetDraft(state, levelId, action.updatedAt);
  }

  if (action.type === ACTIONS.SETTINGS_CHANGED) {
    const settings = action.settings;
    if (!isRecord(settings)) {
      return state;
    }
    const motion = settings.motion ?? state.settings.motion;
    const fontScale = settings.fontScale ?? state.settings.fontScale;
    const theme = settings.theme ?? state.settings.theme;
    if (
      !MOTION_VALUES.includes(motion) ||
      !FONT_SCALE_VALUES.includes(fontScale) ||
      !THEME_VALUES.includes(theme)
    ) {
      return state;
    }
    if (
      motion === state.settings.motion &&
      fontScale === state.settings.fontScale &&
      theme === state.settings.theme
    ) {
      return state;
    }
    return { ...state, settings: { motion, fontScale, theme } };
  }

  if (action.type === ACTIONS.NOTE_CHANGED) {
    const levelId = getActionLevelId(state, action);
    if (
      levelId === null ||
      levelId > state.highestUnlockedLevelId ||
      typeof action.text !== "string" ||
      action.text.length > MAX_NOTE_LENGTH ||
      !isTimestamp(action.updatedAt)
    ) {
      return state;
    }
    const note = { text: action.text, updatedAt: action.updatedAt };
    return { ...state, notes: { ...state.notes, [levelId]: note } };
  }

  if (action.type === ACTIONS.RUNTIME_STATUS_CHANGED) {
    if (!RUNTIME_STATUSES.includes(action.status)) {
      return state;
    }
    return {
      ...state,
      runtime: {
        status: action.status,
        progress: action.progress ?? null,
        result: action.result ?? null,
      },
    };
  }

  if (action.type === ACTIONS.RESET_ALL) {
    return createInitialState();
  }

  return state;
}
