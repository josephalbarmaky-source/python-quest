# Python Quest Desktop Scrolling and Level Reset Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bound the desktop Python Quest shell to the browser height, give each
complete column independent scrolling, and clear all transient run presentation
when the selected level changes.

**Architecture:** Keep the existing `1180px` desktop breakpoint and turn the
application root into an auto/header, `minmax(0, 1fr)`/content, auto/footer grid
only at that breakpoint. Treat runtime result and progress as level-scoped
transient state by clearing them in `SELECT_LEVEL` and correlating progress and
completion handling with the active run level.

**Tech Stack:** Vanilla ES modules, DOM APIs, CSS Grid, CodeMirror 6, Vitest
with jsdom, Playwright Chromium, ESLint, Prettier, Vite.

## Global Constraints

- Start from `fix/python-quest-beginner-usability` at exact commit
  `3cc45f5ad82108ecef0d4cfca02f01affec9001d`.
- Scope independent outer column scrolling to `@media (min-width: 1180px)`.
- The three outer scrollers are exactly `.trail-nav`, `.mission-main`, and
  `.workspace`; preserve CodeMirror and console `<pre>` overflow behavior.
- Preserve tablet/mobile layout, document scrolling, ordering, touch targets,
  and sticky tablet controls.
- Preserve drafts, completion, unlocks, XP, attempts, project snapshots,
  settings, and revealed hints across level changes.
- Do not merge, push, deploy, publish, or modify another worktree.

---

### Task 1: Bound and isolate the three desktop columns

**Files:**

- Modify: `tests/browser/responsive.spec.js`
- Modify: `src/ui/app-shell.js`
- Modify: `src/styles/layout.css`

**Interfaces:**

- Consumes: the existing `.app-header`, `.app-layout`, `.app-footer`,
  `.trail-nav`, `.mission-main`, and `.workspace` shell elements.
- Produces: three named, focusable desktop scroll regions whose scroll offsets
  are independent and whose responsive behavior remains document-based below
  `1180px`.

- [ ] **Step 1: Add the failing desktop viewport and isolation test**

  In `tests/browser/responsive.spec.js`, seed the existing stored state and use
  a `1440 × 600` viewport. For the selectors `.trail-nav`, `.mission-main`, and
  `.workspace`, collect `clientHeight`, `scrollHeight`, `overflowY`,
  `tabIndex`, accessible label, and bounds. Assert:

  ```js
  expect(documentMetrics.scrollHeight).toBeLessThanOrEqual(
    documentMetrics.clientHeight,
  );
  expect(region.overflowY).toBe("auto");
  expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
  expect(region.top).toBeGreaterThanOrEqual(header.bottom);
  expect(region.bottom).toBeLessThanOrEqual(footer.top);
  expect(region.tabIndex).toBe(0);
  ```

  Verify the labels are “Quest trail,” “Current lesson,” and “Code and
  results.” Reset all three `scrollTop` values, hover one region, call
  `page.mouse.wheel(0, 500)`, and poll until only that region has a positive
  offset. Repeat for all three regions and assert `window.scrollY === 0` each
  time.

- [ ] **Step 2: Add the failing keyboard and responsive-scope assertions**

  Focus each of the three regions in turn, press `PageDown`, and assert only the
  focused region scrolls. At `1024 × 768` and `390 × 844`, assert the document
  is taller than its viewport and computed `overflowY` for the same three
  elements is not `auto`; retain all existing visual-order, touch-target,
  horizontal-overflow, focus, large-text, and motion assertions.

- [ ] **Step 3: Verify RED**

  Run:

  ```bash
  npx playwright test tests/browser/responsive.spec.js --project=chromium
  ```

  Expected: the new desktop test fails because the document is taller than the
  viewport, the columns compute to visible overflow, and wheel scrolling moves
  the page rather than one bounded column. The tablet/mobile assertions and
  pre-existing responsive tests must remain green.

- [ ] **Step 4: Add the minimum accessible shell attributes**

  In `src/ui/app-shell.js`, keep the existing landmark elements and add direct
  keyboard focus:

  ```js
  trailNav.tabIndex = 0;
  main.tabIndex = 0;
  main.ariaLabel = "Current lesson";
  workspace.tabIndex = 0;
  ```

  Keep the existing “Quest trail” and “Code and results” names. Do not add
  nested scroll wrappers or alter editor/console markup.

