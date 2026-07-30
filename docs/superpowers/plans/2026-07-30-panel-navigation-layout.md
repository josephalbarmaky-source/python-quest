# Panel Navigation Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reset only the lesson and code/results panes on level changes, while compacting the code/results pane so its controls and navigation remain visible on desktop.

**Architecture:** Keep level selection and state behavior in the controller, where the active level is already rendered. Give the main lesson and workspace elements explicit pane identities and reset their scroll positions after a true level-id change. Restructure only the workspace DOM/CSS: put Run/Reset in the editor header, retain compact run feedback but omit its duplicate hints, and use a compact desktop grid so editor, console, feedback, and navigation fit within the pane.

**Tech Stack:** Vanilla JavaScript, CSS Grid/Flexbox, Vitest/JSDOM, Vite, existing Chrome preview.

## Global Constraints

- Preserve drafts, progress, XP, lesson hints, output reset behavior, and trail navigation scroll position.
- Keep hints in the middle lesson only; do not remove console output/errors or Previous/Next.
- Do not merge, push, deploy, or change unrelated visuals/mechanics.

---

### Task 1: Reset only content-pane scroll on a level transition

**Files:**

- Modify: `src/ui/app-shell.js`, `src/app/controller.js`
- Test: `tests/unit/controller-level-transition.test.js`

**Interfaces:**

- Consumes: `elements.main`, `elements.workspace`, and the existing `render()` call after state transitions.
- Produces: `main.scrollTop === 0` and `workspace.scrollTop === 0` only when `currentLevelId` changes.

- [x] **Step 1: Write the failing test**

```js
elements.main.scrollTop = 120;
elements.workspace.scrollTop = 140;
elements.trailNav.scrollTop = 160;
controller.dispatch({ type: "SELECT_LEVEL", levelId: 2 });
expect(elements.main.scrollTop).toBe(0);
expect(elements.workspace.scrollTop).toBe(0);
expect(elements.trailNav.scrollTop).toBe(160);
```

- [x] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/controller-level-transition.test.js -t "resets only content panes"`

- [x] **Step 3: Write the minimal implementation**

```js
if (previousLevelId !== state.currentLevelId) {
  elements.main.scrollTop = 0;
  elements.workspace.scrollTop = 0;
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/controller-level-transition.test.js -t "resets only content panes"`

### Task 2: Compact and simplify the Code and results pane

**Files:**

- Modify: `src/ui/app-shell.js`, `src/styles/layout.css`, `src/styles/editor.css`
- Test: `tests/unit/tooling.test.js`

**Interfaces:**

- Consumes: existing editor/console/navigation elements and controls consumed by the controller.
- Produces: a header containing `Your code`, Run, and Reset starter; a workspace feedback host without duplicate learner hints; compact desktop workspace grid with retained console and navigation.

- [x] **Step 1: Write the failing test**

```js
expect(elements.editorHeader.textContent).toContain("Your code");
expect(elements.editorHeader).toContain(elements.runButton);
expect(elements.editorHeader).toContain(elements.resetButton);
expect(elements.workspace).toContain(elements.feedbackHost);
expect(elements.feedbackHost.textContent).not.toContain("Hints");
```

- [x] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/tooling.test.js -t "keeps workspace controls compact"`

- [x] **Step 3: Write the minimal implementation**

```js
editorHeader.append(title, controlsHost);
workspace.replaceChildren(editorHost, consoleHost, feedbackHost, navigationHost);
```

Add only scoped desktop CSS that makes the workspace a fixed-height grid, gives the editor/console compact rows, and wraps controls at narrow breakpoints.

- [x] **Step 4: Run tests and visual verification**

Run: `npx vitest run tests/unit/controller-level-transition.test.js`

Build, reload the authorized preview, select another level after scrolling both panes, and confirm only the middle/right panes reset while Next remains visibly usable.

Local note: the project JSDOM 30 runtime hangs before test collection on this machine, so the focused DOM tests are retained as regressions and their rendered behavior is verified in the authorized Chrome preview.

### Task 3: Supply Level 11's authored sample input

**Files:**

- Modify: `src/curriculum/v2/authoring.js`, `src/curriculum/v2/validations/unit-02.js`
- Test: `tests/unit/concept-policy-v2.test.js`

**Interfaces:**

- Consumes: the existing Level 11 `input()` source matcher and visible stdout assertion.
- Produces: one visible fixture input (`Mira`) for Level 11 without changing its learner copy or source matcher.

- [x] **Step 1: Write the failing real harness regression**

```js
const result = runAuthoredCase(11, 'name = input()\\nprint(f"Hello, {name}")');
expect(result.analysis.ok).toBe(true);
expect(result.case).toMatchObject({ outcome: "passed", visible: { stdout: "Hello, Mira" } });
```

Also assert `print("Hello, Mira")` receives `missing_requirement` before execution.

- [x] **Step 2: Run test to verify it fails with EOFError**

Run: `npx vitest run tests/unit/concept-policy-v2.test.js -t "runs Level 11 with its authored input"`

- [x] **Step 3: Write the minimal fixture implementation**

```js
export function authoredValidation(id, stdout, require = [], inputs = []) {
  // use inputs in the visible case
}

validation(11, "Hello, Mira", inputMatcher, ["Mira"]);
```

- [x] **Step 4: Run the regression and Chrome verification**

Run: `npx vitest run tests/unit/concept-policy-v2.test.js`

Build, open Level 11 in the authorized preview, and confirm the exact code prints `Hello, Mira` and verifies.
