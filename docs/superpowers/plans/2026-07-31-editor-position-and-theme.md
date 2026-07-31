# Editor Position and Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an accurate editor line/column status strip and a persistent Light/Dark theme setting while preserving Trailcraft's existing layout and dark visual direction.

**Architecture:** CodeMirror mounts into a dedicated shell node, reports one-based primary-selection coordinates through `onPositionChange`, and the controller writes them into an adjacent non-live status element. Theme is a locked persisted setting exposed by `selectRootAttributes` and applied as `data-theme`; semantic CSS variables provide both palettes, including CodeMirror and accent foregrounds.

**Tech Stack:** Vanilla JavaScript, CodeMirror 6, CSS custom properties, Vitest/jsdom, Playwright.

---

### Task 1: Lock and apply the theme data contract

**Files:**
- Modify: `src/persistence/defaults.js`
- Modify: `src/persistence/progress-store.js`
- Modify: `src/state/reducer.js`
- Modify: `src/state/selectors.js`
- Modify: `src/app/controller.js`
- Test: `tests/unit/reducer.test.js`
- Test: `tests/unit/progress-store.test.js`
- Test: `tests/unit/trailcraft-foundation.test.js`

- [ ] **Step 1: Write failing state and controller tests.** Expect the initial settings to include `theme: "dark"`; expect `SETTINGS_CHANGED` to accept `light`, retain valid partial updates, and reject unknown themes; expect `repairProgress` to add dark to legacy settings and repair invalid themes; expect `selectRootAttributes` to include `data-theme` while preserving raw `data-motion="system"`; and expect a running controller to apply the theme to both `#app` and `<html>`.
- [ ] **Step 2: Verify red.** Run `npx vitest run tests/unit/reducer.test.js tests/unit/progress-store.test.js tests/unit/trailcraft-foundation.test.js`. Expected: assertions fail because `theme` and `data-theme` are absent.
- [ ] **Step 3: Implement the locked contract.** Export `THEME_VALUES = Object.freeze(["dark", "light"])`, add `theme: "dark"` to `DEFAULT_SETTINGS`, validate/retain it in the reducer, repair it in `progress-store.js`, and return it from `selectRootAttributes`.
- [ ] **Step 4: Reuse the selector in rendering without regressing system motion.** Change `selectRootAttributes(state)` to return the stored raw motion value, font scale, and theme. In `controller.render()`, set every returned attribute on both roots. Do not call `matchMedia` here; retain `selectEffectiveMotion` for the existing imperative celebration choice and let `motion.css` react live to OS preference changes.
- [ ] **Step 5: Verify green.** Re-run the Step 2 command. Expected: all focused tests pass with zero failures.
- [ ] **Step 6: Commit the data contract locally.** Stage only the Task 1 source/tests and commit with `git commit -m "Add persistent Trailcraft theme setting"`.

### Task 2: Add the editor position contract and exact DOM placement

**Files:**
- Modify: `src/editor/create-editor.js`
- Modify: `src/ui/app-shell.js`
- Modify: `src/app/controller.js`
- Modify: `src/styles/editor.css`
- Test: `tests/unit/editor.test.js`
- Test: `tests/unit/tooling.test.js`
- Test: `tests/unit/trailcraft-foundation.test.js`

- [ ] **Step 1: Write the failing CodeMirror test.** Create an editor with `onPositionChange`, assert the initial callback is `{ line: 1, column: 1 }`, dispatch a selection to the second line, and assert `{ line: 2, column: head - line.from + 1 }`.
- [ ] **Step 2: Write failing shell/controller tests.** Expect `editorMount` followed immediately by `editorPositionStatus`, expect the status to be ordinary labeled text with no `role` or `aria-live`, start the real controller, dispatch a selection through `.cm-editor`'s EditorView integration, and expect `Ln 2, Col 3` plus `aria-label="Cursor position: line 2, column 3"`.
- [ ] **Step 3: Verify red.** Run `npx vitest run tests/unit/editor.test.js tests/unit/tooling.test.js tests/unit/trailcraft-foundation.test.js`. Expected: failures report the missing callback, mount, and status element.
- [ ] **Step 4: Implement CodeMirror reporting.** Add `onPositionChange = null`; define a reporter using `const head = viewState.selection.main.head; const line = viewState.doc.lineAt(head); onPositionChange?.({ line: line.number, column: head - line.from + 1 });`; call it after editor creation and from the update listener when `update.selectionSet || update.docChanged`.
- [ ] **Step 5: Implement shell/controller wiring.** Mount CodeMirror in a dedicated `.editor-mount`; append a sibling `.editor-position-status` with initial `Ln 1, Col 1`; return both elements; pass `onPositionChange` from the controller to update visible text and its full accessible label.
- [ ] **Step 6: Style the strip.** In `editor.css`, give it a compact mono treatment, shared border with the editor, themed foreground/background, and no effect on workspace row sizing or scrolling.
- [ ] **Step 7: Verify green and keyboard regressions.** Re-run the Step 3 command. Expected: all focused tests pass, including existing Enter, Tab, Ctrl+M, and bracket tests.
- [ ] **Step 8: Commit locally.** Stage only the Task 2 source/tests and commit with `git commit -m "Show editor cursor position"`.

