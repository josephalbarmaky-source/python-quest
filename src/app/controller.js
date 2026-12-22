import { restoreCourse } from "../persistence/restore-course.js";
import { getValidation, getLevel } from "../curriculum/index.js";
import { createEditor } from "../editor/create-editor.js";
import { wordKeys } from "../editor/code-keys.js";
import { createKeyBar } from "../ui/key-bar.js";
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
import { createChat } from "../ui/chat-view.js";
import { renderExpected, renderOutput } from "../ui/console-view.js";
import { openDestructiveDialog, openDialog } from "../ui/dialog.js";
import { renderEditorControls } from "../ui/editor-view.js";
import { renderFeedback } from "../ui/feedback-view.js";
import { renderLesson, renderMissionHeader } from "../ui/lesson-view.js";
import { renderPage } from "../ui/page-views.js";
import { MAX_INPUT_VALUES } from "../runtime/protocol.js";
import { TOTAL_LEVELS, UNITS } from "../curriculum/structure.js";

const STORAGE_WARNING = "Progress cannot be saved in this browser session";
const WIDE_LAYOUT = "(min-width: 1200px)";
const NARROW_LAYOUT = "(max-width: 899px)";
const STAGE_FILES = {
  learn: "example.py",
  practice: "practice.py",
  task: "task.py",
};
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

// One answer per line. A trailing line break does not add an empty answer.
function readInputs(text) {
  const lines = text.replace(/\r?\n$/, "").split(/\r?\n/);
  return lines.slice(0, MAX_INPUT_VALUES);
}

function sampleFor(level, stage) {
  if (stage === "practice") return level.practice.sample;
  if (stage === "task") return level.challenge.sample;
  const { example } = level.lesson;
  return {
    inputs: example.inputs ?? [],
    stdout: example.stdout,
    seedFiles: Object.fromEntries(
      Object.entries(example.seedFiles ?? {}).filter(([path]) =>
        example.code.includes(path),
      ),
    ),
    outputFiles: {},
  };
}

function runtimeMessage(state, restartingAfterInterruption = false) {
  switch (state.runtime.status) {
    case "failed":
      return "Python did not start";
    case "running":
      return "Running your code…";
    case "stopping":
      return "Stopping…";
    case "ready":
      return "Python ready";
    case "restarting":
    case "loading":
      return restartingAfterInterruption
        ? "Stopped. Restarting Python…"
        : "Loading Python…";
    default:
      return state.onboardingComplete
        ? "Loading Python…"
        : "Python starts with your first mission";
  }
}

