# Interactive Input and Single Error Surface Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let the eight active input lessons collect learner answers at Run time, display that real run, preserve deterministic authored grading, and present each failure once.

**Architecture:** The controller will derive the number of responses from the visible authored case, collect that many values in an accessible modal, and submit them as an optional `previewInputs` run payload. The worker will execute that preview first for console output/transcript, then execute the unchanged authored visible and hidden cases for grading. The console will show only execution data; feedback will own the concise error and expandable technical details.

**Tech Stack:** Vanilla JavaScript, Pyodide Worker, generated Python harness, Vitest/JSDOM, Playwright.

## Global Constraints

- Preserve the 89-level catalog, local-only operation, existing drafts/progression and the right-panel navigation layout.
- Keep visible and hidden authored fixtures authoritative for completion; learner-entered preview data cannot alter progress criteria.
- Reuse the already-authorized local Chrome preview for visual verification; do not merge, push, or deploy.

---

### Task 1: Repair input curriculum contracts

**Files:**

- Modify: `src/curriculum/v2/validations/unit-02.js`
- Modify: `src/curriculum/v2/validations/unit-03.js`
- Test: `tests/unit/concept-policy-v2.test.js`

**Interfaces:**

- Consumes: active levels 11–18 and their reference solutions.
- Produces: each input lesson has fixture values sufficient for valid code; L16 accepts the taught if/else shape.

- [x] Add a parameterized harness regression for L11–L18 reference solutions and assert source analysis plus the visible case pass.
- [x] Run the pre-fix reproduction: L12 reported EOFError and L16 reported a missing requirement.
- [x] Give L12 its `Mira` visible fixture and replace L16's three-branch matcher with an if/else requirement matching its lesson.
- [x] Add a regression that every input lesson rejects a reference solution with its `input()` calls replaced, then rerun green.

### Task 2: Add learner answer collection and preview protocol

**Files:**

- Modify: `src/ui/dialog.js`
- Modify: `src/app/controller.js`
- Modify: `src/runtime/protocol.js`
- Modify: `src/runtime/runner-client.js`
- Modify: `src/runtime/runner.worker.js`
- Test: `tests/unit/tooling.test.js`, `tests/unit/controller-level-transition.test.js`, `tests/unit/runtime-client.test.js`, `tests/unit/runner-worker.test.js`

**Interfaces:**

- Consumes: `validation.cases.find(case => case.visibility === "visible").inputs.length`.
- Produces: `previewInputs: string[]` sent only after the learner confirms the modal; worker result `visible` is the preview while grading remains authored cases.

- [x] Add failing dialog/controller tests: one level-11 answer opens a dialog and reaches `runtime.run`; cancellation sends no run; a non-input level runs immediately.
- [x] Add failing protocol/client tests for `previewInputs`; real Chrome runs verify preview transcript preservation while fixture grading remains authoritative.
- [x] Implement `openInputDialog`, controller preflight, optional protocol field, and a preview case copied from the visible fixture with no assertions.
- [x] Run targeted tests green.

### Task 3: Consolidate error presentation

**Files:**

- Modify: `src/ui/app-shell.js`
- Modify: `src/ui/console-view.js`
- Modify: `src/ui/feedback-view.js`
- Modify: `src/app/controller.js`
- Modify: `src/styles/components.css`
- Test: `tests/unit/editor.test.js`, `tests/unit/tooling.test.js`

**Interfaces:**

- Consumes: normalized run `message` and `visible.error`.
- Produces: one feedback-card error message plus optional `<details>` technical information; console retains output and transcript but not a duplicate traceback/error panel.

- [x] Add a failing rendering regression asserting an error appears only in feedback, the details are collapsible, and empty feedback does not reserve a blank panel.
- [x] Implement the minimal console/feedback handoff and scoped styles.
- [x] Run rendering tests green.

### Task 4: Verify real input behaviour

**Files:**

- Modify: `tests/browser/progression.spec.js`
- Modify: `tests/browser/helpers/app-driver.js`
- Test: `tests/browser/curriculum-reference.spec.js`

**Interfaces:**

- Consumes: actual Pyodide, level 11 and level 18 reference solutions.
- Produces: browser proof that learner answers appear in the transcript, grading remains deterministic, and a failed run has one error surface.

- [x] Add a browser flow for Level 11 answer entry and transcript output.
- [x] Add a focused Level 18 two-answer flow and a runtime-error surface assertion.
- [x] Run the full unit suite, lint, format, build, budgets, and diff checks. The automated browser command is blocked by the already-authorized preview occupying its fixed port; manual Chrome verification exercised the live Pyodide flow instead.
- [x] Inspect the existing Chrome preview after local verification, then commit the focused local change.
