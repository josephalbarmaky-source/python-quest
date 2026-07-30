# Python Quest Curriculum, Editor, Input, and Completion Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing 89-level Python Quest progression beginner-clear, faithful to the canonical Gemini curriculum, pleasant to edit, understandable when collecting input, and stable after completion without changing its visual design or progression contracts.

**Architecture:** Keep the Markdown curriculum as the learner-content source and regenerate the JavaScript overlay and traceability map. Preserve every level ID, unit, reward, unlock rule, and validation contract except Level 22’s coordinated conversion from a three-argument range challenge to the missing two-argument bridge. Add small, pure UI helpers for input metadata and use supported CodeMirror language/typing extensions; contain Console and completion feedback scrolling inside their existing right-column panels.

**Tech Stack:** JavaScript ES modules, Vite, Vitest, Playwright/Chromium, CodeMirror 6, Pyodide, Markdown-to-JavaScript curriculum generation.

---

### Task 1: Complete the catalog and progression audit

**Files:**
- Modify: `tests/unit/revised-learner-content.test.js`
- Modify: `tests/unit/curriculum-v2.test.js`
- Modify: `docs/curriculum/python-quest-revised-beginner-curriculum.md`
- Modify: `scripts/generate-revised-learner-content.mjs`
- Generate: `src/curriculum/v2/revised-learner-content.js`
- Generate: `docs/curriculum/python-quest-source-mapping.md`

- [ ] Inspect all 89 live levels, all 15 validation groups, all reference solutions, visible/hidden cases, and near-miss maps; record prerequisite concepts and example/reference duplication.
- [ ] Write failing tests that reject challenge-equivalent examples, protect Level 15’s age/eligibility explanation, and require Level 21/22/23 prerequisite ordering.
- [ ] Run the focused unit tests and confirm the expected failures.
- [ ] Repair canonical source examples with different scenarios, values, names, and results while retaining the concept each example teaches.
- [ ] Rewrite Level 21 with an independent worked example and a clearer loop-variable mental model.
- [ ] Convert Level 22 into the focused `range(start, stop)` bridge, explicitly contrasting `range(3)` with `range(1, 5)` and explaining the excluded stop boundary.
- [ ] Keep Level 23 as the first accumulator challenge requiring `range(1, 5)`, but replace its worked example with a different accumulator scenario.
- [ ] Expand the generated traceability map to identify deliberate compatibility and progression adaptations.
- [ ] Regenerate learner content and run the focused curriculum tests.

### Task 2: Coordinate the Level 22 semantic change

**Files:**
- Modify: `src/curriculum/v2/validations/unit-04.js`
- Modify: `tests/fixtures/v2/reference-solutions/level-22.py`
- Modify: `tests/fixtures/v2/near-misses/unit-04.js`
- Modify: `tests/unit/concept-policy-v2.test.js`
- Modify: `tests/unit/curriculum-v2.test.js`
- Modify: `tests/browser/curriculum-near-miss.spec.js` if focused diagnostics need an assertion

- [ ] Write failing tests that require Level 22’s checker to accept exactly one two-argument `range()` call and reject one- and three-argument near misses.
- [ ] Run the focused tests and confirm they fail against the current three-argument contract.
- [ ] Update the validator, visible case, reference solution, and authored near misses together.
- [ ] Add a prerequisite assertion that Level 21 teaches `range(stop)`, Level 22 teaches `range(start, stop)`, and only then Level 23 requires the accumulated `range(1, 5)` sequence.
- [ ] Run focused unit and curriculum near-miss/reference checks.

### Task 3: Restore normal Python editing behavior

**Files:**
- Modify: `src/editor/create-editor.js`
- Modify: `src/editor/keymap.js` only if existing custom bindings need ordering adjustments
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `tests/unit/editor.test.js`

- [ ] Write focused failing editor tests for four-space indentation after a colon, nested indentation, dedent behavior, paired parentheses and quotes, typing through an existing closing delimiter, Tab, Shift+Tab, and Ctrl+M focus escape.
- [ ] Run the focused editor tests and confirm failures are caused by missing CodeMirror configuration.
- [ ] Configure CodeMirror’s Python indentation unit and supported close-bracket extension while preserving existing run, Tab, Shift+Tab, and Ctrl+M behavior.
- [ ] Run the focused editor tests and the full unit editor suite.

### Task 4: Derive understandable input field metadata

**Files:**
- Create: `src/editor/input-requests.js`
- Modify: `src/app/controller.js`
- Modify: `src/ui/dialog.js`
- Modify: `src/styles/components.css`
- Create: `tests/unit/input-requests.test.js`
- Modify: `tests/unit/editor.test.js`
- Modify: `tests/browser/interactive-input.spec.js`

- [ ] Write failing pure-unit tests for two and three ordered inputs, nested conversions, safe assignment targets, humanized variable names, prompt-derived fallbacks, and generic last-resort labels.
- [ ] Write failing dialog/browser assertions for accessible Name/Age labels, supporting prompt text, first-field focus, cancellation, order, and transcript preservation.
- [ ] Run the focused unit/browser tests and confirm the expected failures.
- [ ] Parse the existing CodeMirror Python syntax tree to identify ordered `input()` calls, their string prompts, and a containing simple assignment target when safe.
- [ ] Humanize safe names and derive prompt-based fallback labels without evaluating learner code.
- [ ] Pass the metadata through the controller to the existing dialog and keep authored fixture count, grading inputs, focus trapping, cancellation, and transcript behavior unchanged.
- [ ] Run the focused input unit and browser tests.

### Task 5: Contain completed Level 18 at normal and short desktop heights

**Files:**
- Modify: `tests/browser/responsive.spec.js`
- Modify: `src/styles/layout.css`
- Modify: `tests/unit/tooling.test.js` if the CSS contract needs a static guard

- [ ] Add failing real-completion tests for Level 18 at normal and short desktop heights, including its two-row input transcript, celebration text, XP, Rest/Continue actions, and Previous/Next navigation.
- [ ] Add an additional completed lesson/checkpoint regression state and retain incomplete-state assertions.
- [ ] Run the focused responsive tests and confirm the current overflow/scroll ownership failure.
- [ ] Keep the existing pane order and styling while making Console/transcript and feedback independently scrollable inside a non-overflowing desktop workspace.
- [ ] Assert adjacent panels do not overlap and every completion/navigation action is visible after appropriate contained scrolling and is hit-testable.
- [ ] Run the focused responsive and progression suites.

### Task 6: Full verification, manual Chrome check, review, and local commit

**Files:**
- Verify all changed files

- [ ] Regenerate curriculum and prove generated files are clean on a second generation.
- [ ] Run focused unit and Chromium suites first.
- [ ] Run `npm test`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run format:check`.
- [ ] Run `npm run build`.
- [ ] Run `npm run check:budgets`.
- [ ] Run strict v2 catalog validation.
- [ ] Run `npm run test:curriculum`.
- [ ] Run `npm run test:browser`.
- [ ] Run `npm run test:offline`.
- [ ] Run `git diff --check`.
- [ ] Manually verify Levels 15, 21, 22, 23, editor indentation/pairs/Tab/Ctrl+M, Level 18 Name/Age input labels and transcript, and completed Level 18 layout in local Chrome at normal and short desktop heights.
- [ ] Review the final diff against every handoff requirement.
- [ ] Commit locally on `codex/python-quest-89-level-build` without merging or pushing, then report the exact commit hash, changed levels, traceability, unmapped text, and every verification result.
