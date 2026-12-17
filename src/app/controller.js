import { restoreCourse } from "../persistence/restore-course.js";
import { getValidation, levels, getLevel } from "../curriculum/index.js";
import { createEditor } from "../editor/create-editor.js";
import { describeInputRequests } from "../editor/input-requests.js";
import { normalizeResult } from "../grading/result-normalizer.js";
import {
  serializeProgress,
  saveProgress,
} from "../persistence/progress-store.js";
import { ACTIONS, reduce } from "../state/reducer.js";
import {
  selectCurrentLevel,
  selectLineageStatus,
  selectNavigation,
  selectProgress,
  selectResolvedStarter,
  selectRootAttributes,
  selectActivity,
} from "../state/selectors.js";
import { renderCelebration } from "../ui/celebration.js";
import { renderConsole } from "../ui/console-view.js";
import {
  openDestructiveDialog,
  openDialog,
  openInputDialog,
} from "../ui/dialog.js";
import { renderEditorControls } from "../ui/editor-view.js";
import { renderFeedback } from "../ui/feedback-view.js";
import { renderLesson } from "../ui/lesson-view.js";
import { renderPage } from "../ui/page-views.js";
import { el } from "../ui/dom.js";
import { TOTAL_LEVELS, UNITS } from "../curriculum/structure.js";

const ONBOARDING_COPY =
  "Learn Python by writing it. Build confidence with a worked example, guided practice, and a task of your own. Your code, notes, and progress stay in this browser.";
const STORAGE_WARNING = "Progress cannot be saved in this browser session";
function normalizeEditorCode(code) {
  return code.replace(/^[ \t\u00a0]+/gm, (indentation) =>
    indentation.replaceAll("\u00a0", " "),
  );
}

const PERSISTED_ACTIONS = new Set([
  ACTIONS.ONBOARDING_COMPLETED,
  ACTIONS.SELECT_LEVEL,
  ACTIONS.SELECT_STAGE,
  ACTIONS.SELECT_PAGE,
  ACTIONS.DRAFT_CHANGED,
  ACTIONS.HINT_REVEALED,
  ACTIONS.LEVEL_PASSED,
  ACTIONS.RUN_FINISHED,
  ACTIONS.RESET_DRAFT,
  ACTIONS.PROJECT_USE_LATEST,
  ACTIONS.SETTINGS_CHANGED,
  ACTIONS.NOTE_CHANGED,
  ACTIONS.RESET_ALL,
]);

