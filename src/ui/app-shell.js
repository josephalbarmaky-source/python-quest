import { el, button, icon, iconButton } from "./dom.js";

const PAGES = [
  ["home", "Home"],
  ["learn", "Learn"],
  ["trail", "Trail Map"],
  ["shelf", "Study Shelf"],
  ["notes", "Notes"],
  ["mastery", "Mastery"],
  ["portfolio", "Portfolio"],
  ["settings", "Settings"],
];
const STAGE_TABS = [
  ["learn", "Example"],
  ["practice", "Practice"],
  ["task", "Task"],
];

function region(d, className, id, label) {
  const node = el(d, "section", "", className);
  node.id = id;
  node.setAttribute("aria-label", label);
  return node;
}

// The window is a fixed frame: title bar, activity bar, content, status bar.
// Nothing in it makes the page itself scroll.
export function createAppShell(root) {
  if (!(root instanceof root.ownerDocument.defaultView.HTMLElement))
    throw new Error("createAppShell requires an HTML root element");
  const d = root.ownerDocument;
  const skipLink = el(d, "a", "Skip to the main area", "skip-link");
  skipLink.href = "#main-content";

  const header = el(d, "header", "", "title-bar app-header");
  // On a phone the sections are a bar along the bottom, and this opens the rest.
  const menuButton = button(d, "", null, "platform-button menu-button");
  menuButton.append(icon(d, "menu"), el(d, "span", "More", "platform-label"));
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "app-sidebar");
  const brand = button(d, "", null, "brand");
  brand.setAttribute("aria-label", "Trailcraft home");
  brand.append(icon(d, "trail"), el(d, "span", "Trailcraft"));
  const headerSearch = el(d, "form", "", "command-center");
  headerSearch.setAttribute("role", "search");
  const searchInput = el(d, "input");
  searchInput.type = "search";
  searchInput.placeholder = "Search missions";
  searchInput.setAttribute("aria-label", "Search all missions");
  headerSearch.append(icon(d, "search"), searchInput);
  const chatToggle = iconButton(d, "chat", "Show or hide the chat", null);
  chatToggle.classList.add("chat-toggle");
  chatToggle.setAttribute("aria-controls", "chat-panel");
  header.append(brand, headerSearch, chatToggle);

  const sidebar = el(d, "aside", "", "activity-bar");
  sidebar.id = "app-sidebar";
  const platformNav = el(d, "nav", "", "platform-nav");
  platformNav.setAttribute("aria-label", "Trailcraft sections");
  const navButtons = {};
  for (const [page, label] of PAGES) {
    const b = button(d, "", null, "platform-button");
    b.dataset.page = page;
    b.title = label;
    b.append(icon(d, page), el(d, "span", label, "platform-label"));
    platformNav.append(b);
    navButtons[page] = b;
  }
  platformNav.append(menuButton);
  sidebar.append(platformNav);
  const navBackdrop = button(d, "", null, "nav-backdrop");
  navBackdrop.hidden = true;
  navBackdrop.setAttribute("aria-label", "Close navigation");

  const main = el(d, "main", "", "main-content");
  main.id = "main-content";
  main.tabIndex = -1;
  const pageHost = el(d, "div", "", "page-host");
  const levelShell = el(d, "div", "", "workbench");
  levelShell.hidden = true;

  const missionPanel = region(
    d,
    "mission-panel",
    "mission-panel",
    "Mission instructions",
  );
  const lessonHeader = el(d, "header", "", "mission-header");
  const lessonHost = el(d, "div", "", "mission-body");
  lessonHost.tabIndex = 0;
  const previousButton = button(d, "", null);
  previousButton.append(icon(d, "previous"), el(d, "span", "Previous"));
  previousButton.setAttribute("aria-label", "Previous mission");
  const nextButton = button(d, "", null);
  nextButton.append(el(d, "span", "Next"), icon(d, "next"));
  nextButton.setAttribute("aria-label", "Next mission");
  previousButton.disabled = true;
  nextButton.disabled = true;
  const navigationHost = el(d, "nav", "", "mission-navigation");
  navigationHost.setAttribute("aria-label", "Level navigation");
  navigationHost.append(previousButton, nextButton);
  const homeLink = iconButton(d, "home", "Back to Home", null, "home-link");
  missionPanel.append(homeLink, lessonHeader, lessonHost, navigationHost);

  const workspace = el(d, "div", "", "editor-column");
  const editorHost = region(
    d,
    "editor-group",
    "editor-region",
    "Python code editor",
  );
  const stageNav = el(d, "nav", "", "editor-tabs");
  stageNav.setAttribute("aria-label", "Lesson stages");
  STAGE_TABS.forEach(([stage, label], index) => {
    const b = button(d, "", null, "editor-tab");
    b.dataset.stage = stage;
    b.append(
      el(d, "span", String(index + 1), "tab-number"),
      el(d, "span", label),
    );
    stageNav.append(b);
  });
  const runButton = button(d, "Run", null, "primary-button run-button");
  runButton.disabled = true;
  const resetButton = button(d, "Reset", null, "quiet-button");
  resetButton.title = "Replace your code with the starter comments";
  const controlsHost = el(d, "div", "", "run-controls");
  controlsHost.setAttribute("role", "group");
  controlsHost.setAttribute("aria-label", "Run controls");
  // The phone's action bar: Run is always there, with help beside it.
  const tool = (kind, label) => {
    const b = button(d, "", null, "tool-button");
    b.append(icon(d, kind), el(d, "span", label));
    return b;
  };
  const doneButton = button(d, "Done typing", null, "quiet-button done-button");
  const hintTool = tool("hint", "Hint");
  const askTool = tool("chat", "Ask");
  const resultTool = tool("practice", "Result");
  controlsHost.append(
    doneButton,
    hintTool,
    askTool,
    resultTool,
    resetButton,
    runButton,
  );
  const editorHeader = el(d, "header", "", "editor-header");
  editorHeader.append(stageNav, controlsHost);
  const editorContext = el(d, "p", "", "breadcrumbs");
  const editorMount = el(d, "div", "", "editor-mount");
  const keyBarHost = el(d, "div", "", "key-bar");
  keyBarHost.setAttribute("role", "group");
  keyBarHost.setAttribute("aria-label", "Code keys");
  editorHost.append(editorHeader, editorContext, keyBarHost, editorMount);

  const consoleHost = region(d, "result-panel", "console-region", "Results");
  const inputColumn = el(d, "section", "", "result-column input-column");
  const inputLabel = el(d, "label", "Input", "result-title");
  inputLabel.htmlFor = "program-input";
  const programInput = el(d, "textarea", "", "program-input");
  programInput.id = "program-input";
  programInput.spellcheck = false;
  programInput.setAttribute("autocapitalize", "off");
  programInput.setAttribute("aria-describedby", "program-input-help");
  const inputHelp = el(d, "p", "One answer per line", "result-help");
  inputHelp.id = "program-input-help";
  const sampleButton = button(d, "Use the sample", null, "text-link");
  sampleButton.hidden = true;
  const inputHeader = el(d, "div", "", "result-heading");
  inputHeader.append(inputLabel, inputHelp, sampleButton);
  inputColumn.append(inputHeader, programInput);
  const filesColumn = el(d, "section", "", "result-column files-column");
  const expectedColumn = el(d, "section", "", "result-column expected-column");
  const outputColumn = el(d, "section", "", "result-column output-column");
  outputColumn.setAttribute("aria-label", "Your program’s output");
  const resultColumns = el(d, "div", "", "result-columns");
  resultColumns.append(inputColumn, filesColumn, expectedColumn, outputColumn);
  const feedbackHost = el(d, "section", "", "feedback-host");
  feedbackHost.id = "feedback-region";
  feedbackHost.setAttribute("aria-live", "polite");
  feedbackHost.setAttribute("role", "status");
  feedbackHost.setAttribute("aria-label", "Run feedback");
  const closeResults = iconButton(d, "close", "Close the result", null);
  closeResults.classList.add("close-results");
  consoleHost.append(closeResults, feedbackHost, resultColumns);
  workspace.append(editorHost, consoleHost);

  const chatHost = region(d, "chat-panel", "chat-panel", "Local model chat");
  levelShell.append(missionPanel, workspace, chatHost);
  main.append(levelShell, pageHost);

  const status = el(d, "footer", "", "status-bar");
  const runtimeStatus = el(d, "p", "", "runtime-status");
  runtimeStatus.setAttribute("aria-live", "polite");
  const runtimeDiagnosticText = el(d, "p", "", "runtime-diagnostic-text");
  const runtimeDiagnostic = el(d, "details", "", "runtime-diagnostic");
  runtimeDiagnostic.hidden = true;
  runtimeDiagnostic.append(
    el(d, "summary", "Technical diagnostic"),
    runtimeDiagnosticText,
  );
  const unitStatus = el(d, "p", "", "unit-status");
  const localStatus = el(d, "p", "Saved on this device", "local-status");
  const editorPositionStatus = el(d, "p", "Ln 1, Col 1", "editor-only");
  const editorTabModeStatus = el(d, "p", "", "editor-only tab-mode-status");
  editorTabModeStatus.setAttribute("aria-live", "polite");
  const progressStatus = el(d, "p", "", "progress-status");
  const xpStatus = el(d, "p", "", "xp-status");
  const statusLeft = el(d, "div", "", "status-group");
  statusLeft.append(runtimeStatus, runtimeDiagnostic, unitStatus, localStatus);
  const statusRight = el(d, "div", "", "status-group status-right");
  statusRight.append(
    editorTabModeStatus,
    editorPositionStatus,
    progressStatus,
    xpStatus,
  );
  status.append(statusLeft, statusRight);

  const dialogHost = el(d, "div");
  dialogHost.id = "dialog-host";
  const storageStatus = el(d, "p", "", "storage-status");
  storageStatus.hidden = true;
  storageStatus.setAttribute("role", "alert");
  const body = el(d, "div", "", "app-body");
  body.append(sidebar, main);
  root.replaceChildren(
    skipLink,
    header,
    storageStatus,
    body,
    status,
    navBackdrop,
    dialogHost,
  );
  return {
    root,
    skipLink,
    header,
    brand,
    headerSearch,
    searchInput,
    chatToggle,
    sidebar,
    menuButton,
    navBackdrop,
    storageStatus,
    localStatus,
    runtimeStatus,
    runtimeDiagnostic,
    runtimeDiagnosticText,
    unitStatus,
    xpStatus,
    progressStatus,
    platformNav,
    ...Object.fromEntries(
      Object.entries(navButtons).map(([k, v]) => [`${k}Button`, v]),
    ),
    main,
    pageHost,
    levelShell,
    homeLink,
    doneButton,
    hintTool,
    askTool,
    resultTool,
    keyBarHost,
    closeResults,
    missionPanel,
    lessonHeader,
    lessonHost,
    stageNav,
    editorHost,
    editorMount,
    editorContext,
    editorPositionStatus,
    editorTabModeStatus,
    controlsHost,
    runButton,
    resetButton,
    consoleHost,
    inputColumn,
    inputLabel,
    inputHelp,
    programInput,
    sampleButton,
    filesColumn,
    expectedColumn,
    outputColumn,
    feedbackHost,
    previousButton,
    nextButton,
    navigationHost,
    workspace,
    chatHost,
    dialogHost,
  };
}
