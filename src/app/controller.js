import { getValidation, levels } from "../curriculum/index.js";
import { createEditor } from "../editor/create-editor.js";
import { describeInputRequests } from "../editor/input-requests.js";
import { normalizeResult } from "../grading/result-normalizer.js";
import {
  PROGRESS_STORAGE_KEY,
  saveProgress,
} from "../persistence/progress-store.js";
import { ACTIONS, reduce } from "../state/reducer.js";
import {
  selectCurrentLevel,
  selectLineageStatus,
  selectMastery,
  selectNavigation,
  selectPortfolio,
  selectProgress,
  selectResolvedStarter,
  selectRootAttributes,
} from "../state/selectors.js";
import { renderCelebration } from "../ui/celebration.js";
import { renderConsole } from "../ui/console-view.js";
import {
  openDestructiveDialog,
  openDialog,
  openInputDialog,
  openSettingsDialog,
} from "../ui/dialog.js";
import { renderEditorControls } from "../ui/editor-view.js";
import { renderFeedback } from "../ui/feedback-view.js";
import { renderLesson } from "../ui/lesson-view.js";
import { openMobileTrailMap, renderTrailMap } from "../ui/trail-map.js";
import {
  openMastery,
  openNotes,
  openPortfolio,
  openStudyShelf,
} from "../ui/platform-view.js";

const ONBOARDING_COPY =
  "Learn Python by writing it. One hundred focused missions lead from your first print to a complete local data automation. Your code, notes, and progress stay in this browser.";
const STORAGE_WARNING = "Progress cannot be saved in this browser session";
function normalizeEditorCode(code) {
  return code.replace(/^[ \t\u00a0]+/gm, (indentation) =>
    indentation.replaceAll("\u00a0", " "),
  );
}

const PERSISTED_ACTIONS = new Set([
  ACTIONS.ONBOARDING_COMPLETED,
  ACTIONS.SELECT_LEVEL,
  ACTIONS.DRAFT_CHANGED,
  ACTIONS.HINT_REVEALED,
  ACTIONS.LEVEL_PASSED,
  ACTIONS.RESET_DRAFT,
  ACTIONS.PROJECT_USE_LATEST,
  ACTIONS.SETTINGS_CHANGED,
  ACTIONS.NOTE_CHANGED,
]);

function renderOnboarding(elements) {
  elements.onboardingHost.replaceChildren(
    Object.assign(document.createElement("p"), {
      textContent: ONBOARDING_COPY,
    }),
    Object.assign(document.createElement("ol"), {
      innerHTML:
        "<li>Read one tiny lesson.</li><li>Change the starter code and press Run.</li><li>Pass the checks to unlock the next mission.</li>",
    }),
    elements.startButton,
    Object.assign(document.createElement("details"), {
      innerHTML:
        "<summary>How code running works</summary><p>Python runs in a Worker with a virtual filesystem, isolated from this page. This app is for your own learning code, not hostile code from strangers.</p>",
    }),
  );
}

function runtimeMessage(state, restartingAfterInterruption = false) {
  if (state.runtime.status === "failed") {
    return "Python engine is unavailable. Retry Python.";
  }
  if (state.runtime.status === "running") {
    return "Python is running your code...";
  }
  if (state.runtime.status === "stopping") {
    return "Stopping this run...";
  }
  if (
    restartingAfterInterruption &&
    (state.runtime.status === "restarting" ||
      state.runtime.status === "loading")
  ) {
    return "That run was stopped. Rebuilding the Python workspace...";
  }
  if (state.runtime.status === "restarting") {
    return "Rebuilding the Python workspace...";
  }
  if (state.runtime.status === "ready") {
    return "Python ready";
  }
  if (state.onboardingComplete) {
    return "Loading Python on this device...";
  }
  return "Python engine starts when your quest begins.";
}