- [ ] **Step 5: Implement the desktop-only viewport grid**

  In `src/styles/layout.css`, add one
  `@media (min-width: 1180px)` block. Give `html` and `body` a bounded height
  and hidden document overflow. Give `#app` `height: 100vh` followed by
  `height: 100dvh`, `display: grid`, and
  `grid-template-rows: auto minmax(0, 1fr) auto`. Remove the dialog host from
  normal grid flow without allowing its empty box to intercept application
  input.

  Set `.app-layout` to `min-height: 0`, `align-items: stretch`, and preserve the
  existing three columns. Set `.trail-nav`, `.mission-main`, and `.workspace`
  to:

  ```css
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-gutter: stable;
  ```

  Override the desktop sticky positioning on `.trail-nav` and `.workspace`.
  Do not change `.cm-*`, `.console-output`, or `pre` overflow rules.

- [ ] **Step 6: Verify GREEN and commit**

  Run:

  ```bash
  npx playwright test tests/browser/responsive.spec.js --project=chromium
  npm run test:unit
  npm run lint
  npm run format:check
  git diff --check
  ```

  Expected: all commands exit `0`. Commit only this task's files:

  ```bash
  git add src/ui/app-shell.js src/styles/layout.css tests/browser/responsive.spec.js
  git commit -m "fix: isolate desktop quest scrolling"
  ```

---

### Task 2: Reset run presentation on level transitions

**Files:**

- Modify: `tests/unit/reducer.test.js`
- Modify: `tests/browser/progression.spec.js`
- Modify: `src/state/reducer.js`
- Modify: `src/app/controller.js`

**Interfaces:**

- Consumes: `ACTIONS.SELECT_LEVEL`, `ACTIONS.RUN_PROGRESS`,
  `ACTIONS.RUN_FINISHED`, controller `activeRunLevelId`, and the existing
  renderers for console and feedback.
- Produces: an atomic level-change reset of `runtime.progress` and
  `runtime.result`, plus level-correlated progress and completion handling.

- [ ] **Step 1: Add focused failing reducer tests**

  In `tests/unit/reducer.test.js`, build an unlocked two-level state containing
  a destination draft, completions, XP, attempts, revealed hints, project
  snapshots, and:

  ```js
  runtime: {
    status: "ready",
    progress: {
      requestId: "run-level-1",
      stage: "hidden-checking",
      completedCases: 1,
      totalCases: 3,
    },
    result: {
      status: "failed",
      message: "Old feedback",
      expected: "expected",
      actual: "actual",
      visible: {
        stdout: "old stdout\n",
        stderr: "old stderr\n",
        inputs: [{ prompt: "Name? ", answer: "Ada" }],
        error: {
          type: "ValueError",
          message: "old error",
          traceback: "old traceback",
        },
      },
    },
  }
  ```

  Dispatch `SELECT_LEVEL` for level 2 and assert the level changes, runtime
  status stays `"ready"`, progress/result become `null`, and every persistent
  field—including the level 2 draft and hints—remains equal to its prior value.
  Separately assert that selecting level 1 while already on level 1 returns the
  same state and preserves its result.

- [ ] **Step 2: Add failing stale-event reducer tests**

  Create a running state whose current level is 2. Dispatch
  `RUN_PROGRESS` and `RUN_FINISHED` with `levelId: 1`. Assert both return the
  identical state object. Then dispatch progress with `levelId: 2` and assert
  it is accepted. This test must fail initially because `RUN_PROGRESS` does not
  currently validate a level ID.

- [ ] **Step 3: Add the failing Chromium level-transition integration test**

  In `tests/browser/progression.spec.js`, create an in-page controller with the
  real shell, controller, CodeMirror editor, renderers, and a state matching
  Step 1. Start it and confirm the old attempt visibly includes stdout, stderr,
  one input row, hidden-checking progress, runtime error technical details,
  failure feedback, expected output, and actual output.

  Dispatch `SELECT_LEVEL` for level 2. Assert immediately:

  ```js
  expect(snapshot.stdout).toBe("(no output)");
  expect(snapshot.stderr).toBe("");
  expect(snapshot.inputRows).toBe(0);
  expect(snapshot.progressRows).toBe(0);
  expect(snapshot.errorRows).toBe(0);
  expect(snapshot.feedbackCards).toBe(0);
  expect(snapshot.technicalDetails).toBe(0);
  ```

  Also assert the Level 2 heading and saved draft are loaded and the controller
  state still contains the destination hint count, attempts, completion, XP,
  badges, and project snapshots.