export function createController({
  elements,
  initialState,
  storage,
  runtime = null,
  host = null,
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
  // The Input box: null follows the sample, a string is the learner's own text.
  let typedInput = null;
  // The extra test that failed last, shown in place of the sample.
  let failedTest = null;
  let renderedInput = null;
  let chat = null;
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

  let chatOverEditor = false;
  let wideLayout = null;
  let narrowLayout = null;
  let keyBar = null;

  function matches(query) {
    return (
      elements.root.ownerDocument.defaultView.matchMedia?.(query).matches ===
      true
    );
  }

  function showPane(pane) {
    elements.levelShell.dataset.pane = pane;
  }

  // While typing on a phone, the keyboard covers the lower half of the screen,
  // so the layout moves the code and its keys to the top.
  function setTyping(typing) {
    elements.levelShell.dataset.typing = String(typing);
    if (!typing || !matches(NARROW_LAYOUT)) return;
    showPane("mission");
    if (currentCode === starterCode(selectCurrentLevel(state)))
      elements.root.ownerDocument.defaultView.setTimeout(
        () => editor?.moveToEnd(),
        0,
      );
  }

  function stopTyping() {
    const focused = elements.root.ownerDocument.activeElement;
    if (elements.editorMount.contains(focused)) focused.blur();
    setTyping(false);
  }

  function applyNarrowLayout() {
    editor?.setWrapping(matches(NARROW_LAYOUT));
    render();
  }

  function openHints() {
    stopTyping();
    showPane("mission");
    const hint = elements.lessonHost.querySelector("[data-action='show-hint']");
    if (hint && !hint.hidden) hint.click();
    else
      elements.lessonHost
        .querySelector(".mission-hints")
        ?.scrollIntoView?.({ block: "nearest" });
  }

  function renderChatPanel() {
    const open = matches(WIDE_LAYOUT) ? chat.isOpen(true) : chatOverEditor;
    elements.levelShell.dataset.chat = open ? "open" : "closed";
    elements.chatToggle.setAttribute("aria-expanded", String(open));
  }

  // On smaller windows the chat lies over the editor, so it always starts
  // closed there. Only the choice made on a wide window is remembered.
  function setChatOpen(open) {
    if (matches(WIDE_LAYOUT)) chat.setOpen(open);
    else {
      chatOverEditor = open;
      renderChatPanel();
    }
  }

  function askChat(question) {
    if (matches(NARROW_LAYOUT)) showPane("chat");
    else setChatOpen(true);
    void chat.ask(question);
  }

  function chatContext() {
    const level = selectCurrentLevel(state);
    const result = state.runtime.result;
    const run = result && {
      passed: result.status === "passed",
      message: result.message,
      input: result.check?.inputs ?? [],
      expected: result.check?.expected ?? null,
      output: result.check?.actual ?? result.visible?.stdout ?? "",
      error: result.check?.error?.message ?? result.visible?.error?.traceback,
    };
    return { level, stage: state.currentStage, code: currentCode, run };
  }

  function resetInput() {
    typedInput = null;
    failedTest = null;
  }

  function goToLevel(levelId) {
    if (typeof levelId === "string") {
      try {
        levelId = getLevel(levelId).id;
      } catch {
        return;
      }
    }
    if (typeof navigate === "function") {
      navigate(levelId);
    } else {
      dispatch({ type: ACTIONS.SELECT_LEVEL, levelId });
      dispatch({ type: ACTIONS.SELECT_PAGE, page: "learn" });
    }
  }

  function revealHint(event) {
    const hadFocus =
      event?.currentTarget === elements.root.ownerDocument.activeElement;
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
    if (matches(NARROW_LAYOUT)) showPane("mission");
    const next = elements.lessonHost.querySelector("[data-action='show-hint']");
    elements.lessonHost
      .querySelector(".mission-hints")
      ?.scrollIntoView?.({ block: "nearest" });
    if (hadFocus && next && !next.disabled) next.focus();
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
      title: "Reset your code?",
      description:
        "This replaces your code with the starter comments. Your progress and tokens stay the same.",
      confirmLabel: "Reset code",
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
      title: "Use your newest code from the last step?",
      description:
        "You changed the previous project step after starting this one. This replaces all the code here with that newer version.",
      confirmLabel: "Use newest code",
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
      button.textContent = "Use newest previous step";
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
    if (open) elements.notesButton.focus();
  }
  function handleMenuKeys(event) {
    if (event.key === "Tab" && elements.root.dataset.menuOpen === "true") {
      const controls = [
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
      // The first pass checks the file and asks. Only the second one saves.
      let question = "";
      restoreCourse(storage, text, (message) => {
        question = message;
        return false;
      });
      const agreed = await new Promise((resolve) => {
        openDialog(elements.dialogHost, {
          title: "Import saved work?",
          description: question,
          confirmLabel: "Import",
          onConfirm: () => resolve(true),
          onCancel: () => resolve(false),
        });
      });
      if (!agreed || !restoreCourse(storage, text, () => true)) {
        status.textContent = "Import cancelled.";
        return;
      }
      status.textContent = "Saved work imported. Reloading…";
      await storage.flush?.();
      doc.defaultView.location.reload();
    } catch (error) {
      status.textContent =
        error.message || "Import failed. Keep the original backup.";
    }
  }
  async function exportToHost(status) {
    const show = (text) => {
      if (!status) return;
      status.hidden = false;
      status.textContent = text;
    };
    try {
      editor?.flush();
      const saved = await host.saveFile(
        "trailcraft-backup.json",
        JSON.stringify(serializeProgress(state), null, 2),
      );
      show(saved ? "Backup saved." : "Backup cancelled.");
    } catch {
      show(
        "This app could not save the file. Your work is still here. Try a web browser on a computer.",
      );
    }
  }
  function exportWork() {
    const status = elements.pageHost.querySelector("#export-status");
    if (host?.saveFile) {
      void exportToHost(status);
      return;
    }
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
    elements.levelShell.hidden = page !== "learn";
    if (elements.root.dataset.page !== page) closeMenu();
    elements.root.dataset.page = page;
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

  function render() {
    const level = selectCurrentLevel(state);
    const progress = selectProgress(state);
    const navigation = selectNavigation(state);
    const navigationDisabled =
      state.runtime.status === "running" || state.runtime.status === "stopping";
    const attributes = selectRootAttributes(state);
    const runResult = state.runtime.result;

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
        ? `Mission ${level.id} of ${TOTAL_LEVELS}`
        : (pageLabels[state.currentPage] ?? "Home");
    elements.xpStatus.textContent = `${progress.trailTokens} tokens`;
    elements.progressStatus.textContent = `${progress.completed} / ${TOTAL_LEVELS} done`;
    elements.localStatus.textContent = storageWarning
      ? "Saving unavailable"
      : (storage?.describe?.() ?? "Saved on this device");
    const warning = storageWarning ?? storage?.warning?.() ?? "";
    elements.storageStatus.hidden = !warning;
    if (elements.storageStatus.textContent !== warning)
      elements.storageStatus.textContent = warning;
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
    elements.root.dataset.runtime = state.runtime.status;

    const stage = state.currentStage ?? "task";
    const lessonSignature = JSON.stringify([
      level.id,
      stage,
      state.revealedHints[level.id],
      state.practiceHints?.[level.id],
      navigationDisabled,
      Boolean(state.completed[level.id]),
      matches(NARROW_LAYOUT),
    ]);
    if (renderedLesson !== lessonSignature) {
      renderedLesson = lessonSignature;
      const completed = Boolean(state.completed[level.id]);
      renderMissionHeader(elements.lessonHeader, level, {
        unit: UNITS.find((unit) => unit.id === level.unitId),
        completed,
      });
      renderLesson(elements.lessonHost, level, {
        stage,
        completed,
        revealedHints:
          (stage === "practice" ? state.practiceHints : state.revealedHints)?.[
            level.id
          ] ?? 0,
        onRevealHint: revealHint,
        hintDisabled: navigationDisabled,
        onStage: goToStage,
        compact: matches(NARROW_LAYOUT),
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
    renderResults(level, stage, runResult, navigation);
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
    elements.resetButton.hidden = stage === "learn";
    const narrow = matches(NARROW_LAYOUT);
    elements.hintTool.hidden = stage === "learn";
    elements.hintTool.disabled = navigationDisabled;
    // The same sheet holds the program's input, which can be changed first.
    const takesInput = sampleFor(level, stage).inputs.length > 0;
    elements.resultTool.hidden = !runResult && !takesInput;
    elements.resultTool.lastElementChild.textContent = runResult
      ? "Result"
      : "Input";
    if (stage !== "learn") keyBar?.setWords(wordKeys(level, stage));
    elements.editorContext.textContent = narrow
      ? stage === "learn"
        ? "Example code. Guess what it prints, then tap Run."
        : "Tap below and write your code."
      : stage === "learn"
        ? `${STAGE_FILES.learn} — read it, guess what it prints, then select Run`
        : `${STAGE_FILES[stage]} — write your code below, then select Run`;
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
    chat?.setMission(`${level.key}|${stage}`);
  }

  function renderResults(level, stage, result, navigation) {
    const base = sampleFor(level, stage);
    const shownFor =
      typedInput !== null ? "typed" : failedTest ? "test" : "sample";
    const sample = failedTest
      ? {
          ...base,
          inputs: failedTest.inputs,
          stdout: failedTest.expected ?? base.stdout,
        }
      : base;
    const inputText = typedInput ?? sample.inputs.join("\n");
    elements.inputColumn.hidden = base.inputs.length === 0;
    if (renderedInput !== inputText) {
      renderedInput = inputText;
      if (elements.programInput.value !== inputText)
        elements.programInput.value = inputText;
    }
    elements.inputLabel.textContent =
      shownFor === "test" ? "Input that failed" : "Input";
    elements.sampleButton.hidden = shownFor === "sample";
    elements.inputHelp.hidden = shownFor !== "sample";
    renderExpected(elements, {
      sample,
      forInput: shownFor === "typed" ? "For the sample input" : "",
    });
    const running = ["running", "stopping"].includes(state.runtime.status);
    const check = result?.check;
    const stdout = check?.hidden
      ? (check.actual ?? "")
      : (result?.visible?.stdout ?? "");
    const error = check?.hidden ? check.error : result?.visible?.error;
    const sameCase = result?.shownFor === shownFor;
    const codeChanged =
      result?.sourceCode !== undefined && result.sourceCode !== currentCode;
    renderOutput(elements, {
      stdout,
      prompts: (result?.visible?.inputs ?? [])
        .filter(({ prompt }) => prompt?.trim())
        .map(({ prompt, answer }) => `${prompt}${answer}`),
      error,
      expected:
        result && sameCase && shownFor !== "typed" ? sample.stdout : null,
      file: check?.path ? { path: check.path, contents: check.actual } : null,
      running,
      hasRun: Boolean(result),
      stale: codeChanged || !sameCase,
    });
    const passed = result?.status === "passed";
    const exercise = stage === "practice" ? level.practice : level.challenge;
    const hintsLeft =
      stage !== "learn" &&
      ((stage === "practice" ? state.practiceHints : state.revealedHints)?.[
        level.id
      ] ?? 0) < exercise.hints.length;
    const next = {
      learn: ["Start practice", () => goToStage("practice")],
      practice: ["Go to the task", () => goToStage("task")],
      task: navigation.canAdvance
        ? ["Next mission", () => goToLevel(navigation.next)]
        : [],
    }[stage];
    renderFeedback(elements.feedbackHost, {
      status: running
        ? "running"
        : passed
          ? "passed"
          : result
            ? "failed"
            : "idle",
      message: running ? "Running your code…" : (result?.message ?? ""),
      detail: running ? "" : (result?.detail ?? ""),
      failureCode: running ? null : (result?.failureCode ?? null),
      firstPassXp: result?.firstPassXp ?? null,
      badge: result?.badge ?? null,
      codeChanged: !running && codeChanged,
      nextLabel: passed && !running ? next[0] : null,
      onNext: next[1],
      onBack: result && !passed && !running ? () => showPane("mission") : null,
      onShowHint:
        result && !passed && !running && hintsLeft ? revealHint : null,
      onAskChat:
        result && !passed && !running && chat?.isConnected()
          ? () => askChat("Why did my code not pass?")
          : null,
    });
  }

  // Say where to look, using only facts from the run itself.
  function describeResult(normalized, { stage, previewed }) {
    if (normalized.verified) return "";
    if (normalized.check?.hidden)
      return normalized.check.message
        ? `${normalized.check.message} The input that failed is below.`
        : "The input that failed is below.";
    if (normalized.category === "visible-mismatch") {
      if (previewed)
        return "The check uses the sample input. Switch back to it to compare.";
      return normalized.check?.path || stage === "learn"
        ? ""
        : "Compare your output with the expected output.";
    }
    const trace = normalized.visible.error?.traceback ?? "";
    const line = [...trace.matchAll(/line (\d+)/gi)].at(-1)?.[1];
    return line ? `Look at line ${line}.` : "";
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
      beginCourse(action);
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
    if (levelChanged || stageChanged) {
      showPane("mission");
    }
    if (levelChanged || stageChanged) resetInput();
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
    beginCourse(action);
    return state;
  }

  // Opening a lesson is all it takes to begin the course.
  function beginCourse(action) {
    if (
      action.type === ACTIONS.SELECT_PAGE &&
      state.currentPage === "learn" &&
      !state.onboardingComplete
    )
      completeOnboarding();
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
    const previewInputs =
      typedInput !== null ? readInputs(typedInput) : failedTest?.inputs;
    if (matches(NARROW_LAYOUT)) {
      stopTyping();
      showPane("output");
    }
    void runPreparedLevel({ level, validation, previewInputs, stage });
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
    const shownFor =
      typedInput !== null ? "typed" : failedTest ? "test" : "sample";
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
      const passedMessage = {
        learn: "The example ran. Now try it yourself.",
        practice: "Practice done. You are ready for the task.",
        task: normalized.message,
      }[stage];
      if (normalized.check?.hidden) {
        failedTest = normalized.check;
        typedInput = null;
      }
      const presented = {
        ...normalized,
        sourceCode: code,
        shownFor: normalized.check?.hidden ? "test" : shownFor,
        message: normalized.verified ? passedMessage : normalized.message,
        detail: describeResult(normalized, {
          stage,
          previewed: normalized.previewed,
        }),
        firstPassXp: normalized.verified && firstPass ? level.reward.xp : null,
        badge: normalized.verified && firstPass ? level.reward.badgeId : null,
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
              result: { ...normalized, sourceCode: code, shownFor },
            })
          : dispatch({
              type: ACTIONS.RUNTIME_STATUS_CHANGED,
              status: state.runtime.status,
              result: { ...normalized, sourceCode: code, shownFor },
            });
      if (finished === beforeFinished) return;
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
    chat = createChat({
      host: elements.chatHost,
      storage,
      getContext: chatContext,
      assistant: host?.assistant ?? null,
      onChange: () => {
        renderChatPanel();
        render();
      },
      onClose: () => {
        setChatOpen(false);
        if (matches(NARROW_LAYOUT)) {
          showPane("mission");
          elements.askTool.focus();
        } else elements.chatToggle.focus();
      },
    });
    storage?.subscribe?.(() => started && render());
    renderChatPanel();
    showPane("mission");
    elements.chatToggle.onclick = () =>
      setChatOpen(elements.levelShell.dataset.chat !== "open");
    wideLayout =
      elements.root.ownerDocument.defaultView.matchMedia?.(WIDE_LAYOUT);
    wideLayout?.addEventListener?.("change", renderChatPanel);
    narrowLayout =
      elements.root.ownerDocument.defaultView.matchMedia?.(NARROW_LAYOUT);
    narrowLayout?.addEventListener?.("change", applyNarrowLayout);
    elements.homeLink.onclick = () => goToPage("home");
    elements.doneButton.onclick = stopTyping;
    elements.hintTool.onclick = openHints;
    elements.askTool.onclick = () => showPane("chat");
    elements.resultTool.onclick = () => showPane("output");
    elements.closeResults.onclick = () => {
      showPane("mission");
      elements.resultTool.focus();
    };
    keyBar = createKeyBar(elements.keyBarHost, {
      onInsert: (text) => editor?.insert(text),
      onUndo: () => editor?.undo(),
    });
    elements.editorMount.addEventListener("focusin", () => {
      if (state.currentStage !== "learn") setTyping(true);
    });
    elements.editorMount.addEventListener("focusout", (event) => {
      if (!elements.editorHost.contains(event.relatedTarget)) setTyping(false);
    });
    elements.programInput.oninput = () => {
      const { value } = elements.programInput;
      failedTest = null;
      const sample = sampleFor(selectCurrentLevel(state), state.currentStage);
      typedInput = value === sample.inputs.join("\n") ? null : value;
      renderedInput = value;
      render();
    };
    elements.sampleButton.onclick = () => {
      resetInput();
      render();
      elements.programInput.focus();
    };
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
          ? "Tab now moves out of the editor (Ctrl+M to change)"
          : "";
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
    editor.setWrapping(matches(NARROW_LAYOUT));
    for (const b of elements.platformNav.querySelectorAll("[data-page]"))
      b.onclick = () => goToPage(b.dataset.page);
    for (const b of elements.stageNav.querySelectorAll("[data-stage]"))
      b.onclick = () => goToStage(b.dataset.stage);
    elements.brand.onclick = () => goToPage("home");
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
    chat?.destroy();
    narrowLayout?.removeEventListener?.("change", applyNarrowLayout);
    wideLayout?.removeEventListener?.("change", renderChatPanel);
    chat = null;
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
