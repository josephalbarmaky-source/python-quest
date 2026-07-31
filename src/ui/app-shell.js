function element(document, tagName, properties = {}, children = []) {
  const node = document.createElement(tagName);
  Object.assign(node, properties);
  for (const child of children) {
    node.append(child);
  }
  return node;
}

function region(document, id, label, heading) {
  const host = element(document, "section", {
    id,
    className: "shell-region",
    role: "region",
    ariaLabel: label,
  });
  host.append(element(document, "h2", { textContent: heading }));
  return host;
}

export function createAppShell(root) {
  if (!(root instanceof root.ownerDocument.defaultView.HTMLElement)) {
    throw new Error("createAppShell requires an HTML root element");
  }

  const { document } = root.ownerDocument.defaultView;
  const skipLink = element(document, "a", {
    className: "skip-link",
    href: "#main-content",
    textContent: "Skip to current mission",
  });
  const runtimeStatus = element(document, "p", {
    className: "runtime-status",
    ariaLive: "polite",
  });
  const runtimeDiagnosticText = element(document, "p", {
    className: "runtime-diagnostic-text",
  });
  const runtimeDiagnostic = element(
    document,
    "details",
    {
      className: "runtime-diagnostic",
      hidden: true,
    },
    [
      element(document, "summary", {
        textContent: "Technical diagnostic",
      }),
      runtimeDiagnosticText,
    ],
  );
  const unitStatus = element(document, "p", { className: "unit-status" });
  const xpStatus = element(document, "p", { className: "xp-status" });
  const progressStatus = element(document, "p", {
    className: "progress-status",
  });
  const settingsButton = element(document, "button", {
    type: "button",
    className: "settings-button",
    textContent: "Settings",
  });
  const learnButton = element(document, "button", {
    type: "button",
    className: "platform-button active",
    textContent: "Learn",
    ariaCurrent: "page",
  });
  const studyShelfButton = element(document, "button", {
    type: "button",
    className: "platform-button",
    textContent: "Study Shelf",
  });
  const notesButton = element(document, "button", {
    type: "button",
    className: "platform-button",
    textContent: "Notes",
  });
  const masteryButton = element(document, "button", {
    type: "button",
    className: "platform-button",
    textContent: "Mastery",
  });
  const portfolioButton = element(document, "button", {
    type: "button",
    className: "platform-button",
    textContent: "Portfolio",
  });
  const platformNav = element(
    document,
    "nav",
    {
      className: "platform-nav",
      ariaLabel: "Trailcraft sections",
    },
    [
      learnButton,
      studyShelfButton,
      notesButton,
      masteryButton,
      portfolioButton,
    ],
  );
  const header = element(document, "header", { className: "app-header" }, [
    element(document, "div", { className: "product-mark" }, [
      element(document, "span", {
        className: "compass-mark",
        ariaHidden: "true",
      }),
      element(document, "div", {}, [
        element(document, "h1", { textContent: "Trailcraft" }),
        runtimeStatus,
        runtimeDiagnostic,
      ]),
    ]),
    platformNav,
    element(document, "div", { className: "top-status" }, [
      unitStatus,
      xpStatus,
      progressStatus,
      settingsButton,
    ]),
  ]);

  const onboardingHost = element(document, "section", {
    id: "onboarding",
    className: "onboarding-card field-card",
    ariaLabel: "Welcome to Trailcraft",
  });
  const startButton = element(document, "button", {
    type: "button",
    className: "primary-button",
    textContent: "Start level 1",
  });

  const mapHost = element(document, "div", { className: "map-host" });
  const unitSelector = element(document, "div", {
    className: "unit-selector",
    ariaLabel: "Unit selector",
  });
  const allLevelsButton = element(document, "button", {
    type: "button",
    className: "secondary-button all-levels-button",
    textContent: "All levels",
  });
  const trailNav = element(
    document,
    "nav",
    {
      className: "trail-nav field-card",
      ariaLabel: "Quest trail",
      tabIndex: 0,
    },
    [
      element(document, "h2", { textContent: "Trail map" }),
      unitSelector,
      allLevelsButton,
      mapHost,
    ],
  );

  const lessonHost = element(document, "div", { className: "lesson-host" });
  const main = element(
    document,
    "main",
    {
      id: "main-content",
      className: "mission-main",
      tabIndex: 0,
      ariaLabel: "Current lesson",
    },
    [
      element(
        document,
        "section",
        {
          className: "mission-card field-card",
          ariaLabel: "Current mission",
        },
        [
          element(document, "header", { className: "mission-heading" }, [
            element(document, "p", {
              className: "mission-kicker",
              textContent: "Current mission",
            }),
          ]),
          lessonHost,
        ],
      ),
    ],
  );

  const editorHost = region(
    document,
    "editor-region",
    "Python code editor",
    "Your code",
  );
  const editorMount = element(document, "div", {
    className: "editor-mount",
  });
  const editorPositionStatus = element(document, "p", {
    className: "editor-position-status",
    ariaLabel: "Cursor position: line 1, column 1",
    textContent: "Ln 1, Col 1",
  });
  const editorTabModeStatus = element(document, "p", {
    className: "editor-tab-mode-status",
    ariaLive: "polite",
    textContent:
      "Tab inserts four spaces in the editor. Press Ctrl+M to move focus out with Tab.",
  });
  editorHost.append(editorMount, editorPositionStatus, editorTabModeStatus);
  const runButton = element(document, "button", {
    type: "button",
    className: "primary-button",
    textContent: "Run",
    disabled: true,
  });
  const resetButton = element(document, "button", {
    type: "button",
    className: "secondary-button",
    textContent: "Reset starter",
  });
  const controlsHost = element(
    document,
    "div",
    {
      className: "run-controls",
      ariaLabel: "Run controls",
    },
    [runButton, resetButton],
  );
  const editorHeader = element(document, "header", {
    className: "editor-header",
  });
  editorHeader.append(editorHost.querySelector("h2"), controlsHost);
  editorHost.prepend(editorHeader);
  const stdout = element(document, "pre", {
    className: "console-output stdout",
    role: "region",
    ariaLabel: "Your program’s output",
    textContent: "(no output)",
  });
  const stderr = element(document, "pre", {
    className: "console-output stderr",
    role: "region",
    ariaLabel: "Errors and helpful hints",
  });
  const stderrLabel = element(document, "p", {
    className: "console-label stderr-label",
    textContent: "Errors and helpful hints",
  });
  const inputTranscript = element(document, "div", {
    className: "input-transcript",
    role: "region",
    ariaLabel: "Input transcript",
  });
  const consoleHost = region(
    document,
    "console-region",
    "Program console",
    "Console",
  );
  consoleHost.append(
    element(document, "p", {
      className: "console-label",
      textContent: "Your program’s output",
    }),
    stdout,
    stderrLabel,
    stderr,
    inputTranscript,
  );
  const feedbackHost = element(document, "section", {
    id: "feedback-region",
    className: "feedback-host",
    ariaLive: "polite",
    role: "status",
    ariaLabel: "Run feedback",
  });
  const previousButton = element(document, "button", {
    type: "button",
    className: "secondary-button",
    textContent: "Previous",
    disabled: true,
  });
  const nextButton = element(document, "button", {
    type: "button",
    className: "primary-button",
    textContent: "Next",
    disabled: true,
  });
  const navigationHost = element(
    document,
    "nav",
    {
      className: "level-navigation",
      ariaLabel: "Level navigation",
    },
    [previousButton, nextButton],
  );
  const workspace = element(
    document,
    "aside",
    {
      className: "workspace",
      ariaLabel: "Code and results",
      tabIndex: 0,
    },
    [editorHost, consoleHost, feedbackHost, navigationHost],
  );

  const levelShell = element(
    document,
    "div",
    {
      className: "app-layout",
      hidden: true,
    },
    [trailNav, main, workspace],
  );
  const dialogHost = element(document, "div", { id: "dialog-host" });

  root.replaceChildren(
    skipLink,
    header,
    onboardingHost,
    levelShell,
    dialogHost,
  );

  return {
    root,
    skipLink,
    header,
    runtimeStatus,
    runtimeDiagnostic,
    runtimeDiagnosticText,
    unitStatus,
    xpStatus,
    progressStatus,
    settingsButton,
    platformNav,
    learnButton,
    studyShelfButton,
    notesButton,
    masteryButton,
    portfolioButton,
    onboardingHost,
    startButton,
    levelShell,
    trailNav,
    mapHost,
    unitSelector,
    allLevelsButton,
    main,
    lessonHost,
    editorHost,
    editorMount,
    editorHeader,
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