- [ ] **Step 4: Verify RED**

  Run:

  ```bash
  npx vitest run tests/unit/reducer.test.js
  npx playwright test tests/browser/progression.spec.js --project=chromium
  ```

  Expected: the new reset assertions fail because the prior runtime result and
  progress still render after selection, and the stale-progress assertion
  fails because the reducer accepts progress without a level check.

- [ ] **Step 5: Implement the atomic reducer reset and level correlation**

  In the valid, changed-level branch of `ACTIONS.SELECT_LEVEL`, preserve all
  selected state and set:

  ```js
  runtime: {
    ...selected.runtime,
    progress: null,
    result: null,
  }
  ```

  Keep same-level selection as a reference-preserving no-op. In
  `ACTIONS.RUN_PROGRESS`, resolve the action level ID and require it to equal
  `state.currentLevelId` before accepting progress.

- [ ] **Step 6: Strengthen controller stale-event handling**

  In `handleRuntimeProgress`, require `activeRunLevelId` to match the current
  level and dispatch its value as `levelId`. In both the resolved and rejected
  branches of `runCurrentLevel`, return before normalization, state mutation,
  celebration, or feedback focus when the active run level is no longer the
  current level. Keep the existing request-ID comparison and the reducer's
  `RUN_FINISHED` current-level guard.

- [ ] **Step 7: Verify GREEN and commit**

  Run:

  ```bash
  npx vitest run tests/unit/reducer.test.js
  npx playwright test tests/browser/progression.spec.js --project=chromium
  npm run test:unit
  npm run lint
  npm run format:check
  git diff --check
  ```

  Expected: all commands exit `0`. Commit only this task's files:

  ```bash
  git add src/state/reducer.js src/app/controller.js tests/unit/reducer.test.js tests/browser/progression.spec.js
  git commit -m "fix: reset run results between levels"
  ```

---

### Task 3: Independent review and full local acceptance

**Files:**

- Review: all changes from
  `3cc45f5ad82108ecef0d4cfca02f01affec9001d..HEAD`
- Modify only if review identifies a verified Critical or Important issue.

**Interfaces:**

- Consumes: the two reviewed task commits and this plan's acceptance
  requirements.
- Produces: a reviewed, fully verified, clean local branch with no integration
  or publication side effects.

- [ ] **Step 1: Run independent whole-branch spec and code review**

  Provide the reviewer with this plan, the approved design document, and the
  complete diff from the exact baseline. Require explicit spec-compliance and
  code-quality verdicts. Fix every Critical or Important finding with a focused
  failing regression test first, rerun its focused test, and obtain scoped
  re-review.

- [ ] **Step 2: Run focused accessibility and responsive checks**

  Run:

  ```bash
  npx playwright test tests/browser/responsive.spec.js tests/browser/accessibility.spec.js tests/browser/progression.spec.js --project=chromium
  ```

  Expected: all focused Chromium tests pass, including desktop scroll
  isolation, tablet/mobile scope, keyboard focus/scroll access, axe coverage,
  and level-transition reset.

- [ ] **Step 3: Run the complete local acceptance gate**

  Run:

  ```bash
  npm run lint
  npm run format:check
  npm run test:unit
  npm run build
  npm run check:budgets
  npm run test:curriculum
  npm run test:offline
  npm run test:browser
  git diff --check
  ```

  Expected: every command exits `0`.

- [ ] **Step 4: Confirm branch provenance and cleanliness**

  Run:

  ```bash
  git merge-base HEAD 3cc45f5ad82108ecef0d4cfca02f01affec9001d
  git log --oneline --decorate 3cc45f5ad82108ecef0d4cfca02f01affec9001d..HEAD
  git status --short --branch
  ```

  Expected: the merge base is the exact required baseline, the log contains
  only this design/plan and the reviewed implementation commits, and the
  worktree has no modified or untracked files. Stop without merging, pushing,
  deploying, or publishing.