export function createController({
  elements,
  initialState,
  storage,
  runtime = null,
  now = () => new Date().toISOString(),
}) {
  let state = initialState;
  let started = false;
  let runtimeOperation = null;
  let runtimeDiagnostic = null;
  let restartingAfterInterruption = false;
  let storageWarning = null;
  let editor = null;
  let currentCode = "";
  let navigate = null;
  let activeRun = null;
  let checkpointCelebration = null;

  function persist() {
    const result = saveProgress(storage, state);
    storageWarning = result.ok ? null : STORAGE_WARNING;
    return result.ok;
  }

  function starterCode(level) {
    const starter = level.challenge.starter;
    if (starter.kind === "inline") {
      return starter.code;
    }
    const snapshot = state.projectSnapshots[starter.fromLevelId];
    return snapshot ? `${snapshot.code}${starter.append}` : starter.code;
  }

  function syncEditor({ focusMain = false } = {}) {
    const level = selectCurrentLevel(state);
    currentCode = selectResolvedStarter(state, level).code;
    editor?.setCode(currentCode);
    if (focusMain) {
      elements.main.focus();
    }
  }

  function goToLevel(levelId) {
    if (typeof navigate === "function") {
      navigate(levelId);
    } else {
      dispatch({ type: ACTIONS.SELECT_LEVEL, levelId });
    }
  }

  function revealHint(event) {
    const origin = event?.currentTarget;
    const restoreLessonHintFocus =
      origin?.matches?.(".lesson-section [data-action='show-hint']") &&
      origin === origin.ownerDocument.activeElement;
    const level = selectCurrentLevel(state);
    const levelId = state.currentLevelId;
    const hintIndex = state.revealedHints[levelId] ?? 0;
    if (hintIndex >= level.challenge.hints.length) {
      return;
    }
    dispatch({
      type: ACTIONS.HINT_REVEALED,
      levelId,
      hintIndex,
    });
    if (restoreLessonHintFocus) {
      const replacement = elements.lessonHost.querySelector(
        ".lesson-section [data-action='show-hint']",
      );
      if (replacement && !replacement.disabled) {
        replacement.focus();
      }
    }
  }

  function saveDraft(code = editor?.getCode() ?? currentCode) {
    const normalizedCode = normalizeEditorCode(code);
    currentCode = normalizedCode;
    dispatch({
      type: ACTIONS.DRAFT_CHANGED,
      levelId: state.currentLevelId,
      code: normalizedCode,
      updatedAt: now(),
    });
  }

  function requestReset() {
    const level = selectCurrentLevel(state);
    if (currentCode === starterCode(level)) {
      return;
    }
    openDialog(elements.dialogHost, {
      title: "Reset starter?",
      description:
        "This replaces the current draft with the mission starter. Attempts, hints, Trail Tokens, completion, and unlocks stay unchanged.",
      confirmLabel: "Reset starter",
      destructive: true,
      trigger: elements.resetButton,
      onConfirm: () => {
        dispatch({
          type: ACTIONS.RESET_DRAFT,
          levelId: level.id,
          confirmed: true,
          updatedAt: now(),
        });
      },
    });
  }

  function requestLatestProject() {
    const level = selectCurrentLevel(state);
    const lineage = selectLineageStatus(state, level);
    if (!lineage.canUseLatest) {
      return;
    }
    openDialog(elements.dialogHost, {
      title: "Use latest previous stage?",
      description:
        "This replaces the entire current draft with the latest passing previous stage plus this mission's scaffold.",
      confirmLabel: "Use latest previous stage",
      destructive: true,
      trigger: elements.controlsHost.querySelector(
        "[data-action='use-latest-stage']",
      ),
      onConfirm: () => {
        dispatch({
          type: ACTIONS.PROJECT_USE_LATEST,
          levelId: level.id,
          confirmed: true,
          updatedAt: now(),
        });
      },
    });
  }

  function ensureLineageButton() {
    let button = elements.controlsHost.querySelector(
      "[data-action='use-latest-stage']",
    );
    if (!button) {
      button = elements.controlsHost.ownerDocument.createElement("button");
      button.type = "button";
      button.className = "secondary-button";
      button.dataset.action = "use-latest-stage";
      button.textContent = "Use latest previous stage";
      elements.controlsHost.append(button);
    }
    return button;
  }

  function changeSettings(settings) {
    dispatch({
      type: ACTIONS.SETTINGS_CHANGED,
      settings,
    });
  }

  function resetAllProgress() {
    try {
      storage?.removeItem(PROGRESS_STORAGE_KEY);
      storageWarning = null;
    } catch {
      storageWarning = STORAGE_WARNING;
    }
    checkpointCelebration = null;
    dispatch({ type: ACTIONS.RESET_ALL });
    syncEditor();
    render();
    goToLevel(1);
  }

  function requestFullReset() {
    openDestructiveDialog(elements.dialogHost, {
      trigger: elements.settingsButton,
      onConfirm: resetAllProgress,
    });
  }

  function showSettings() {
    openSettingsDialog(elements.dialogHost, {
      settings: state.settings,
      trigger: elements.settingsButton,
      onChange: changeSettings,
      onReset: requestFullReset,
    });
  }

  function showStudyShelf() {
    openStudyShelf(elements.dialogHost, {
      trigger: elements.studyShelfButton,
    });
  }

  function showNotes() {
    const level = selectCurrentLevel(state);
    openNotes(elements.dialogHost, {
      level,
      note: state.notes[level.id] ?? null,
      trigger: elements.notesButton,
      onSave: (text) => {
        dispatch({
          type: ACTIONS.NOTE_CHANGED,
          levelId: level.id,
          text,
          updatedAt: now(),
        });
      },
    });
  }

  function showMastery() {
    openMastery(elements.dialogHost, {
      mastery: selectMastery(state),
      trigger: elements.masteryButton,
    });
  }

  function showPortfolio() {
    openPortfolio(elements.dialogHost, {
      projects: selectPortfolio(state),
      trigger: elements.portfolioButton,
    });
  }

  function focusLearn() {
    elements.main.focus();
  }

  function showMobileTrailMap() {
    openMobileTrailMap({
      dialogHost: elements.dialogHost,
      levels,
      state,
      onSelect: goToLevel,
      trigger: elements.allLevelsButton,
    });
  }

  function skipToMission(event) {
    event.preventDefault();
    elements.main.focus();
  }

  function focusFeedback() {
    elements.feedbackHost.tabIndex = -1;
    elements.feedbackHost.focus();
  }

  function render() {
    const level = selectCurrentLevel(state);
    const progress = selectProgress(state);
    const navigation = selectNavigation(state);
    const navigationDisabled =
      state.runtime.status === "running" || state.runtime.status === "stopping";
    const attributes = selectRootAttributes(state);
    const runResult = state.runtime.result;
    const visible = runResult?.visible ?? {};
    const hiddenChecking = state.runtime.progress?.stage === "hidden-checking";

    for (const [name, value] of Object.entries(attributes)) {
      elements.root.setAttribute(name, value);
      elements.root.ownerDocument.documentElement.setAttribute(name, value);
    }

    elements.unitStatus.textContent = `Unit ${level.unitId} · Level ${level.id}`;
    elements.xpStatus.textContent = `${progress.trailTokens} Trail Tokens`;
    elements.progressStatus.textContent = `${progress.completed}/${levels.length} complete`;
    elements.runtimeStatus.textContent = runtimeMessage(
      state,
      restartingAfterInterruption,
    );
    elements.runtimeDiagnostic.hidden =
      state.runtime.status !== "failed" || runtimeDiagnostic === null;
    elements.runtimeDiagnosticText.textContent = runtimeDiagnostic ?? "";
    if (elements.runtimeDiagnostic.hidden) {
      elements.runtimeDiagnostic.open = false;
    }
    elements.onboardingHost.hidden = state.onboardingComplete;
    elements.levelShell.hidden = !state.onboardingComplete;

    renderLesson(elements.lessonHost, level, {
      revealedHints: state.revealedHints[level.id] ?? 0,
      onRevealHint: revealHint,
      hintDisabled: state.runtime.status === "running",
    });
    renderTrailMap({
      mapHost: elements.mapHost,
      unitSelector: elements.unitSelector,
      levels,
      state,
      onSelect: goToLevel,
      navigationDisabled,
    });
    elements.allLevelsButton.disabled = navigationDisabled;
    renderConsole(elements, {
      inputs: visible.inputs,
      stdout: visible.stdout,
      stderr: visible.stderr,
      error: visible.error,
      hiddenChecking,
    });
    renderFeedback(elements.feedbackHost, {
      status:
        runResult?.status === "passed"
          ? "passed"
          : runResult
            ? "failed"
            : "idle",
      message: runResult
        ? [runResult.message, runResult.diagnostic].filter(Boolean).join(" ")
        : "",
      expected: runResult?.expected ?? null,
      actual: runResult?.actual ?? null,
      failureCode: runResult?.failureCode ?? null,
      storageWarning,
      firstPassXp: runResult?.firstPassXp ?? null,
      canRunAgain: state.runtime.status === "ready",
      onRunAgain: runCurrentLevel,
      onShowHint: revealHint,
      technicalError: visible.error,
    });
    if (checkpointCelebration?.levelId === level.id) {
      const reducedMotion =
        state.settings.motion === "reduced" ||
        (state.settings.motion === "system" &&
          elements.root.ownerDocument.defaultView.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches);
      renderCelebration(elements.feedbackHost, {
        level,
        firstPass: checkpointCelebration.firstPass,
        reducedMotion,
        nextLevelId: level.id < levels.length ? level.id + 1 : null,
        onRest: () => {
          checkpointCelebration = null;
          render();
        },
        onContinue: () => {
          checkpointCelebration = null;
          goToLevel(level.id + 1);
        },
      });
    }
    renderEditorControls(elements, {
      runtimeStatus: state.runtime.status,
      canReset: currentCode !== starterCode(level),
      canPrevious: navigation.previous !== null,
      canNext: navigation.canAdvance,
      onRun: runCurrentLevel,
      onStop: stopCurrentRun,
      onReset: requestReset,
      onPrevious: () => goToLevel(navigation.previous),
      onNext: () => goToLevel(navigation.next),
      onRetry: retryRuntime,
    });
    const lineageButton = ensureLineageButton();
    const lineage = selectLineageStatus(state, level);
    lineageButton.hidden = !lineage.canUseLatest;
    lineageButton.disabled = state.runtime.status === "running";
    lineageButton.onclick = requestLatestProject;
    editor?.setReadOnly(
      state.runtime.status === "running" || state.runtime.status === "stopping",
    );
  }

  function dispatch(action) {
    const priorLevelId = state.currentLevelId;
    if (
      action.type === ACTIONS.SELECT_LEVEL &&
      action.levelId !== priorLevelId &&
      (state.runtime.status === "running" ||
        state.runtime.status === "stopping")
    ) {
      return state;
    }
    if (
      action.type === ACTIONS.SELECT_LEVEL &&
      action.levelId !== priorLevelId
    ) {
      editor?.flush();
    }
    const nextState = reduce(state, action);
    if (nextState === state) {
      return state;
    }
    state = nextState;
    const levelChanged = state.currentLevelId !== priorLevelId;
    if (
      levelChanged ||
      action.type === ACTIONS.HYDRATE ||
      action.type === ACTIONS.RESET_ALL
    ) {
      activeRun = null;
    }
    if (levelChanged) {
      checkpointCelebration = null;
      elements.main.scrollTop = 0;
      elements.workspace.scrollTop = 0;
    }
    const draftReset =
      action.type === ACTIONS.RESET_DRAFT ||
      action.type === ACTIONS.PROJECT_USE_LATEST;
    if (levelChanged || draftReset) {
      syncEditor({ focusMain: levelChanged });
    }
    if (PERSISTED_ACTIONS.has(action.type)) {
      persist();
    }
    render();
    return state;
  }

  function completeOnboarding() {
    const before = state;
    dispatch({ type: ACTIONS.ONBOARDING_COMPLETED });
    if (state !== before) {
      void startRuntime();
    }
  }

  function diagnosticFor(error) {
    const view = elements.root.ownerDocument.defaultView;
    const browser = (view?.navigator?.userAgent || "unknown")
      .replace(/\s+/g, " ")
      .slice(0, 160);
    const wasm =
      typeof view?.WebAssembly === "object" ? "available" : "missing";
    const workerFeature =
      typeof view?.Worker === "function" ? "available" : "missing";
    const detail =
      typeof error?.message === "string"
        ? error.message.replace(/\s+/g, " ").slice(0, 240)
        : "Runtime initialization failed";
    return `Browser: ${browser}; WebAssembly: ${wasm}; Worker: ${workerFeature}; Asset error: ${detail}`;
  }

  function startRuntime(retry = false) {
    if (!runtime || runtimeOperation) {
      return runtimeOperation;
    }
    if (!retry && runtime.status === "ready") {
      dispatch({
        type: ACTIONS.RUNTIME_STATUS_CHANGED,
        status: "ready",
      });
      return Promise.resolve();
    }
    runtimeDiagnostic = null;
    dispatch({ type: ACTIONS.RUNTIME_STATUS_CHANGED, status: "loading" });
    const startMethod = retry
      ? (runtime.retry ?? runtime.reset ?? runtime.start)
      : runtime.start;
    const operation = Promise.resolve()
      .then(() => startMethod.call(runtime))
      .then(() => {
        if (started) {
          dispatch({
            type: ACTIONS.RUNTIME_STATUS_CHANGED,
            status: "ready",
          });
        }
      })
      .catch((error) => {
        if (started) {
          runtimeDiagnostic = diagnosticFor(error);
          dispatch({
            type: ACTIONS.RUNTIME_STATUS_CHANGED,
            status: "failed",
          });
        }
      })
      .finally(() => {
        if (runtimeOperation === operation) {
          runtimeOperation = null;
        }
      });
    runtimeOperation = operation;
    return operation;
  }

  function retryRuntime() {
    if (state.runtime.status === "failed") {
      void startRuntime(true);
    }
  }

  function visibleInputCount(validation) {
    const visibleCase = validation.cases.find(
      (testCase) => testCase.visibility === "visible",
    );
    return visibleCase?.inputs?.length ?? 0;
  }

  function runCurrentLevel() {
    if (!runtime || state.runtime.status !== "ready") {
      return;
    }
    const level = selectCurrentLevel(state);
    const validation = getValidation(level.challenge.validationId);
    const inputCount = visibleInputCount(validation);
    if (inputCount > 0) {
      openInputDialog(elements.dialogHost, {
        count: inputCount,
        requests: describeInputRequests(
          editor?.getCode() ?? currentCode,
          inputCount,
        ),
        trigger: elements.runButton,
        onSubmit: (previewInputs) => {
          void runPreparedLevel({ level, validation, previewInputs });
        },
      });
      return;
    }
    void runPreparedLevel({ level, validation });
  }

  async function runPreparedLevel({ level, validation, previewInputs }) {
    if (!runtime || state.runtime.status !== "ready") {
      return;
    }
    editor?.flush();
    const code = normalizeEditorCode(editor?.getCode() ?? currentCode);
    saveDraft(code);
    const firstPass = !state.completed[level.id];
    dispatch({ type: ACTIONS.RUN_STARTED, levelId: level.id });
    persist();
    const ownership = Symbol("run");
    activeRun = Object.freeze({
      ownership,
      levelId: level.id,
      requestId: null,
    });

    try {
      const running = runtime.run({ level, validation, code, previewInputs });
      const requestId = runtime.check().activeRequestId;
      if (activeRun?.ownership !== ownership) {
        return;
      }
      activeRun = Object.freeze({
        ownership,
        levelId: level.id,
        requestId,
      });
      const result = await running;
      if (
        activeRun?.ownership !== ownership ||
        requestId !== result.requestId ||
        activeRun.levelId !== state.currentLevelId
      ) {
        return;
      }
      const normalized = normalizeResult({
        level,
        validation,
        runtimeStatus: "ready",
        result,
      });
      const presented = {
        ...normalized,
        firstPassXp: normalized.verified && firstPass ? level.reward.xp : null,
      };
      const beforeFinished = state;
      const finished = dispatch({
        type: ACTIONS.RUN_FINISHED,
        levelId: level.id,
        result: presented,
      });
      if (finished === beforeFinished || activeRun?.ownership !== ownership) {
        return;
      }
      if (normalized.verified) {
        dispatch({
          type: ACTIONS.LEVEL_PASSED,
          levelId: level.id,
          result: {
            verified: true,
            passingCode: code,
            passedAt: now(),
          },
        });
        if (level.kind === "checkpoint" || level.kind === "final") {
          checkpointCelebration = {
            levelId: level.id,
            firstPass,
          };
          render();
        }
      }
      if (activeRun?.ownership === ownership) {
        focusFeedback();
      }
    } catch (error) {
      if (
        activeRun?.ownership !== ownership ||
        activeRun.levelId !== state.currentLevelId
      ) {
        return;
      }
      const normalized = normalizeResult({
        level,
        validation,
        runtimeStatus: runtime?.status ?? state.runtime.status,
        error,
      });
      const beforeFinished = state;
      const finished =
        state.runtime.status === "running"
          ? dispatch({
              type: ACTIONS.RUN_FINISHED,
              levelId: level.id,
              result: normalized,
            })
          : dispatch({
              type: ACTIONS.RUNTIME_STATUS_CHANGED,
              status: state.runtime.status,
              result: normalized,
            });
      if (finished === beforeFinished || activeRun?.ownership !== ownership) {
        return;
      }
      focusFeedback();
    } finally {
      if (activeRun?.ownership === ownership) {
        activeRun = null;
      }
    }
  }

  function stopCurrentRun() {
    if (state.runtime.status === "running") {
      runtime?.stop?.();
    }
  }

  function handleRuntimeState(snapshot) {
    if (!snapshot || typeof snapshot.status !== "string") {
      return;
    }
    if (
      snapshot.status === "ready" &&
      activeRun?.requestId !== null &&
      activeRun?.levelId === state.currentLevelId
    ) {
      return;
    }
    if (snapshot.status === "restarting") {
      restartingAfterInterruption = state.runtime.status === "stopping";
    } else if (
      snapshot.status === "ready" ||
      snapshot.status === "failed" ||
      snapshot.status === "idle"
    ) {
      restartingAfterInterruption = false;
    }
    runtimeDiagnostic = snapshot.error?.message
      ? diagnosticFor(snapshot.error)
      : null;
    dispatch({
      type: ACTIONS.RUNTIME_STATUS_CHANGED,
      status: snapshot.status,
    });
  }

  function handleRuntimeProgress(progress) {
    if (
      state.runtime.status !== "running" ||
      activeRun?.requestId === null ||
      activeRun?.levelId !== state.currentLevelId ||
      progress?.requestId !== activeRun.requestId ||
      progress.stage !== "hidden-checking"
    ) {
      return;
    }
    dispatch({
      type: ACTIONS.RUN_PROGRESS,
      levelId: activeRun.levelId,
      progress: {
        requestId: progress.requestId,
        stage: progress.stage,
        completedCases: progress.completedCases,
        totalCases: progress.totalCases,
      },
    });
  }

  function setNavigate(handler) {
    navigate = typeof handler === "function" ? handler : null;
  }

  function start() {
    if (started) {
      return;
    }
    started = true;
    renderOnboarding(elements);
    const initialLevel = selectCurrentLevel(state);
    currentCode = selectResolvedStarter(state, initialLevel).code;
    editor = createEditor(elements.editorMount, {
      code: currentCode,
      onChange: (code) => {
        currentCode = code;
        render();
      },
      onDraftChange: saveDraft,
      onRun: runCurrentLevel,
      onPositionChange: ({ line, column }) => {
        elements.editorPositionStatus.textContent = `Ln ${line}, Col ${column}`;
        elements.editorPositionStatus.setAttribute(
          "aria-label",
          `Cursor position: line ${line}, column ${column}`,
        );
      },
      onTabFocusModeChange: (enabled) => {
        elements.editorTabModeStatus.textContent = enabled
          ? "Tab focus mode is on. Press Tab to move focus out of the editor."
          : "Tab focus mode is off. Tab inserts four spaces in the editor.";
      },
      onTabFocusExit: () => {
        const retryButton = elements.controlsHost.querySelector(
          "[data-action='retry-runtime']",
        );
        const destination =
          retryButton && !retryButton.hidden && !retryButton.disabled
            ? retryButton
            : !elements.runButton.disabled
              ? elements.runButton
              : null;
        destination?.focus();
        return destination !== null;
      },
    });
    elements.startButton.addEventListener("click", completeOnboarding);
    elements.settingsButton.addEventListener("click", showSettings);
    elements.learnButton.addEventListener("click", focusLearn);
    elements.studyShelfButton.addEventListener("click", showStudyShelf);
    elements.notesButton.addEventListener("click", showNotes);
    elements.masteryButton.addEventListener("click", showMastery);
    elements.portfolioButton.addEventListener("click", showPortfolio);
    elements.allLevelsButton.addEventListener("click", showMobileTrailMap);
    elements.skipLink.addEventListener("click", skipToMission);
    render();
    if (state.onboardingComplete) {
      void startRuntime();
    }
  }

  function destroy() {
    if (!started) {
      return;
    }
    started = false;
    editor?.flush();
    editor?.destroy();
    editor = null;
    elements.startButton.removeEventListener("click", completeOnboarding);
    elements.settingsButton.removeEventListener("click", showSettings);
    elements.learnButton.removeEventListener("click", focusLearn);
    elements.studyShelfButton.removeEventListener("click", showStudyShelf);
    elements.notesButton.removeEventListener("click", showNotes);
    elements.masteryButton.removeEventListener("click", showMastery);
    elements.portfolioButton.removeEventListener("click", showPortfolio);
    elements.allLevelsButton.removeEventListener("click", showMobileTrailMap);
    elements.skipLink.removeEventListener("click", skipToMission);
    runtime?.destroy?.();
  }

  return {
    start,
    destroy,
    dispatch,
    getState: () => state,
    setNavigate,
    handleRuntimeState,
    handleRuntimeProgress,
  };
}
