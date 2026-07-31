# Editor Header Control Alignment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep Run and Reset starter aligned with the Your code heading while separating their borders from the editor box below.

**Architecture:** Preserve the existing flex header and CodeMirror layout. Add one shared bottom gap to `.editor-header`, so the heading and controls move as one row and the editor keeps its existing fill behavior.

**Tech Stack:** CSS flexbox, Playwright Chromium.

---

### Task 1: Lock and repair editor-header geometry

**Files:**
- Modify: `src/styles/layout.css`
- Test: `tests/browser/trailcraft-foundation.spec.js`

- [ ] **Step 1: Add the failing geometry test.** At desktop viewport heights 900px and 640px, measure `Your code`, Run, Reset starter, and `.cm-editor`. Assert heading/control vertical centers differ by less than 1px and the editor begins at least 8px below the lower control border.
- [ ] **Step 2: Verify red.** Run `npx playwright test tests/browser/trailcraft-foundation.spec.js --project=chromium -g "editor header controls"`. Expected: separation fails at approximately 0px while center alignment already passes.
- [ ] **Step 3: Apply the minimal CSS fix.** Add `margin-bottom: var(--space-3)` to `.editor-header`. Do not change button sizing, editor sizing, workspace rows, or responsive ordering.
- [ ] **Step 4: Verify green.** Re-run the focused browser command. Expected: both viewport cases pass, with aligned centers and at least 8px separation.
- [ ] **Step 5: Run regression checks.** Run the complete `trailcraft-foundation.spec.js` in Chromium, relevant unit/tooling tests, lint, Prettier, build, and `git diff --check`.
- [ ] **Step 6: Verify in Chrome and commit locally.** Confirm the controls no longer touch the editor at Level 2 in normal and short desktop heights, then commit scoped files and this plan without push or merge.

### Task 2: Protect paired braces and long text selection

**Files:**
- Modify: `src/styles/editor.css`
- Test: `tests/unit/editor.test.js`
- Test: `tests/browser/accessibility.spec.js`

- [ ] **Step 1: Lock the existing brace contract.** Extend the unit and physical-keyboard browser pairing cases so `{` inserts `{}`, leaves the caret inside, and typing the existing `}` moves through it without duplication.
- [ ] **Step 2: Add the failing status-boundary selection test.** Fill the real editor with several lines, drag a selection from editor text through the position strip, and assert the strip is not natively selectable while CodeMirror draws a multi-line selection. Exercise Delete, Copy, Cut, and Paste on multi-line selections and assert the exact document and `Ln`/`Col` results.
- [ ] **Step 3: Verify red.** Run the focused unit and Chromium cases. Expected: brace characterization already passes; the status strip reports selectable `user-select` behavior and the boundary-selection regression fails.
- [ ] **Step 4: Apply the minimal boundary fix.** Add `user-select: none` to `.editor-position-status`. Do not disable pointer or selection behavior on `.cm-content`, `.cm-editor`, or `.cm-scroller`.
- [ ] **Step 5: Verify green.** Re-run focused tests, then the complete editor unit file and accessibility Chromium spec. Expected: braces, mouse/keyboard selection, deletion, clipboard actions, and position reporting pass.
- [ ] **Step 6: Run lint, Prettier, build, and `git diff --check`; verify in Chrome; commit locally without push or merge.**
