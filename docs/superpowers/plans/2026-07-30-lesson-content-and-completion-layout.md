# Lesson Content and Completion Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace every generic checkpoint symbol description with beginner-specific teaching copy and keep completed-level feedback fully contained above navigation in the right workspace pane.

**Architecture:** The curriculum generator will require an explanation on every symbol bullet so incomplete source Markdown fails at generation/test time. The authored source will supply clear explanations for the 44 currently generic checkpoint symbols, then regenerate the derived content and mapping. The desktop workspace will keep a completion card inside its scrollable feedback host, preserving the existing pane order and fixed navigation without any visual redesign.

**Tech Stack:** JavaScript ESM, Vitest, Playwright, CSS Grid, Vite.

---

### Task 1: Guard curriculum symbol explanations

**Files:**
- Modify: `tests/unit/revised-learner-content.test.js`
- Modify: `scripts/generate-revised-learner-content.mjs`
- Modify: `docs/curriculum/python-quest-revised-beginner-curriculum.md`
- Generate: `src/curriculum/v2/revised-learner-content.js`
- Generate: `docs/curriculum/python-quest-source-mapping.md`

- [x] **Step 1: Write a failing parser test**

Add a minimal curriculum block with a `Symbols` bullet that has no ` — explanation`, and assert that `parseCurriculumMarkdown` reports the level and missing symbol explanation.

- [x] **Step 2: Run the focused unit test to verify it fails**

Run: `npm run test:unit -- tests/unit/revised-learner-content.test.js`

Expected: FAIL because the parser currently emits the generic “A code shape to use in this mission.” fallback.

- [x] **Step 3: Add specific checkpoint explanations**

Replace each bare symbol bullet in the 14 checkpoint sections with a concise, beginner-appropriate explanation that matches the challenge and checker.

- [x] **Step 4: Make bare symbol definitions a parser error**

Remove the generic fallback and reject any source symbol without a non-empty explanation.

- [x] **Step 5: Regenerate and verify**

Run: `npm run generate:curriculum && npm run test:unit -- tests/unit/revised-learner-content.test.js`

Expected: generated curriculum exactly matches the source and the focused test passes.

### Task 2: Keep completed checkpoint UI intact

**Files:**
- Modify: `tests/browser/responsive.spec.js`
- Modify: `tests/unit/tooling.test.js`
- Modify: `src/styles/layout.css`

- [x] **Step 1: Write a failing desktop completion-layout test**

Render the real Level 12 celebration at a 1440×600 viewport. Assert that its card remains inside the scrollable feedback host and that the navigation remains actionable after scrolling the right pane.

- [x] **Step 2: Run the focused browser test to verify it fails**

Run: `npx playwright test tests/browser/responsive.spec.js --project=chromium -g "checkpoint completion"`

Expected: FAIL because the desktop rule lets the celebration overflow its feedback host.

- [x] **Step 3: Contain completion feedback**

Remove the desktop overflow override so the existing scrollable feedback host contains the whole card while keeping the existing completion-card styling and navigation layout.

- [x] **Step 4: Run focused checks**

Run: `npm run test:unit -- tests/unit/tooling.test.js && npx playwright test tests/browser/responsive.spec.js --project=chromium -g "checkpoint completion"`

Expected: PASS with the full completion card reachable by feedback scrolling and Previous/Next unobstructed.

### Task 3: Verify progression states and hand off

**Files:**
- Verify: `tests/browser/progression.spec.js`
- Verify: `tests/browser/responsive.spec.js`

- [x] **Step 1: Run the focused progression and responsive suites**

Run: `npx playwright test tests/browser/progression.spec.js tests/browser/responsive.spec.js --project=chromium`

- [x] **Step 2: Run project quality checks**

Run: `npm test && npm run lint && npm run format:check && npm run build && npm run check:budgets`

- [x] **Step 3: Manually confirm the Level 12 before/after state in local Chrome**

Check the exact teaching definitions and completion card behavior after a real Level 12 run.

- [x] **Step 4: Review the final diff and commit locally**

Run: `git diff --check && git status --short`, then commit only the scoped files on the isolated branch. Do not merge or push.
