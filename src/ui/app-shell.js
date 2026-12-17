import { el, button, icon } from "./dom.js";

export function createAppShell(root) {
  if (!(root instanceof root.ownerDocument.defaultView.HTMLElement))
    throw new Error("createAppShell requires an HTML root element");
  const d = root.ownerDocument;
  const skipLink = el(d, "a", "Skip to current mission", "skip-link");
  skipLink.href = "#main-content";
  const header = el(d, "header", "", "app-header");
  const brand = el(d, "div", "", "product-mark");
  brand.setAttribute("role", "button");
  brand.tabIndex = 0;
  brand.setAttribute("aria-label", "Trailcraft home");
  const compass = el(d, "span", "", "compass-mark");
  compass.setAttribute("aria-hidden", "true");
  const brandCopy = el(d, "div");
  brandCopy.append(
    el(d, "h1", "Trailcraft"),
    el(d, "p", "LEARN TODAY. BUILD TOMORROW.", "brand-tagline"),
  );
  brand.append(compass, brandCopy);
  const menuButton = button(d, "☰", null, "menu-button secondary-button");
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "app-sidebar");
  const breadcrumb = el(d, "div", "", "header-breadcrumb");
  const unitStatus = el(d, "p", "", "unit-status");
  const runtimeStatus = el(d, "p", "", "runtime-status");
  runtimeStatus.setAttribute("aria-live", "polite");
  const runtimeDiagnosticText = el(d, "p", "", "runtime-diagnostic-text");
  const runtimeDiagnostic = el(d, "details", "", "runtime-diagnostic");
  runtimeDiagnostic.hidden = true;
  runtimeDiagnostic.append(
    el(d, "summary", "Technical diagnostic"),
    runtimeDiagnosticText,
  );
  breadcrumb.append(unitStatus, runtimeStatus, runtimeDiagnostic);
  const localStatus = el(d, "div", "Saved on this device", "local-status");
  const headerSearch = el(d, "form", "", "header-search");
  headerSearch.setAttribute("role", "search");
  const searchInput = el(d, "input");
  searchInput.type = "search";
  searchInput.placeholder = "Search lessons, topics, or skills…";
  searchInput.setAttribute("aria-label", "Search all missions");
  const searchButton = button(d, "Search", null, "header-search-submit");
  searchButton.type = "submit";
  headerSearch.append(icon(d, "search"), searchInput, searchButton);
  header.append(menuButton, brand, headerSearch, breadcrumb, localStatus);
  const sidebar = el(d, "aside", "", "app-sidebar");
  sidebar.id = "app-sidebar";
  const platformNav = el(d, "nav", "", "platform-nav");
  platformNav.setAttribute("aria-label", "Trailcraft sections");
  const navButtons = {};
  for (const [page, label] of [
    ["home", "Home"],
    ["learn", "Learn"],
    ["trail", "Trail Map"],
    ["shelf", "Study Shelf"],
    ["notes", "Notes"],
    ["mastery", "Mastery"],
    ["portfolio", "Portfolio"],
    ["settings", "Settings"],
  ]) {
    const b = button(d, "", null, "platform-button");
    b.dataset.page = page;
    b.append(icon(d, page), el(d, "span", label));
    platformNav.append(b);
    navButtons[page] = b;
  }
  const sidebarProgress = el(d, "div", "", "sidebar-progress");
  const progressRing = el(d, "div", "0%", "progress-ring small-ring");
  const progressStatus = el(d, "p", "", "progress-status");
  const xpStatus = el(d, "p", "", "xp-status");
  const progressText = el(d, "div");
  progressText.append(progressStatus, xpStatus);
  const progressLine = el(d, "div", "", "progress-line");
  progressLine.append(progressRing, progressText);
  const viewMap = button(d, "View trail map →", null);
  viewMap.dataset.page = "trail";
  sidebarProgress.append(
    el(d, "p", "Your progress", "muted"),
    progressLine,
    viewMap,
  );
  const sidebarArt = el(d, "div", "", "sidebar-art");
  sidebarArt.append(el(d, "p", "Small steps today.\nA brighter tomorrow."));
  sidebar.append(
    platformNav,
    sidebarProgress,
    sidebarArt,
    el(d, "p", "TRAILCRAFT · LOCAL LEARNING", "sidebar-footer"),
  );
  const navBackdrop = button(d, "", null, "nav-backdrop");
  navBackdrop.hidden = true;
  navBackdrop.setAttribute("aria-label", "Close navigation");
  const main = el(d, "main", "", "main-content");
  main.id = "main-content";
  main.tabIndex = -1;
  const onboardingHost = el(d, "section", "", "onboarding-card field-card");
  onboardingHost.setAttribute("aria-label", "Welcome to Trailcraft");
  const startButton = button(d, "Start learning →", null, "primary-button");
  const pageHost = el(d, "div", "", "page-host");
  const levelShell = el(d, "div", "", "lesson-page");
  levelShell.hidden = true;
  const lessonHeader = el(d, "header", "", "lesson-header");
  const stageNav = el(d, "nav", "", "stage-nav");
  stageNav.setAttribute("aria-label", "Lesson stages");
  for (const [stage, label, n] of [
    ["learn", "Learn", "01"],
    ["practice", "Practice", "02"],
    ["task", "Your task", "03"],
  ]) {
    const b = button(d, "", null, "stage-button");
    b.dataset.stage = stage;
    b.append(el(d, "span", n, "stage-number"), el(d, "span", label));
    stageNav.append(b);
  }
  const lessonHost = el(d, "div", "", "lesson-host");
  const instructionCard = el(d, "section", "", "instruction-card field-card");
  instructionCard.setAttribute("aria-label", "Mission instructions");
  instructionCard.append(stageNav, lessonHost);
  const editorHost = el(d, "section", "", "editor-region field-card");
  editorHost.id = "editor-region";
  editorHost.setAttribute("aria-label", "Python code editor");
  const editorHeader = el(d, "header", "", "editor-header");
  const editorTitle = el(d, "h2", "main.py");
  const editorContext = el(d, "p", "", "editor-context");
  const exampleCode = el(d, "pre", "", "worked-example-code");
  exampleCode.hidden = true;
  exampleCode.setAttribute("aria-label", "Worked example Python code");
  const runButton = button(d, "Run", null, "primary-button");
  runButton.disabled = true;
  const resetButton = button(d, "Reset starter", null);
  const controlsHost = el(d, "div", "", "run-controls");
  controlsHost.setAttribute("aria-label", "Run controls");
  controlsHost.append(resetButton, runButton);
  editorHeader.append(editorTitle, controlsHost);
  const editorMount = el(d, "div", "", "editor-mount");
  const editorPositionStatus = el(
    d,
    "p",
    "Ln 1, Col 1",
    "editor-position-status",
  );
  const editorTabModeStatus = el(
    d,
    "p",
    "Ctrl+Enter to run · Ctrl+M lets Tab leave the editor.",
    "editor-tab-mode-status",
  );
  editorTabModeStatus.setAttribute("aria-live", "polite");
  const editorFooter = el(d, "div", "", "editor-footer");
  editorFooter.append(editorPositionStatus, editorTabModeStatus);
  editorHost.append(
    editorHeader,
    editorContext,
    exampleCode,
    editorMount,
    editorFooter,
  );
  const consoleHost = el(d, "section", "", "console-region field-card");
  consoleHost.id = "console-region";
  consoleHost.setAttribute("aria-label", "Program console");
  const stdout = el(
    d,
    "pre",
    "Run your code to see the result.",
    "console-output stdout",
  );
  stdout.setAttribute("aria-label", "Your program’s output");
  stdout.setAttribute("role", "region");
  const stderr = el(d, "pre", "", "console-output stderr");
  stderr.setAttribute("aria-label", "Errors and helpful hints");
  stderr.setAttribute("role", "region");
  const stderrLabel = el(
    d,
    "p",
    "Errors and helpful hints",
    "console-label stderr-label",
  );
  const inputTranscript = el(d, "div", "", "input-transcript");
  inputTranscript.setAttribute("aria-label", "Input transcript");
  inputTranscript.setAttribute("role", "region");
  consoleHost.append(
    el(d, "h2", "›_  Output"),
    stdout,
    stderrLabel,
    stderr,
    inputTranscript,
  );
  const feedbackHost = el(d, "section", "", "feedback-host");
  feedbackHost.id = "feedback-region";
  feedbackHost.setAttribute("aria-live", "polite");
  feedbackHost.setAttribute("role", "status");
  feedbackHost.setAttribute("aria-label", "Run feedback");
  const previousButton = button(d, "← Previous mission", null);
  const nextButton = button(d, "Next mission →", null, "primary-button");
  previousButton.disabled = true;
  nextButton.disabled = true;
  const navigationHost = el(d, "nav", "", "level-navigation");
  navigationHost.setAttribute("aria-label", "Level navigation");
  navigationHost.append(previousButton, nextButton);
  const workspace = el(d, "section", "", "workspace");
  workspace.setAttribute("aria-label", "Code and results");
  workspace.tabIndex = -1;
  workspace.append(editorHost, consoleHost, feedbackHost);
  const quickNav = el(d, "nav", "", "mobile-workspace-nav");
  quickNav.setAttribute("aria-label", "Workspace shortcuts");
  for (const [label, target] of [
    ["Instructions", instructionCard],
    ["Code", editorHost],
    ["Output", consoleHost],
  ]) {
    const shortcut = button(d, label, () => {
      target.scrollIntoView({ block: "start" });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
    shortcut.dataset.shortcut = label.toLowerCase();
    quickNav.append(shortcut);
  }
  const lessonGrid = el(d, "div", "", "lesson-grid");
  lessonGrid.append(instructionCard, workspace);
  levelShell.append(lessonHeader, quickNav, lessonGrid, navigationHost);
  main.append(onboardingHost, levelShell, pageHost);
  const dialogHost = el(d, "div");
  dialogHost.id = "dialog-host";
  const storageStatus = el(d, "p", "", "storage-status");
  storageStatus.hidden = true;
  storageStatus.setAttribute("role", "alert");
  const shell = el(d, "div", "", "app-body");
  shell.append(sidebar, main);
  root.replaceChildren(
    skipLink,
    header,
    storageStatus,
    shell,
    navBackdrop,
    dialogHost,
  );
  const mapHost = el(d, "div");
  const unitSelector = el(d, "div");
  const allLevelsButton = viewMap;
  const trailNav = sidebar;
  return {
    root,
    skipLink,
    header,
    brand,
    headerSearch,
    searchInput,
    sidebar,
    menuButton,
    navBackdrop,
    viewMap,
    storageStatus,
    localStatus,
    runtimeStatus,
    runtimeDiagnostic,
    runtimeDiagnosticText,
    unitStatus,
    xpStatus,
    progressStatus,
    progressRing,
    platformNav,
    ...Object.fromEntries(
      Object.entries(navButtons).map(([k, v]) => [`${k}Button`, v]),
    ),
    learnButton: navButtons.learn,
    trailButton: navButtons.trail,
    studyShelfButton: navButtons.shelf,
    settingsButton: navButtons.settings,
    onboardingHost,
    startButton,
    levelShell,
    pageHost,
    lessonHeader,
    stageNav,
    instructionCard,
    trailNav,
    mapHost,
    unitSelector,
    allLevelsButton,
    main,
    lessonHost,
    editorHost,
    editorMount,
    editorHeader,
    editorTitle,
    editorContext,
    exampleCode,
    editorFooter,
    quickNav,
    editorPositionStatus,
    editorTabModeStatus,
    controlsHost,
    runButton,
    resetButton,
    consoleHost,
    stdout,
    stderr,
    stderrLabel,
    inputTranscript,
    feedbackHost,
    previousButton,
    nextButton,
    navigationHost,
    workspace,
    dialogHost,
  };
}