### Task 3: Add visible Light/Dark controls and accessible palettes

**Files:**
- Modify: `src/ui/dialog.js`
- Modify: `src/styles/tokens.css`
- Modify: `src/styles/components.css`
- Modify: `src/styles/editor.css`
- Modify: `src/editor/create-editor.js`
- Modify: `tests/browser/persistence.spec.js`
- Modify: `tests/browser/accessibility.spec.js`
- Modify: `tests/browser/degraded-runtime.spec.js`

- [ ] **Step 1: Write the failing persistence browser test.** In the public-settings test, require a Theme group with Dark checked by default, choose Light, assert `data-theme="light"` on `<html>` and `#app`, reload, and assert Light remains checked and persisted as `settings.theme`.
- [ ] **Step 2: Write failing visual/accessibility browser coverage.** At an onboarded level, assert `.editor-position-status` is visible below `.cm-editor`; for dark and light, run `AxeBuilder` with zero serious/critical violations and evaluate foreground/background colors for page text, buttons, CodeMirror content/gutter, selected editor text, cursor-status text, feedback/error text, Portfolio code, secondary dialogs, borders, and focus tokens against 4.5:1 text and 3:1 UI/selection-distinction targets.
- [ ] **Step 3: Verify red.** Run `npx playwright test tests/browser/persistence.spec.js tests/browser/accessibility.spec.js --project=chromium -g "settings|theme|cursor position"`. Expected: failures identify missing theme controls/attributes/status or unchanged colors.
- [ ] **Step 4: Add the Settings control.** Prepend a `radioGroup` with legend `Theme`, choices `{ value: "dark", label: "Dark" }` and `{ value: "light", label: "Light" }`, dispatching `{ theme }` immediately.
- [ ] **Step 5: Add semantic palettes.** Keep the current dark values, add light overrides under `html[data-theme="light"]`, introduce `--on-accent`, editor surface/gutter/selection/syntax/error, Portfolio code, dialog backdrop, and celebration-shadow tokens, and replace every theme-relevant hard-coded color in CSS/editor configuration. Ensure normal selected text has 4.5:1 contrast against the selection and the selection itself differs from the editor surface by 3:1 in both modes.
- [ ] **Step 6: Update canonical settings expectations.** Add `theme: "dark"` or the selected theme to exact persisted-setting fixtures/assertions in `persistence.spec.js` and `degraded-runtime.spec.js`; do not change unrelated progress data.
- [ ] **Step 7: Verify green.** Re-run the Step 3 command. Expected: all selected Chromium tests pass with no accessibility violations.
- [ ] **Step 8: Commit locally.** Stage only the Task 3 source/tests and commit with `git commit -m "Add light and dark Trailcraft themes"`.

### Task 4: Verify the complete branch and hand off

**Files:**
- Modify only formatting-required files and the two design/plan documents already created.

- [ ] **Step 1: Run focused unit verification.** Run `npx vitest run tests/unit/reducer.test.js tests/unit/progress-store.test.js tests/unit/editor.test.js tests/unit/tooling.test.js tests/unit/trailcraft-foundation.test.js`. Expected: zero failures.
- [ ] **Step 2: Run focused browser verification.** Run `npx playwright test tests/browser/persistence.spec.js tests/browser/accessibility.spec.js tests/browser/degraded-runtime.spec.js --project=chromium`. Expected: zero failures.
- [ ] **Step 3: Run the existing complete gate.** Run `npm run verify`. Expected: lint, format check, full unit suite, production build, budgets, all configured browser projects, and offline preview all exit zero.
- [ ] **Step 4: Run repository integrity checks.** Run `git diff --check`; inspect `git diff --stat`, `git status --short`, and the exact diff. Expected: no whitespace errors, no deletions, and only scoped files changed.
- [ ] **Step 5: Manually verify in Chrome.** Open the local production preview; click within multiple lines and verify exact Ln/Col changes; switch Dark → Light → Dark; reload after Light and confirm persistence; check the editor, feedback, and controls at normal and short desktop heights.
- [ ] **Step 6: Commit documentation and any verified formatting-only changes.** Commit locally with `git commit -m "Document editor status and theme controls"`. Do not push, merge, deploy, or publish.
