# Python Quest Beginner Usability Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace beginner-hostile Level 1 and console language and put a progressive, accessible hint action inside the learner-visible Hints section.

**Architecture:** Keep curriculum validation data flow, the `HINT_REVEALED` reducer action, controller dispatch, and persisted state unchanged. Move only the hint control’s view responsibility from the standalone editor-controls host into `lesson-view`, passing the existing controller callback and runtime-disabled state into that renderer.

**Tech Stack:** Vanilla ES modules, DOM APIs, Vitest with jsdom, Playwright Chromium, ESLint, Prettier, Vite.

---

### Task 1: Implement the approved beginner-usability fix with TDD

**Files:**

- Modify: `tests/unit/tooling.test.js`
- Modify: `tests/unit/editor.test.js`
- Modify: `tests/unit/curriculum-schema.test.js`
- Modify: `tests/browser/accessibility.spec.js`
- Modify: `tests/browser/responsive.spec.js`
- Modify: `src/ui/app-shell.js`
- Modify: `src/ui/lesson-view.js`
- Modify: `src/ui/editor-view.js`
- Modify: `src/app/controller.js`
- Modify: `src/curriculum/units/unit-01-base-camp.js`
- Modify: `src/styles/components.css`

- [ ] **Step 1: Add focused failing unit assertions**

In `tests/unit/tooling.test.js`, assert:

```js
expect(elements.consoleHost.textContent).toContain("Your program’s output");
expect(elements.consoleHost.textContent).toContain(
  "Errors and helpful hints",
);
expect(elements.stdout.getAttribute("aria-label")).toBe(
  "Your program’s output",
);
expect(elements.stderr.getAttribute("aria-label")).toBe(
  "Errors and helpful hints",
);
```

Render Level 1 with zero hints and an `onRevealHint` spy. Assert the rendered
learner text explains `print()`, matching quotes, and visible output; does not
match `/string literal|stdout|stderr|AST|source validation|argument|executable
statements/i`; contains no hint list items; and has a button named “Reveal a
hint.” Activate it and assert exactly one callback.

Render with one, two, and three revealed hints. Assert the list lengths are
exactly one, two, and three, and the final control is disabled and named “All
hints revealed.”

- [ ] **Step 2: Add focused failing Chromium assertions**

Update `tests/browser/accessibility.spec.js` with one focused test that seeds
Level 1, then asserts:

- the two console regions have the approved accessible names;
- the rendered Level 1 copy includes the plain-language teaching points and
  excludes the banned implementation terms;
- the Hints section contains a visible “Reveal a hint” button and no hint item
  before activation;
- keyboard activation reveals only the first hint and restores focus;
- later activations reveal exactly the next hint;
- after the third reveal all three hints are visible and the button is disabled
  as “All hints revealed”;
- a reload preserves the three authored hints.

Update existing selectors from “Show hint” and “Standard output/error” to the
approved console names. Keep the failure-feedback “Show hint” action and scope
its existing keyboard test to `.failure-feedback` so that contextual action
retains separate coverage. Update responsive assertions to account for removing
the standalone `.hints-host` card while retaining existing overflow, touch
target, and workspace order coverage.

- [ ] **Step 3: Verify RED**

Run:

```bash
npx vitest run tests/unit/tooling.test.js tests/unit/editor.test.js tests/unit/curriculum-schema.test.js
npx playwright test tests/browser/accessibility.spec.js --project=chromium
```

Expected: focused failures show the old console labels and Level 1 wording and
the missing “Reveal a hint” lesson control. Confirm failures are assertion
failures caused by the requested behavior, not syntax or setup errors.

- [ ] **Step 4: Implement the minimum production change**

In `src/ui/app-shell.js`, change only the visible and accessible console labels:

```js
ariaLabel: "Your program’s output"
textContent: "Your program’s output"
ariaLabel: "Errors and helpful hints"
textContent: "Errors and helpful hints"
```

- [ ] **Step 5: Move the view control into the lesson Hints section**

Remove the standalone `hintsHost` from the shell and returned element set. In
`src/ui/editor-view.js`, remove `ensureHintButton`, `revealedHints`,
`onShowHint`, and the returned `hintButton`; keep all run/reset/navigation/retry
behavior unchanged. Update `tests/unit/editor.test.js` by removing its
`hintsHost` fixture, hint callback, button click, and `selected` expectation
for the old editor-owned control while retaining all other control assertions.

Extend `renderLesson` in `src/ui/lesson-view.js` to accept
`onRevealHint` and `hintDisabled`. Inside the existing Hints section, append the
authored-hint list and a standard secondary button:

```js
button.dataset.action = "show-hint";
button.textContent =
  count >= level.challenge.hints.length
    ? "All hints revealed"
    : "Reveal a hint";
button.disabled =
  hintDisabled || count >= level.challenge.hints.length;
button.onclick = onRevealHint;
```

- [ ] **Step 6: Preserve trigger-scoped keyboard focus in the controller**

In `src/app/controller.js`, pass the existing `revealHint` callback and running
state to `renderLesson`. Let `revealHint(event)` capture whether
`event.currentTarget` is the currently focused lesson Hints button before
dispatch. After synchronous dispatch and render, restore focus to the
replacement lesson button only when:

- the activation came from `.lesson-section [data-action='show-hint']`;
- that control was focused before dispatch; and
- another hint remains, so the replacement button is enabled.

Do not restore lesson focus when activation came from the failure-feedback hint
action, and do not focus the disabled exhausted control after the third reveal.
The Chromium test must press Enter for both the first and second intermediate
reveals and assert that the replacement “Reveal a hint” button is focused after
each.

Stop passing hint fields to `renderEditorControls`.

- [ ] **Step 7: Rewrite Level 1 copy without changing validation**

Rewrite only Level 1 learner-rendered copy in
`src/curriculum/units/unit-01-base-camp.js` and the matching exact golden
fixture in `tests/unit/curriculum-schema.test.js`. Do not alter validation IDs,
validation files, starter code, expected output, rewards, or internal protocol
names.

Remove obsolete `.hints-host` styling and keep the lesson control on existing
button/layout primitives.

- [ ] **Step 8: Verify GREEN and regressions**

Run:

```bash
npx vitest run tests/unit/tooling.test.js tests/unit/editor.test.js tests/unit/curriculum-schema.test.js
npx playwright test tests/browser/accessibility.spec.js tests/browser/responsive.spec.js tests/browser/progression.spec.js --project=chromium
```

Expected: all focused unit and Chromium tests pass with pristine output.

- [ ] **Step 9: Run full acceptance verification**

Run:

```bash
npm run lint
npm run format:check
npm run test:unit
npm run build
npm run check:budgets
npx playwright test tests/browser/accessibility.spec.js tests/browser/responsive.spec.js tests/browser/progression.spec.js tests/browser/persistence.spec.js --project=chromium
git diff --check
```

Expected: every command exits 0. The generic `npm test` script’s pre-existing
Vitest collection of Playwright files is out of scope and must be documented,
not changed.

- [ ] **Step 10: Review and commit**

Obtain independent spec-compliance and code-quality review for the complete
diff from baseline `3b97661fca93ae2d45c11226ea3463ebdf0705fc`. Fix and re-review
all Critical or Important findings. Re-run Step 9 after any fix, then create
one final commit:

```bash
git add docs/superpowers src tests
git commit -m "fix: make level one beginner friendly"
```

Confirm `git status --short` is empty and do not merge, push, or deploy.
