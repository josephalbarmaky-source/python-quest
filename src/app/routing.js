import { ACTIONS } from "../state/reducer.js";
import { TOTAL_LEVELS } from "../persistence/defaults.js";

const LEVEL_HASH = /^#level=(\d+)$/;

export function parseLevelHash(hash) {
  const match = typeof hash === "string" ? hash.match(LEVEL_HASH) : null;
  if (!match) {
    return null;
  }
  const levelId = Number(match[1]);
  return Number.isSafeInteger(levelId) ? levelId : null;
}

export function serializeLevelHash(levelId) {
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > TOTAL_LEVELS) {
    throw new Error(`levelId must be an integer between 1 and ${TOTAL_LEVELS}`);
  }
  return `#level=${levelId}`;
}

export function canonicalLevelId(hash, highestUnlockedLevelId) {
  const highest =
    Number.isInteger(highestUnlockedLevelId) &&
    highestUnlockedLevelId >= 1 &&
    highestUnlockedLevelId <= TOTAL_LEVELS
      ? highestUnlockedLevelId
      : 1;
  const levelId = parseLevelHash(hash);
  return levelId !== null && levelId >= 1 && levelId <= highest
    ? levelId
    : highest;
}

export function createHashRouter({ window, getState, dispatch }) {
  let pendingHash = null;

  function selectForHash() {
    const state = getState();
    const levelId = canonicalLevelId(
      window.location.hash,
      state.highestUnlockedLevelId,
    );
    const canonicalHash = serializeLevelHash(levelId);
    if (window.location.hash !== canonicalHash) {
      pendingHash = canonicalHash;
      window.location.hash = canonicalHash;
    }
    const selected = dispatch({ type: ACTIONS.SELECT_LEVEL, levelId });
    const selectedLevelId = Number.isInteger(selected?.currentLevelId)
      ? selected.currentLevelId
      : levelId;
    const selectedHash = serializeLevelHash(selectedLevelId);
    if (window.location.hash !== selectedHash) {
      pendingHash = selectedHash;
      window.location.hash = selectedHash;
    }
  }

  function onHashChange() {
    if (pendingHash === window.location.hash) {
      pendingHash = null;
      return;
    }
    selectForHash();
  }

  return {
    start() {
      window.addEventListener("hashchange", onHashChange);
      selectForHash();
    },
    destroy() {
      window.removeEventListener("hashchange", onHashChange);
      pendingHash = null;
    },
    navigate(levelId) {
      const state = getState();
      const canonicalLevel = canonicalLevelId(
        serializeLevelHash(levelId),
        state.highestUnlockedLevelId,
      );
      const hash = serializeLevelHash(canonicalLevel);
      if (window.location.hash !== hash) {
        pendingHash = hash;
        window.location.hash = hash;
      }
      const selected = dispatch({
        type: ACTIONS.SELECT_LEVEL,
        levelId: canonicalLevel,
      });
      const selectedLevelId = Number.isInteger(selected?.currentLevelId)
        ? selected.currentLevelId
        : canonicalLevel;
      const selectedHash = serializeLevelHash(selectedLevelId);
      if (window.location.hash !== selectedHash) {
        pendingHash = selectedHash;
        window.location.hash = selectedHash;
      }
    },
  };
}