function renderOnboarding(elements) {
  const document = elements.root.ownerDocument;
  elements.onboardingHost.replaceChildren(
    el(document, "p", "YOUR FIRST STEP STARTS HERE", "eyebrow"),
    el(document, "h2", "A little Python. A world of possibilities."),
    Object.assign(document.createElement("p"), {
      textContent: ONBOARDING_COPY,
    }),
    Object.assign(document.createElement("ol"), {
      innerHTML:
        "<li>Learn: follow an example and understand the idea.</li><li>Practice: write a small program with guided hints.</li><li>Your task: put the idea to work and earn progress.</li>",
    }),
    el(
      document,
      "p",
      `${TOTAL_LEVELS} missions · ${UNITS.length} units · 1–2 hours a week, at your pace.`,
    ),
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
  let storageWarning = initialState.persistence ? STORAGE_WARNING : null;
  let editor = null;
  let currentCode = "";
  let navigate = null;
  let activeRun = null;
  let checkpointCelebration = null;
  let renderedLesson = "";
  let renderedPage = "";
  let runSequence = 0;
  let exportUrl = null;
  let headerQuery = "";
  let activityTimer = null;
  let renderedDay = "";

  function persist() {
    const result = saveProgress(storage, state);
    storageWarning = result.ok ? null : STORAGE_WARNING;
    return result.ok;
  }

  function starterCode(level) {
    if (state.currentStage === "learn") return level.lesson.example.code;
    if (state.currentStage === "practice") return level.practice.starter;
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

  function scrollToTop() {
    const d = elements.root.ownerDocument;
    d.documentElement.scrollTop = 0;
    d.body.scrollTop = 0;
    elements.main.scrollTop = 0;
  }

  function goToLevel(levelId) {
    if (typeof levelId === "string") {
      try {
        levelId = getLevel(levelId).id;
      } catch {
        return;
      }
    }
    if (!state.onboardingComplete) completeOnboarding();
    scrollToTop();
    if (typeof navigate === "function") {
      navigate(levelId);
    } else {
      dispatch({ type: ACTIONS.SELECT_LEVEL, levelId });
      dispatch({ type: ACTIONS.SELECT_PAGE, page: "learn" });
    }
  }

  function revealHint(event) {
    const origin = event?.currentTarget;
    const restoreLessonHintFocus =
      origin?.matches?.(".lesson-section [data-action='show-hint']") &&
      origin === origin.ownerDocument.activeElement;
    const level = selectCurrentLevel(state);
    const levelId = state.currentLevelId;
    const hintIndex =
      (state.currentStage === "practice"
        ? state.practiceHints
        : state.revealedHints)?.[levelId] ?? 0;
    if (
      hintIndex >=
      (state.currentStage === "practice"
        ? level.practice.hints
        : level.challenge.hints
      ).length
    ) {
      return;
    }
    dispatch({
      type: ACTIONS.HINT_REVEALED,
      levelId,
      hintIndex,
      stage: state.currentStage,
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
    if (state.currentStage === "learn") return;
    const normalizedCode = normalizeEditorCode(code);
    currentCode = normalizedCode;
    dispatch({
      type: ACTIONS.DRAFT_CHANGED,
      stage: state.currentStage,
      levelId: state.currentLevelId,
      code: normalizedCode,
      updatedAt: now(),
    });
  }

  function requestReset() {
    const level = selectCurrentLevel(state);
    const stage = state.currentStage;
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
          stage,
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
    const restartActiveRuntime = ["running", "stopping"].includes(
      runtime?.status,
    );
    checkpointCelebration = null;
    dispatch({ type: ACTIONS.RESET_ALL });
    syncEditor();
    render();
    goToPage("home");
    if (restartActiveRuntime) void startRuntime(true);
  }

  function requestFullReset() {
    openDestructiveDialog(elements.dialogHost, {
      title: "Clear new-course progress and work?",
      description:
        "This clears new-course drafts, notes, runs, streaks, activity, earned progress and project snapshots. Imported completion credits, the previous-course archive, and legacy tokens and badges remain. Export a backup first if you want to keep the new work.",
      confirmLabel: "Clear new-course work",
      trigger: elements.settingsButton,
      onConfirm: resetAllProgress,
    });
  }

  function goToPage(page) {
    editor?.flush();
    if (page !== "trail") {
      headerQuery = "";
      elements.searchInput.value = "";
    }
    scrollToTop();
    if (navigate) navigate({ page });
    else dispatch({ type: ACTIONS.SELECT_PAGE, page });
    const menuWasOpen = elements.root.dataset.menuOpen === "true";
    closeMenu();
    if (menuWasOpen) elements.main.focus();
  }
  function goToStage(stage) {
    if (["running", "stopping"].includes(state.runtime.status)) return;
    if (navigate)
      navigate({ page: "learn", levelId: state.currentLevelId, stage });
    else dispatch({ type: ACTIONS.SELECT_STAGE, stage });
  }
  function closeMenu() {
    elements.root.dataset.menuOpen = "false";
    elements.menuButton.setAttribute("aria-expanded", "false");
    elements.navBackdrop.hidden = true;
    elements.main.inert = false;
  }
  function toggleMenu() {
    const open = elements.root.dataset.menuOpen !== "true";
    elements.root.dataset.menuOpen = String(open);
    elements.menuButton.setAttribute("aria-expanded", String(open));
    elements.navBackdrop.hidden = !open;
    elements.main.inert = open;
    if (open) elements.learnButton.focus();
  }
  function handleMenuKeys(event) {
    if (event.key === "Tab" && elements.root.dataset.menuOpen === "true") {
      const controls = [
        elements.menuButton,
        ...elements.sidebar.querySelectorAll("button:not([disabled]),a[href]"),
      ];
      const focused = elements.root.ownerDocument.activeElement;
      event.preventDefault();
      const index = controls.indexOf(focused);
      const next =
        (index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
      controls[next].focus();
    }
    if (event.key === "Escape" && elements.root.dataset.menuOpen === "true") {
      closeMenu();
      elements.menuButton.focus();
    }
  }
  async function importWork(file) {
    if (!file) return;
    const doc = elements.root.ownerDocument;
    const status = elements.pageHost.querySelector("#export-status");
    if (!status) return;
    status.hidden = false;
    try {
      if (file.size > 10 * 1024 * 1024)
        throw new Error("This backup is too large to import.");
      const text = await file.text();
      if (!status.isConnected || state.currentPage !== "settings") return;
      if (storageWarning || state.onboardingComplete)
        throw new Error(
          "Import into an empty browser profile before starting the course.",
        );
      if (
        !restoreCourse(storage, text, (message) =>
          doc.defaultView.confirm(message),
        )
      ) {
        status.textContent = "Import cancelled.";
        return;
      }
      status.textContent = "Saved work imported. Reloading…";
      doc.defaultView.location.reload();
    } catch (error) {
      status.textContent =
        error.message || "Import failed. Keep the original backup.";
    }
  }
  function exportWork() {
    const status = elements.pageHost.querySelector("#export-status");
    const document = elements.root.ownerDocument;
    let link = null;
    try {
      editor?.flush();
      const payload = JSON.stringify(serializeProgress(state), null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      if (exportUrl) URL.revokeObjectURL(exportUrl);
      exportUrl = url;
      link = document.createElement("a");
      link.href = url;
      link.download = "trailcraft-saved-work.json";
      link.textContent = "Download your saved work";
      if (status) {
        status.hidden = false;
        status.replaceChildren(
          document.createTextNode(
            "Backup ready. If the download did not start, ",
          ),
          link,
          document.createTextNode("."),
        );
      }
      link.click();
    } catch {
      if (status) {
        status.hidden = false;
        if (link) {
          status.replaceChildren(
            document.createTextNode("Automatic download did not start. "),
            link,
          );
        } else {
          status.textContent =
            "Could not prepare a backup. Try exporting again. Your work remains in this session.";
        }
      }
    }
  }
  function renderCurrentPage() {
    const page = state.currentPage ?? "home";
    elements.pageHost.hidden = page === "learn";
    elements.levelShell.hidden = page !== "learn" || !state.onboardingComplete;
    elements.onboardingHost.hidden =
      state.onboardingComplete || page !== "learn";
    for (const node of elements.platformNav.querySelectorAll("[data-page]")) {
      const active = node.dataset.page === page;
      node.classList.toggle("active", active);
      if (active) node.setAttribute("aria-current", "page");
      else node.removeAttribute("aria-current");
    }
    if (page === "learn") {
      renderedPage = "";
      return;
    }
    const pageClock = now();
    const activitySnapshot = selectActivity(state, { now: pageClock });
    const signature = JSON.stringify([
      page,
      state.currentLevelId,
      state.completed,
      state.settings,
      state.notes,
      state.attempts,
      state.practiceAttempts,
      state.learningRuns,
      state.badges,
      activitySnapshot,
      new Date(pageClock).getTimezoneOffset(),
      headerQuery,
      page === "archive"
        ? elements.root.ownerDocument.defaultView?.location.hash
        : null,
    ]);
    if (signature === renderedPage) return;
    renderedPage = signature;
    const focusedName = elements.root.ownerDocument.activeElement?.name;
    const focusedValue = elements.root.ownerDocument.activeElement?.value;
    renderPage(elements.pageHost, page, state, {
      onLesson: goToLevel,
      onPage: goToPage,
      now: pageClock,
      initialSearch: headerQuery,
      onSettings: changeSettings,
      onReset: requestFullReset,
      onArchive: () => goToPage("archive"),
      onExport: exportWork,
      onImport: importWork,
      onNote: (levelId, text) => {
        dispatch({
          type: ACTIONS.NOTE_CHANGED,
          levelId,
          text,
          updatedAt: now(),
        });
        const status = elements.pageHost.querySelector("#note-save-status");
        if (status)
          status.textContent = storageWarning
            ? "Note kept in memory; saving to this device is unavailable. Export a backup in Settings."
            : "Note saved.";
        elements.pageHost.querySelector("[data-action='save-note']")?.focus();
      },
    });
    if (page === "settings" && focusedName) {
      [...elements.pageHost.querySelectorAll("input")]
        .find((n) => n.name === focusedName && n.value === focusedValue)
        ?.focus();
    }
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

    const pageLabels = {
      home: "Home",
      trail: "Trail Map",
      shelf: "Study Shelf",
      notes: "Notes",
      mastery: "Mastery",
      portfolio: "Portfolio",
      settings: "Settings",
      archive: "Previous course",
    };
    elements.unitStatus.textContent =
      state.currentPage === "learn"
        ? `Unit ${level.unitId} / Mission ${level.id}`
        : (pageLabels[state.currentPage] ?? "Home");
    elements.xpStatus.textContent = `${progress.trailTokens} Trail Tokens`;
    elements.progressStatus.textContent = `${progress.completed} / ${TOTAL_LEVELS} complete`;
    elements.progressRing.textContent = `${progress.percent}%`;
    elements.progressRing.style.setProperty(
      "--progress",
      `${progress.percent}%`,
    );
    elements.localStatus.textContent = storageWarning
      ? "Saving unavailable"
      : "Saved on this device";
    elements.storageStatus.hidden = !storageWarning;
    elements.storageStatus.textContent = storageWarning ?? "";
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

    const stage = state.currentStage ?? "task";
    const lessonSignature = JSON.stringify([
      level.id,
      stage,
      state.revealedHints[level.id],
      state.practiceHints?.[level.id],
      navigationDisabled,
      Boolean(state.completed[level.id]),
    ]);
    if (renderedLesson !== lessonSignature) {
      renderedLesson = lessonSignature;
      const d = elements.root.ownerDocument;
      const meta = el(d, "div", "", "lesson-meta");
      meta.append(
        el(d, "span", `${level.estimatedMinutes} min · take your time`),
        el(
          d,
          "span",
          `Unit ${level.unitId} · Mission ${level.id} of ${TOTAL_LEVELS}`,
        ),
      );
      if (state.completed[level.id])
        meta.append(el(d, "span", "✓ Completed", "complete-label"));
      elements.lessonHeader.replaceChildren(
        el(
          d,
          "p",
          UNITS.find((u) => u.id === level.unitId)?.title.toUpperCase() ??
            "PYTHON PATH",
          "eyebrow",
        ),
        el(d, "h2", level.title),
        el(d, "p", level.objective),
        meta,
      );
      renderLesson(elements.lessonHost, level, {
        stage,
        revealedHints:
          (stage === "practice" ? state.practiceHints : state.revealedHints)?.[
            level.id
          ] ?? 0,
        onRevealHint: revealHint,
        hintDisabled: navigationDisabled,
        onStage: goToStage,
        showExampleCode: false,
      });
    }
    for (const b of elements.stageNav.querySelectorAll("[data-stage]")) {
      b.classList.toggle("active", b.dataset.stage === stage);
      b.setAttribute(
        "aria-current",
        b.dataset.stage === stage ? "step" : "false",
      );
      b.disabled = navigationDisabled;
    }
    renderCurrentPage();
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
      canAdvance: state.currentStage === "task" && navigation.canAdvance,
      codeChanged:
        runResult?.sourceCode !== undefined &&
        runResult.sourceCode !== currentCode,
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
      canReset:
        state.currentStage !== "learn" && currentCode !== starterCode(level),
      canPrevious: navigation.previous !== null,
      canNext: navigation.canAdvance,
      onRun: runCurrentLevel,
      onStop: stopCurrentRun,
      onReset: requestReset,
      onPrevious: () => goToLevel(navigation.previous),
      onNext: () => goToLevel(navigation.next),
      onRetry: retryRuntime,
    });
    const workedExample = stage === "learn";
    elements.editorHost.classList.toggle("is-worked-example", workedExample);
    elements.editorMount.hidden = workedExample;
    elements.editorFooter.hidden = workedExample;
    elements.exampleCode.hidden = !workedExample;
    elements.exampleCode.textContent = workedExample
      ? level.lesson.example.code
      : "";
    elements.editorTitle.textContent = workedExample
      ? "Worked example · main.py"
      : state.currentStage === "practice"
        ? "Practice · main.py"
        : "Your task · main.py";
    elements.resetButton.hidden = workedExample;
    const savedDraft =
      stage === "practice"
        ? state.practiceDrafts?.[level.id]
        : state.drafts?.[level.id];
    elements.editorContext.textContent = workedExample
      ? "Read the example, predict its output, then run it. In Practice, you will write your own code."
      : stage === "task" && level.challenge.starter.kind === "carry-forward"
        ? "Your previous project work is here. Write the new milestone below it."
        : savedDraft
          ? "Your saved draft is here. Keep building, or use Reset starter for a fresh start."
          : "Write your code below. The comments are a guide; the solution is yours to build.";
    if (!navigationDisabled)
      elements.runButton.textContent = workedExample
        ? "Run example"
        : "Run code";
    const codeShortcut = elements.quickNav.querySelector(
      '[data-shortcut="code"]',
    );
    if (codeShortcut)
      codeShortcut.textContent = workedExample ? "Example" : "Code";
    elements.levelShell.dataset.stage = stage;
    const lineageButton = ensureLineageButton();
    const lineage = selectLineageStatus(state, level);
    lineageButton.hidden =
      state.currentStage !== "task" || !lineage.canUseLatest;
    lineageButton.disabled = state.runtime.status === "running";
    lineageButton.onclick = requestLatestProject;
    editor?.setReadOnly(
      state.currentStage === "learn" ||
        state.runtime.status === "running" ||
        state.runtime.status === "stopping",
    );
  }

  function dispatch(action) {
    const priorLevelId = state.currentLevelId;
    const priorStage = state.currentStage;
    if (
      ((action.type === ACTIONS.SELECT_LEVEL &&
        action.levelId !== priorLevelId) ||
        (action.type === ACTIONS.SELECT_STAGE &&
          action.stage !== priorStage)) &&
      (state.runtime.status === "running" ||
        state.runtime.status === "stopping")
    ) {
      return state;
    }
    if (
      (action.type === ACTIONS.SELECT_LEVEL &&
        action.levelId !== priorLevelId) ||
      action.type === ACTIONS.SELECT_STAGE ||
      action.type === ACTIONS.SELECT_PAGE ||
      action.type === ACTIONS.RESET_DRAFT ||
      action.type === ACTIONS.PROJECT_USE_LATEST
    ) {
      // Drain pending saves before a replacement can supersede the old draft.
      editor?.flush();
    }
    const nextState = reduce(state, action);
    if (nextState === state) {
      return state;
    }
    state = nextState;
    const levelChanged = state.currentLevelId !== priorLevelId;
    const stageChanged = state.currentStage !== priorStage;
    if (
      levelChanged ||
      stageChanged ||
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
    if (levelChanged || stageChanged || draftReset) {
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
    const stage = state.currentStage;
    const validation = getValidation(
      stage === "learn"
        ? level.lesson.validationId
        : stage === "practice"
          ? level.practice.validationId
          : level.challenge.validationId,
    );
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
          void runPreparedLevel({ level, validation, previewInputs, stage });
        },
      });
      return;
    }
    void runPreparedLevel({ level, validation, stage });
  }

  async function runPreparedLevel({ level, validation, previewInputs, stage }) {
    if (
      !runtime ||
      state.runtime.status !== "ready" ||
      stage !== state.currentStage ||
      level.id !== state.currentLevelId
    ) {
      return;
    }
    editor?.flush();
    const code = normalizeEditorCode(editor?.getCode() ?? currentCode);
    saveDraft(code);
    const firstPass = stage === "task" && !state.completed[level.id];
    const runId = ++runSequence;
    dispatch({ type: ACTIONS.RUN_STARTED, levelId: level.id, stage, runId });
    persist();
    const ownership = Symbol("run");
    activeRun = Object.freeze({
      ownership,
      stage,
      runId,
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
        stage,
        runId,
        levelId: level.id,
        requestId,
      });
      const result = await running;
      if (
        activeRun?.ownership !== ownership ||
        requestId !== result.requestId ||
        activeRun.levelId !== state.currentLevelId ||
        activeRun.stage !== state.currentStage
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
        sourceCode: code,
        message:
          normalized.verified && stage !== "task"
            ? stage === "practice"
              ? "Practice complete. Ready to try the independent task?"
              : "Example ran successfully. Try the guided practice next."
            : normalized.message,
        firstPassXp: normalized.verified && firstPass ? level.reward.xp : null,
      };
      const beforeFinished = state;
      const finished = dispatch({
        type: ACTIONS.RUN_FINISHED,
        stage,
        runId,
        levelId: level.id,
        result: presented,
        occurredAt: now(),
      });
      if (finished === beforeFinished || activeRun?.ownership !== ownership) {
        return;
      }
      if (normalized.verified && stage === "task") {
        dispatch({
          type: ACTIONS.LEVEL_PASSED,
          stage,
          runId,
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
        activeRun.levelId !== state.currentLevelId ||
        activeRun.stage !== state.currentStage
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
              stage,
              runId,
              levelId: level.id,
              result: { ...normalized, sourceCode: code },
            })
          : dispatch({
              type: ACTIONS.RUNTIME_STATUS_CHANGED,
              status: state.runtime.status,
              result: { ...normalized, sourceCode: code },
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
      stage: activeRun.stage,
      runId: activeRun.runId,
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

  function refreshActivityDate() {
    if (!started) return;
    const today = selectActivity(state, { now: now() }).today;
    if (
      today !== renderedDay ||
      ["home", "mastery", "trail"].includes(state.currentPage)
    ) {
      renderedDay = today;
      renderCurrentPage();
    }
    const view = elements.root.ownerDocument.defaultView;
    if (activityTimer !== null) view.clearTimeout(activityTimer);
    const date = new Date(now());
    const tomorrow = new Date(date.getTime());
    tomorrow.setHours(24, 0, 1, 0);
    const delay = Math.max(1000, Math.min(86401000, tomorrow - date || 60000));
    activityTimer = view.setTimeout(refreshActivityDate, delay);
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
    for (const b of elements.platformNav.querySelectorAll("[data-page]"))
      b.onclick = () => goToPage(b.dataset.page);
    for (const b of elements.stageNav.querySelectorAll("[data-stage]"))
      b.onclick = () => goToStage(b.dataset.stage);
    elements.viewMap.onclick = () => goToPage("trail");
    elements.brand.onclick = () => goToPage("home");
    elements.brand.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        goToPage("home");
      }
    };
    elements.headerSearch.onsubmit = (event) => {
      event.preventDefault();
      headerQuery = elements.searchInput.value.trim();
      renderedPage = "";
      goToPage("trail");
      elements.pageHost.querySelector(".journey-search-label input")?.focus();
    };
    elements.menuButton.onclick = toggleMenu;
    elements.navBackdrop.onclick = closeMenu;
    elements.root.addEventListener("keydown", handleMenuKeys);
    elements.skipLink.addEventListener("click", skipToMission);
    render();
    elements.root.ownerDocument.addEventListener(
      "visibilitychange",
      refreshActivityDate,
    );
    elements.root.ownerDocument.defaultView.addEventListener(
      "focus",
      refreshActivityDate,
    );
    refreshActivityDate();
    if (state.onboardingComplete) {
      void startRuntime();
    }
  }

  function destroy() {
    if (!started) {
      return;
    }
    started = false;
    const document = elements.root.ownerDocument;
    document.removeEventListener("visibilitychange", refreshActivityDate);
    document.defaultView.removeEventListener("focus", refreshActivityDate);
    if (activityTimer !== null)
      document.defaultView.clearTimeout(activityTimer);
    activityTimer = null;
    if (exportUrl) URL.revokeObjectURL(exportUrl);
    exportUrl = null;
    editor?.flush();
    editor?.destroy();
    editor = null;
    elements.startButton.removeEventListener("click", completeOnboarding);
    elements.root.removeEventListener("keydown", handleMenuKeys);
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
    refreshRoute: renderCurrentPage,
  };
}
