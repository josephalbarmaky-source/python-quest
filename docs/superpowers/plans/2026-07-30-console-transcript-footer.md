# Console Transcript and Footer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove empty input-transcript whitespace and the non-interactive footer without affecting output, errors, populated inputs, or accessibility controls.

**Architecture:** `renderConsole` owns transcript content, so it will also set the existing transcript region’s `hidden` property based on whether it receives input records. The app shell will stop creating the static footer node, and the desktop app grid will move from three rows to header-plus-workspace so that reclaimed height belongs to the right Code/Results pane; its sticky Previous/Next row remains anchored at the bottom.

**Tech Stack:** Vanilla JavaScript, Vitest/JSDOM, Vite, existing Chrome preview.

## Global Constraints

- Preserve populated input transcript rows, output, errors, progress, and all interactive controls.
- Do not merge, push, deploy, or alter unrelated layout/game behavior.

---

### Task 1: Hide the empty input transcript region

**Files:**

- Modify: `src/ui/console-view.js`
- Test: `tests/unit/editor.test.js`

**Interfaces:**

- Consumes: `renderConsole(elements, { inputs })` and `elements.inputTranscript`.
- Produces: `inputTranscript.hidden === true` for `[]`, and visible rows for non-empty inputs.

- [x] **Step 1: Write the failing regression**

```js
renderConsole(elements, { inputs: [] });
expect(elements.inputTranscript.hidden).toBe(true);
renderConsole(elements, { inputs: [{ prompt: "Name?", answer: "Mira" }] });
expect(elements.inputTranscript.hidden).toBe(false);
expect(elements.inputTranscript.textContent).toContain("Answer: Mira");
```

- [x] **Step 2: Run the regression to verify RED**

Run: `npx vitest run tests/unit/editor.test.js -t "hides the empty input transcript"`

- [x] **Step 3: Implement the minimal behavior**

```js
elements.inputTranscript.hidden = inputs.length === 0;
```

- [x] **Step 4: Verify GREEN**

Run: `npx vitest run tests/unit/editor.test.js -t "hides the empty input transcript"`

### Task 2: Omit the static footer

**Files:**

- Modify: `src/ui/app-shell.js`
- Test: `tests/unit/tooling.test.js`

**Interfaces:**

- Consumes: `createAppShell(root)`.
- Produces: no `footer` node or static footer copy; a two-row desktop app grid that gives reclaimed height to the visible workspace; all existing semantic app regions remain present.

- [x] **Step 1: Write the failing regression**

```js
expect(root.querySelector("footer")).toBeNull();
expect(root.textContent).not.toContain("Python Quest runs locally in your browser.");
```

- [x] **Step 2: Run the regression to verify RED**

Run: `npx vitest run tests/unit/tooling.test.js -t "omits the static game footer"`

- [x] **Step 3: Implement the minimal behavior**

Remove the footer node from the app-shell tree and returned element map, then set the desktop `#app` grid to `grid-template-rows: auto minmax(0, 1fr)` so the workspace receives the reclaimed height.

- [x] **Step 4: Build and inspect Chrome**

Verify empty Level 10 has no transcript region/blank box, then run Level 11 and verify its populated transcript is visible. Close any Settings overlay before confirming the normal game screen has no footer, a taller workspace, and Previous/Next anchored inside the right panel while the skip link and status remain available.

## Verification note

The full unit suite initially exposed two test-only defects introduced by earlier work: the level-transition fixture had unlocked Level 2 without marking Level 1 complete, so the intentionally gated Next action could not advance; and the teaching-points style test used unsupported `toHaveClass` matcher support. The fixture now represents a completed Level 1 and the matcher uses native `classList`; neither changes learner-facing behavior.
