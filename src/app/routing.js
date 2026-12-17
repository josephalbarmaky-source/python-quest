import { ACTIONS } from "../state/reducer.js";
import { getLevel } from "../curriculum/index.js";
import { TOTAL_LEVELS, PAGES, STAGES } from "../persistence/defaults.js";
import { LEGACY_ROUTE_MAP } from "../persistence/legacy-map.js";
import { selectCanNavigateTo } from "../state/selectors.js";
const LEVEL_HASH = /^#level=(\d+)$/;
export function parseLevelHash(hash) {
  const match = typeof hash === "string" ? hash.match(LEVEL_HASH) : null;
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) ? id : null;
}
export function serializeLevelHash(levelId, stage = "learn") {
  const level = getLevel(levelId);
  return `#/learn/${level.key.split("/").map(encodeURIComponent).join("/")}/${STAGES.includes(stage) ? stage : "learn"}`;
}
export function canonicalLevelId(hash, highestUnlockedLevelId) {
  const highest =
    Number.isInteger(highestUnlockedLevelId) &&
    highestUnlockedLevelId >= 1 &&
    highestUnlockedLevelId <= TOTAL_LEVELS
      ? highestUnlockedLevelId
      : 1;
  const id = parseLevelHash(hash);
  return id !== null && id >= 1 && id <= highest ? id : highest;
}
export function createHashRouter({
  window,
  getState,
  dispatch,
  onRouteChanged = () => {},
}) {
  let pendingHash = null;
  function writeHash(hash) {
    if (window.location.hash !== hash) {
      pendingHash = hash;
      window.location.hash = hash;
    }
  }
  function navigate(target) {
    const before = getState();
    const route =
      typeof target === "number"
        ? {
            page: "learn",
            levelId: target,
            stage:
              target === before.currentLevelId ? before.currentStage : "learn",
          }
        : target;
    if (!route || !PAGES.includes(route.page)) return;
    if (route.page === "learn") {
      const id = route.levelId ?? before.currentLevelId;
      if (selectCanNavigateTo(before, id))
        dispatch({
          type: ACTIONS.SELECT_LEVEL,
          levelId: id,
          updatedAt: new Date().toISOString(),
        });
      dispatch({ type: ACTIONS.SELECT_PAGE, page: "learn" });
      if (STAGES.includes(route.stage))
        dispatch({ type: ACTIONS.SELECT_STAGE, stage: route.stage });
      const state = getState();
      writeHash(serializeLevelHash(state.currentLevelId, state.currentStage));
    } else {
      dispatch({ type: ACTIONS.SELECT_PAGE, page: route.page });
      writeHash(
        `#/${route.page}${route.page === "archive" && route.legacyLevelId ? `/${route.legacyLevelId}` : ""}`,
      );
    }
    onRouteChanged();
  }
  function selectForHash() {
    const hash = window.location.hash,
      state = getState();
    if (!hash || hash === "#" || hash === "#/") {
      navigate({ page: "home" });
      return;
    }
    const legacy = parseLevelHash(hash);
    if (legacy !== null && Object.hasOwn(LEGACY_ROUTE_MAP, legacy)) {
      const key = LEGACY_ROUTE_MAP[legacy];
      if (key) {
        try {
          navigate({
            page: "learn",
            levelId: getLevel(key).id,
            stage: "learn",
          });
          return;
        } catch {
          /* archive unavailable equivalences */
        }
      }
      navigate({ page: "archive", legacyLevelId: legacy });
      return;
    }
    const lesson = hash.match(/^#\/learn\/(.+)\/(learn|practice|task)$/);
    if (lesson) {
      try {
        navigate({
          page: "learn",
          levelId: getLevel(decodeURIComponent(lesson[1])).id,
          stage: lesson[2],
        });
        return;
      } catch {
        /* fallback to saved lesson */
      }
    }
    const page = hash.match(/^#\/([a-z]+)(?:\/(\d+))?$/);
    if (page && PAGES.includes(page[1])) {
      navigate({
        page: page[1],
        legacyLevelId: page[2] ? Number(page[2]) : undefined,
      });
      return;
    }
    navigate({
      page: state.currentPage ?? "learn",
      levelId: state.currentLevelId,
      stage: state.currentStage,
    });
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
    navigate,
  };
}
