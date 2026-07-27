# Python Quest Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete 50-level Python Quest local web game specified in the authoritative design, with gated progression, deterministic multi-case grading, saved local progress, an accessible expedition-journal UI, and self-hosted Pyodide execution in a recoverable Web Worker.

**Architecture:** A Vite-built vanilla JavaScript SPA owns curriculum, UI, state, and persistence. A dedicated module Worker owns pinned Pyodide, source policy, execution, virtual files, and declarative validation. Curriculum content and validation are split into ten unit modules; pure contracts use Vitest and browser/runtime behavior uses Playwright against real Pyodide.

**Tech Stack:** Node.js 22.22.2+, npm, Vite 8, vanilla JavaScript ES modules, CodeMirror 6, Pyodide 314.0.3, Vitest 4, Playwright 1.62, axe-core, CSS.

---

## 1. Execution authority and constraints

All implementation work happens in `/Users/tnt/teaching-myself`.

The sole product/content authority is:

`docs/superpowers/specs/2026-07-28-python-learning-game-design.md`

Do not copy application code from `/Users/tnt/Documents/Codex/2026-07-28/users-tnt-teaching-myself` or its resolved Dropbox path. That prototype is explicitly superseded. It may not be used as a shortcut for curriculum, grading, security, state, or UI implementation.

The repository begins with no commits. Its original `.gitignore` and `README.md`, plus the approved spec and this plan, are untracked. Task 0 creates the documentation baseline required before a Git worktree can exist. Do not implement on `main`.

The user requested planning only in the current phase. This document is the handoff; none of its application tasks are executed until a later implementation session.

## 2. Exact dependency pins

Runtime dependencies:

| Package | Version | Purpose |
|---|---:|---|
| `pyodide` | `314.0.3` | Browser CPython/WebAssembly runtime |
| `codemirror` | `6.0.2` | Editor base setup |
| `@codemirror/view` | `6.43.7` | Editor view/theme/keymaps |
| `@codemirror/state` | `6.7.1` | Editor state/effects |
| `@codemirror/lang-python` | `6.2.1` | Python language support |
| `@codemirror/commands` | `6.10.4` | Indentation and editing commands |
| `@fontsource/fraunces` | `5.3.0` | Display type |
| `@fontsource/atkinson-hyperlegible` | `5.3.0` | Body/UI type |
| `@fontsource/ibm-plex-mono` | `5.3.0` | Code/output type |

Development dependencies:

| Package | Version | Purpose |
|---|---:|---|
| `vite` | `8.1.5` | Dev server and production build |
| `vite-plugin-static-copy` | `4.1.1` | Copy exact Pyodide runtime assets |
| `vitest` | `4.1.10` | Unit/static contract tests |
| `jsdom` | `30.0.0` | DOM unit tests |
| `@playwright/test` | `1.62.0` | Browser/runtime/end-to-end tests |
| `@axe-core/playwright` | `4.12.1` | Automated accessibility checks |
| `eslint` | `10.8.0` | JavaScript lint |
| `@eslint/js` | `10.0.1` | ESLint recommended rules |
| `globals` | `17.8.0` | Browser, Worker, Node, and test globals |
| `prettier` | `3.9.6` | Deterministic formatting |

Use `--save-exact` and commit `package-lock.json`. Do not substitute newer packages during implementation.

## 3. Required npm scripts

`package.json` must expose exactly these commands:

```json
{
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 4173",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4173",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest run",
    "test:unit": "vitest run tests/unit",
    "test:browser": "playwright test",
    "test:browser:chromium": "playwright test --project=chromium",
    "test:curriculum": "playwright test tests/browser/curriculum-reference.spec.js tests/browser/curriculum-near-miss.spec.js tests/browser/curriculum-content.spec.js --project=chromium",
    "test:offline": "PYQUEST_SERVER=preview playwright test tests/browser/degraded-runtime.spec.js --project=chromium -g \"offline preview\"",
    "check:budgets": "node scripts/check-build-budgets.mjs",
    "verify": "npm run lint && npm run format:check && npm run test:unit && npm run build && npm run check:budgets && npm run test:browser && npm run test:offline"
  }
}
```

## 4. Locked module interfaces

Implementation may refine internals but must preserve these boundaries.

### Curriculum

```js
normalizeLevel(rawLevel) -> frozen normalized level
validateCurriculum(levels, validations) -> { ok, errors[] }
getLevel(levelId) -> normalized level
getValidation(validationId) -> validation record
getConceptProfile(levelId) -> closed policy profile
```

### State

```js
createInitialState() -> valid state
reduce(state, action) -> new valid state
selectCurrentLevel(state) -> level
selectCanNavigateTo(state, levelId) -> boolean
selectResolvedStarter(state, level) -> { code, baseSnapshot }
```

Reducer action types:

```text
HYDRATE
ONBOARDING_COMPLETED
SELECT_LEVEL
DRAFT_CHANGED
HINT_REVEALED
RUN_STARTED
RUN_PROGRESS
RUN_FINISHED
LEVEL_PASSED
RESET_DRAFT
PROJECT_USE_LATEST
SETTINGS_CHANGED
RUNTIME_STATUS_CHANGED
RESET_ALL
```

### Persistence

```js
loadProgress(storage, levels) -> repaired valid state fragment
saveProgress(storage, state) -> { ok, error? }
repairProgress(raw, levels) -> canonical persisted record
recomputeRewards(completed, levels) -> { xp, badges }
```

### Runtime protocol

Main to Worker:

```js
{ type: "init", requestId, indexURL, interruptBuffer? }
{ type: "run", requestId, level, validation, code }
```

Worker to main:

```js
{ type: "status", requestId?, status: "loading" | "ready" | "running" }
{ type: "progress", requestId, stage: "hidden-checking", completedCases, totalCases }
{ type: "result", requestId, result }
{ type: "fatal", requestId?, error: { name, message } }
```

`runner-client.js` owns Stop, soft deadlines, hard deadlines, termination, restart, request correlation, and stale-message rejection. `runner.worker.js` never touches DOM or persistence.

### Runner result

Use the exact result schema from design section 9.7. Never return `PyProxy` objects across the Worker boundary.

### UI

```js
createAppShell(root) -> named element references
renderApp(elements, state, derived) -> void
createEditor(parent, callbacks) -> { getCode, setCode, setReadOnly, focus, destroy }
createController(dependencies) -> { start, destroy }
```

The controller is the only module that coordinates state, storage, runtime, editor, and rendering. Views receive data and emit callbacks; they do not mutate global state.

## 5. Authoritative final file map

Every path is relative to `/Users/tnt/teaching-myself`.

```text
.gitignore
.prettierignore
README.md
eslint.config.js
index.html
package.json
package-lock.json
playwright.config.js
scripts/check-build-budgets.mjs
vite.config.js
src/main.js
src/app/bootstrap.js
src/app/controller.js
src/app/routing.js
src/app/security.js
src/curriculum/concepts.js
src/curriculum/schema.js
src/curriculum/index.js
src/curriculum/units/unit-01-base-camp.js
src/curriculum/units/unit-02-forked-path.js
src/curriculum/units/unit-03-looping-trail.js
src/curriculum/units/unit-04-supply-pack.js
src/curriculum/units/unit-05-map-room.js
src/curriculum/units/unit-06-function-forge.js
src/curriculum/units/unit-07-safety-cabin.js
src/curriculum/units/unit-08-module-observatory.js
src/curriculum/units/unit-09-workshop.js
src/curriculum/units/unit-10-final-expedition.js
src/curriculum/validations/unit-01.js
src/curriculum/validations/unit-02.js
src/curriculum/validations/unit-03.js
src/curriculum/validations/unit-04.js
src/curriculum/validations/unit-05.js
src/curriculum/validations/unit-06.js
src/curriculum/validations/unit-07.js
src/curriculum/validations/unit-08.js
src/curriculum/validations/unit-09.js
src/curriculum/validations/unit-10.js
src/editor/create-editor.js
src/editor/keymap.js
src/grading/feedback.js
src/grading/result-normalizer.js
src/persistence/defaults.js
src/persistence/progress-store.js
src/persistence/migrations.js
src/runtime/protocol.js
src/runtime/runner-client.js
src/runtime/runner.worker.js
src/runtime/harness.py.js
src/state/reducer.js
src/state/selectors.js
src/ui/app-shell.js
src/ui/lesson-view.js
src/ui/trail-map.js
src/ui/editor-view.js
src/ui/console-view.js
src/ui/feedback-view.js
src/ui/dialog.js
src/ui/celebration.js
src/styles/fonts.css
src/styles/tokens.css
src/styles/base.css
src/styles/layout.css
src/styles/components.css
src/styles/editor.css
src/styles/motion.css
tests/fixtures/reference-solutions/level-01.py ... level-50.py
tests/fixtures/near-misses/unit-01.js ... unit-10.js
tests/unit/tooling.test.js
tests/unit/curriculum-schema.test.js
tests/unit/concept-policy.test.js
tests/unit/reducer.test.js
tests/unit/progress-store.test.js
tests/unit/feedback.test.js
tests/unit/routing.test.js
tests/unit/runtime-client.test.js
tests/unit/editor.test.js
tests/browser/helpers/app-driver.js
tests/browser/runtime.spec.js
tests/browser/curriculum-reference.spec.js
tests/browser/curriculum-near-miss.spec.js
tests/browser/curriculum-content.spec.js
tests/browser/progression.spec.js
tests/browser/persistence.spec.js
tests/browser/accessibility.spec.js
tests/browser/responsive.spec.js
tests/browser/degraded-runtime.spec.js
tests/browser/performance.spec.js
```

The browser helper is test-only and drives the public UI. Do not expose a production `window` test API.

## 6. Implementation phases

| Phase | Tasks | Exit condition |
|---|---|---|
| 0. Baseline and tooling | 0-1 | Reproducible build, local Pyodide assets, test runners |
| 1. Contracts and content | 2-13 | Complete static 50-level curriculum and fixtures |
| 2. State and learner interface | 14-18 | Offline-readable, persistent, accessible SPA without runner |
| 3. Runtime and grading | 19-23 | Real Pyodide execution, policy, cases, feedback |
| 4. Integration and acceptance | 24-28 | Full progression, project lineage, cross-browser verification |

## 7. Task-by-task implementation

### Task 0: Establish the documentation baseline and isolated worktree

**Files:**

- Commit: `.gitignore`
- Commit: `README.md`
- Commit: `docs/superpowers/specs/2026-07-28-python-learning-game-design.md`
- Commit: `docs/superpowers/plans/2026-07-28-python-learning-game-implementation-plan.md`

- [ ] **Step 1: Inspect the unborn repository**

Run:

```bash
git status --short
git log --oneline -1
```

Expected: the four baseline paths are untracked; `git log` reports that `main` has no commits. If any application files or commits exist, stop and reconcile rather than overwriting them.

- [ ] **Step 2: Create the planning-only root commit**

Run:

```bash
git add .gitignore README.md docs/superpowers/specs/2026-07-28-python-learning-game-design.md docs/superpowers/plans/2026-07-28-python-learning-game-implementation-plan.md
git commit -m "docs: define Python Quest"
```

Expected: one root commit containing only baseline documentation and ignore rules.

- [ ] **Step 3: Invoke the required isolation workflow**

Use `superpowers:using-git-worktrees`. Create a worktree and branch named `feat/python-quest`; prefer the location selected by that skill. Do not create application files on `main`.

- [ ] **Step 4: Confirm execution context**

Run from the new worktree:

```bash
git branch --show-current
git status --short
```

Expected: branch `feat/python-quest`; no uncommitted files.

### Task 1: Scaffold the pinned toolchain and same-origin runtime assets

**Files:**

- Create: `package.json`
- Create: `package-lock.json`
- Create: `vite.config.js`
- Create: `playwright.config.js`
- Create: `eslint.config.js`
- Create: `.prettierignore`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/app/security.js`
- Create: `tests/unit/tooling.test.js`

- [ ] **Step 1: Create package metadata**

Set `name` to `teaching-myself-python-quest`, `private` to true, `type` to `module`, and `engines.node` to `>=22.22.2`. Add the exact scripts from section 3.

- [ ] **Step 2: Install exact dependencies**

Run:

```bash
npm install --save-exact pyodide@314.0.3 codemirror@6.0.2 @codemirror/view@6.43.7 @codemirror/state@6.7.1 @codemirror/lang-python@6.2.1 @codemirror/commands@6.10.4 @fontsource/fraunces@5.3.0 @fontsource/atkinson-hyperlegible@5.3.0 @fontsource/ibm-plex-mono@5.3.0
npm install --save-dev --save-exact vite@8.1.5 vite-plugin-static-copy@4.1.1 vitest@4.1.10 jsdom@30.0.0 @playwright/test@1.62.0 @axe-core/playwright@4.12.1 eslint@10.8.0 @eslint/js@10.0.1 globals@17.8.0 prettier@3.9.6
npx playwright install chromium firefox webkit
```

Expected: successful install, exact versions in `package.json`, generated lockfile.

- [ ] **Step 3: Write the failing tooling contract**

`tests/unit/tooling.test.js` must assert:

```js
expect(PYODIDE_VERSION).toBe("314.0.3");
expect(CSP_NONCE).toBe("python-quest-codemirror");
expect(PYODIDE_ASSETS).toEqual([
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
]);
```

Run:

```bash
npm run test:unit -- tests/unit/tooling.test.js
```

Expected: FAIL because Vite config exports do not exist.

- [ ] **Step 4: Implement Vite config**

Export `CSP_NONCE = "python-quest-codemirror"` from `src/app/security.js`. Import it into `vite.config.js`. Export `PYODIDE_VERSION`, `PYODIDE_ASSETS`, and a static-copy target resolving the installed `pyodide` package directory. Copy only the five exact files to `assets/pyodide`.

Set dev and preview headers:

```text
Content-Security-Policy
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
```

Use the exact CSP from spec section 9.8.

The generated `style-src` must be exactly `'self' 'nonce-python-quest-codemirror'`. Do not add `'unsafe-inline'`.

- [ ] **Step 5: Create minimal shell**

`index.html` contains `#app`, metadata, no inline script/style, and `<script type="module" src="/src/main.js">`. `src/main.js` renders the text `Python Quest` only as a temporary scaffold.

- [ ] **Step 6: Configure lint, format, Vitest, and Playwright**

ESLint covers browser modules, module Workers, Node config/tests, and Vitest/Playwright globals without disabling recommended correctness rules. Prettier ignores `dist/`, `node_modules/`, and copied runtime binaries.

Playwright uses `http://127.0.0.1:4173` and selects its server command from `PYQUEST_SERVER`: default is `npm run dev`; value `preview` is `npm run build && npm run preview`. Define `chromium`, `firefox`, `webkit`, `mobile-chromium`, and `mobile-webkit` projects. Chromium runs every specification. Other projects ignore the three exhaustive curriculum specifications but run runtime, progression, persistence, accessibility, responsive, degraded, and performance coverage.

- [ ] **Step 7: Verify scaffold**

Run:

```bash
npm run test:unit -- tests/unit/tooling.test.js
npm run lint
npm run format:check
npm run build
test -f dist/assets/pyodide/pyodide.asm.wasm
test -f dist/assets/pyodide/python_stdlib.zip
```

Expected: all commands exit 0; build contains both exact runtime files.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json vite.config.js playwright.config.js eslint.config.js .prettierignore index.html src/main.js src/app/security.js tests/unit/tooling.test.js
git commit -m "chore: scaffold Python Quest toolchain"
```

### Task 2: Implement normalized curriculum and concept-policy schemas

**Files:**

- Create: `src/curriculum/concepts.js`
- Create: `src/curriculum/schema.js`
- Create: `tests/unit/curriculum-schema.test.js`
- Create: `tests/unit/concept-policy.test.js`

- [ ] **Step 1: Write failing normalization tests**

Test exact kind defaults, three-hint requirement, checkpoint cadence, unique IDs/slugs, frozen output, validation reference, non-passing starter declaration, and exact estimated minutes.

Run:

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js
```

Expected: FAIL with missing `normalizeLevel`.

- [ ] **Step 2: Write failing concept matrix tests**

Represent every row in spec section 3.2 as data. Test at least:

```js
expect(profileFor(1).calls).toContain("print");
expect(profileFor(12).rangeArgCounts).toEqual([1]);
expect(profileFor(13).rangeArgCounts).toEqual([1, 2, 3]);
expect(profileFor(22).methods).not.toContain("items");
expect(profileFor(23).methods).toContain("items");
expect(profileFor(39).imports.statistics).toContain("mean");
expect(profileFor(50).deniedNames).toContain("eval");
```

Run and expect missing exports.

- [ ] **Step 3: Implement schema helpers**

Implement pure normalization and validation. Constructor defaults:

```js
const MINUTES_BY_KIND = {
  lesson: 6,
  checkpoint: 15,
  project: 12,
  final: 30,
};
```

Default example explanation is the exact sentence from spec section 12.2. Reject unknown level keys in development/tests to catch typos.

- [ ] **Step 4: Implement closed concept data**

Use declarative profile data only. Unlisted syntax/calls/imports are denied. Do not implement Python AST parsing here; this module provides the policy consumed later by the Worker and validates content metadata.

- [ ] **Step 5: Verify**

Run:

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js tests/unit/concept-policy.test.js
```

Expected: PASS for all schema and profile tests.

- [ ] **Step 6: Commit**

```bash
git add src/curriculum/concepts.js src/curriculum/schema.js tests/unit/curriculum-schema.test.js tests/unit/concept-policy.test.js
git commit -m "feat: define curriculum and concept contracts"
```

### Task 3: Author Unit 1 - Base Camp

**Files:**

- Create: `src/curriculum/units/unit-01-base-camp.js`
- Create: `src/curriculum/validations/unit-01.js`
- Create: `tests/fixtures/reference-solutions/level-01.py` through `level-05.py`
- Create: `tests/fixtures/near-misses/unit-01.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 1 static assertions**

Assert IDs 1-5, exact titles/kinds/rewards, level 5 badge, exact copy/starter/hints/success strings, and validation IDs.

- [ ] **Step 2: Author levels exactly from spec**

Transcribe section "Unit 1 - Base Camp" without paraphrasing. Use only normalized schema fields.

- [ ] **Step 3: Author declarative validations**

Encode exact source and visible checks. Unit 1 fixed outputs rely on source relationships to prevent literal shortcuts.

- [ ] **Step 4: Add test fixtures**

Create one clear reference solution per level. Near misses include direct literal `print(17)` at level 2, printing a literal instead of `direction` at level 3, missing f-string at level 4, and at least three checkpoint misses.

- [ ] **Step 5: Run targeted tests**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 1"
```

Expected: PASS for Unit 1.

- [ ] **Step 6: Commit**

```bash
git add src/curriculum/units/unit-01-base-camp.js src/curriculum/validations/unit-01.js tests/fixtures/reference-solutions/level-0{1,2,3,4,5}.py tests/fixtures/near-misses/unit-01.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Base Camp curriculum"
```

### Task 4: Author Unit 2 - Forked Path

**Files:**

- Create: `src/curriculum/units/unit-02-forked-path.js`
- Create: `src/curriculum/validations/unit-02.js`
- Create: `tests/fixtures/reference-solutions/level-06.py` through `level-10.py`
- Create: `tests/fixtures/near-misses/unit-02.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing assertions for levels 6-10**

Cover input queues, boundaries 13/18, exact `ifElifElseChain`, checkpoint reward, and three hints per level.

- [ ] **Step 2: Transcribe exact Unit 2 content and validators**

Use multi-case inputs exactly as specified. `elif` is encoded as the relationship matcher, never as a nonexistent AST node.

- [ ] **Step 3: Add reference and near-miss fixtures**

Near misses cover hard-coded names, text concatenation without `int`, quoted booleans, separate `if` blocks, and all three checkpoint boundaries.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 2"
git add src/curriculum/units/unit-02-forked-path.js src/curriculum/validations/unit-02.js tests/fixtures/reference-solutions/level-{06,07,08,09,10}.py tests/fixtures/near-misses/unit-02.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Forked Path curriculum"
```

Expected: targeted tests pass before commit.

### Task 5: Author Unit 3 - Looping Trail

**Files:**

- Create: `src/curriculum/units/unit-03-looping-trail.js`
- Create: `src/curriculum/validations/unit-03.js`
- Create: `tests/fixtures/reference-solutions/level-11.py` through `level-15.py`
- Create: `tests/fixtures/near-misses/unit-03.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing assertions for levels 11-15**

Assert one/two/three argument range profiles, while decrement requirement, accumulator placement, and checkpoint use of both loop kinds.

- [ ] **Step 2: Author exact content and validation records**

Hidden cases are the exact values in the spec. Encode the infinite-loop teaching error through timeout feedback, not a hidden expected result.

- [ ] **Step 3: Add fixtures**

Near misses include no while update, stop-inclusive range error, manual prints instead of range, print inside accumulator loop, and at least three checkpoint errors.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 3"
git add src/curriculum/units/unit-03-looping-trail.js src/curriculum/validations/unit-03.js tests/fixtures/reference-solutions/level-{11,12,13,14,15}.py tests/fixtures/near-misses/unit-03.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Looping Trail curriculum"
```

### Task 6: Author Unit 4 - Supply Pack

**Files:**

- Create: `src/curriculum/units/unit-04-supply-pack.js`
- Create: `src/curriculum/validations/unit-04.js`
- Create: `tests/fixtures/reference-solutions/level-16.py` through `level-20.py`
- Create: `tests/fixtures/near-misses/unit-04.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 4 assertions**

Cover list literals, index 0/-1, append call, direct list iteration, dynamic manifest input, and badge metadata.

- [ ] **Step 2: Author exact content, validators, and fixtures**

Do not accept manual repeated print calls at levels 19/20. Near misses cover tuple instead of list, off-by-one index, assigning append result, and replaced original list.

- [ ] **Step 3: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 4"
git add src/curriculum/units/unit-04-supply-pack.js src/curriculum/validations/unit-04.js tests/fixtures/reference-solutions/level-{16,17,18,19,20}.py tests/fixtures/near-misses/unit-04.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Supply Pack curriculum"
```

### Task 7: Author Unit 5 - Map Room

**Files:**

- Create: `src/curriculum/units/unit-05-map-room.js`
- Create: `src/curriculum/validations/unit-05.js`
- Create: `tests/fixtures/reference-solutions/level-21.py` through `level-25.py`
- Create: `tests/fixtures/near-misses/unit-05.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 5 assertions**

Explicitly prove `.items()` is absent from level 22 challenge policy and available at level 23, tuple unpacking precedes checkpoint usage, and set outputs never depend on set order.

- [ ] **Step 2: Author exact records**

Level 22 loops keys and indexes values. Level 23 teaches tuple/item-pair unpacking. Level 25 combines `.items()`, tuple, and set exactly as specified.

- [ ] **Step 3: Add fixtures**

Near misses cover invalid dictionary syntax, `.items()` used one level early, list instead of tuple, dictionary instead of set, and duplicate-count checkpoint errors.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 5"
git add src/curriculum/units/unit-05-map-room.js src/curriculum/validations/unit-05.js tests/fixtures/reference-solutions/level-{21,22,23,24,25}.py tests/fixtures/near-misses/unit-05.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Map Room curriculum"
```

### Task 8: Author Unit 6 - Function Forge

**Files:**

- Create: `src/curriculum/units/unit-06-function-forge.js`
- Create: `src/curriculum/validations/unit-06.js`
- Create: `tests/fixtures/reference-solutions/level-26.py` through `level-30.py`
- Create: `tests/fixtures/near-misses/unit-06.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 6 assertions**

Cover exact function names/signatures, `pass` scaffold policy, print-versus-return contracts, default argument shape, tuple return, and direct call cases.

- [ ] **Step 2: Author exact records and fixtures**

Near misses include define-without-call, hard-coded parameter output, print instead of return, ignored custom default argument, and return-inside-loop checkpoint.

- [ ] **Step 3: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 6"
git add src/curriculum/units/unit-06-function-forge.js src/curriculum/validations/unit-06.js tests/fixtures/reference-solutions/level-{26,27,28,29,30}.py tests/fixtures/near-misses/unit-06.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Function Forge curriculum"
```

### Task 9: Author Unit 7 - Safety Cabin

**Files:**

- Create: `src/curriculum/units/unit-07-safety-cabin.js`
- Create: `src/curriculum/validations/unit-07.js`
- Create: `tests/fixtures/reference-solutions/level-31.py` through `level-35.py`
- Create: `tests/fixtures/near-misses/unit-07.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 7 assertions**

Cover targeted exception types, seeded files, exact file bytes including final newline, safe filenames, absent invalid file, and custom filename.

- [ ] **Step 2: Author exact records**

Do not use host paths. Validation file paths are relative and become Worker workspace paths only.

- [ ] **Step 3: Add fixtures**

Near misses cover bare except, risky operation outside try, invalid negative score accepted, missing final newline, write instead of read, and invalid checkpoint file creation.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 7"
git add src/curriculum/units/unit-07-safety-cabin.js src/curriculum/validations/unit-07.js tests/fixtures/reference-solutions/level-{31,32,33,34,35}.py tests/fixtures/near-misses/unit-07.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Safety Cabin curriculum"
```

### Task 10: Author Unit 8 - Module Observatory

**Files:**

- Create: `src/curriculum/units/unit-08-module-observatory.js`
- Create: `src/curriculum/validations/unit-08.js`
- Create: `tests/fixtures/reference-solutions/level-36.py` through `level-40.py`
- Create: `tests/fixtures/near-misses/unit-08.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 8 assertions**

Assert the exact import allowlist, `math.sqrt`, `math.ceil`, seeded `randint`, `statistics.mean` alias, trusted reference names, and checkpoint's seeded index lookup.

- [ ] **Step 2: Author exact records**

No `random.choice`, package loading, or extra module may appear. Reference expected random values through named trusted harness references where specified.

- [ ] **Step 3: Add fixtures**

Near misses cover hard-coded sqrt, normal rounding, seed outside function, missing alias, and checkpoint raw mean/non-seeded index.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 8"
git add src/curriculum/units/unit-08-module-observatory.js src/curriculum/validations/unit-08.js tests/fixtures/reference-solutions/level-{36,37,38,39,40}.py tests/fixtures/near-misses/unit-08.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Module Observatory curriculum"
```

### Task 11: Author Unit 9 - Workshop

**Files:**

- Create: `src/curriculum/units/unit-09-workshop.js`
- Create: `src/curriculum/validations/unit-09.js`
- Create: `tests/fixtures/reference-solutions/level-41.py` through `level-45.py`
- Create: `tests/fixtures/near-misses/unit-09.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 9 assertions**

Cover class/instance identity, independent attributes, return from method, state mutation, dictionary-backed QuestPack, duplicate accumulation, and key-loop total.

- [ ] **Step 2: Author exact records and fixtures**

Do not use class-level mutable inventory or `.values()`. Near misses cover assigning class not instance, local constructor variable, hard-coded introduction, shared/global count, and duplicate replacement.

- [ ] **Step 3: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 9"
git add src/curriculum/units/unit-09-workshop.js src/curriculum/validations/unit-09.js tests/fixtures/reference-solutions/level-{41,42,43,44,45}.py tests/fixtures/near-misses/unit-09.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Workshop curriculum"
```

### Task 12: Author Unit 10 - Final Expedition

**Files:**

- Create: `src/curriculum/units/unit-10-final-expedition.js`
- Create: `src/curriculum/validations/unit-10.js`
- Create: `tests/fixtures/reference-solutions/level-46.py` through `level-50.py`
- Create: `tests/fixtures/near-misses/unit-10.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Add failing Unit 10 assertions**

Assert level kinds `project, project, project, project, final`, inline versus carry-forward starters, exact append scaffolds, no old demo prints in stages 46-49, reward 50 at level 50, and every setup/assertion kind.

- [ ] **Step 2: Author exact project content**

Level 46 is a clean definition scaffold. Levels 47-50 carry forward the prior passing snapshot and append only their stage scaffold. Level 50 prints the stripped report once.

- [ ] **Step 3: Author exact declarative project scenarios**

Use `bindValue`, `construct`, `callFunction`, `callMethod`, `snapshot`, and `instrumentFunctions`. Use binding references for pack identity and mutation checks. No callbacks or source strings.

- [ ] **Step 4: Add fixtures**

Reference solutions are cumulative. Near misses cover negative quantity acceptance, parser deletion, class state replacement, loader input mutation, invalid row insertion, report newline/order errors, main reimplementation, wrong helper call order, and at least three final-project failures.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 10"
git add src/curriculum/units/unit-10-final-expedition.js src/curriculum/validations/unit-10.js tests/fixtures/reference-solutions/level-{46,47,48,49,50}.py tests/fixtures/near-misses/unit-10.js tests/unit/curriculum-schema.test.js
git commit -m "feat: add Final Expedition curriculum"
```

### Task 13: Aggregate and statically audit the complete curriculum

**Files:**

- Create: `src/curriculum/index.js`
- Modify: `tests/unit/curriculum-schema.test.js`
- Modify: `tests/unit/concept-policy.test.js`

- [ ] **Step 1: Write failing aggregate tests**

Assert:

```text
50 contiguous levels
10 units of 5
checkpoint IDs exactly 5,10,...,50
40 x 10 XP + 9 x 30 XP + 50 XP = 720
10 exact badges
50 unique validation IDs
exactly one visible case per level
1-6 total cases per level
three hints per level
all referenced feedback keys exist later
all matcher/setup/assertion kinds are canonical
no production reference solution
```

Expected: FAIL until aggregator exports all records.

- [ ] **Step 2: Implement immutable aggregation**

Normalize and freeze all level and validation records at module load in development/test. Throw one readable aggregate error listing every invalid path.

- [ ] **Step 3: Add cross-unit concept tests**

Test representative examples/starters metadata against permitted profiles. Full Python AST enforcement waits for real Pyodide but import/method declarations must already be consistent.

- [ ] **Step 4: Verify**

```bash
npm run test:unit -- tests/unit/curriculum-schema.test.js tests/unit/concept-policy.test.js
```

Expected: all 50-level static contracts pass.

- [ ] **Step 5: Commit**

```bash
git add src/curriculum/index.js tests/unit/curriculum-schema.test.js tests/unit/concept-policy.test.js
git commit -m "test: audit complete Python Quest curriculum"
```

### Task 14: Implement state reducer, gating, rewards, and selectors

**Files:**

- Create: `src/state/reducer.js`
- Create: `src/state/selectors.js`
- Create: `src/persistence/defaults.js`
- Create: `tests/unit/reducer.test.js`

- [ ] **Step 1: Write failing reducer tests**

Cover initial level 1 only, locked selection ignored, failed run no unlock, pass unlocks exactly one, first-pass XP only, replay failure preserves completion, hint reveal no XP cost, checkpoint badge once, final no level 51, and `SETTINGS_CHANGED` accepting only `system|full|reduced` motion and `normal|large` font scale.

- [ ] **Step 2: Write failing project transition tests**

Cover revision 1, re-pass increment, atomic matching completion/snapshot, first carry-forward draft, newer-upstream detection, confirm replacement, cancel no-op, and no automatic downstream overwrite.

- [ ] **Step 3: Implement pure reducer**

No storage, DOM, timers, or Worker calls. Validate action payloads and return unchanged state for illegal transitions. `LEVEL_PASSED` accepts only a verified grader result supplied by controller.

- [ ] **Step 4: Implement selectors**

Selectors compute progress, XP/badge presentation, current unit, next level, resolved starter, lineage status, navigation state, effective motion, and the root attributes `data-motion` and `data-font-scale`.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/reducer.test.js
git add src/state/reducer.js src/state/selectors.js src/persistence/defaults.js tests/unit/reducer.test.js
git commit -m "feat: add gated progression state"
```

### Task 15: Implement persistence repair, migration, and hash routing

**Files:**

- Create: `src/persistence/progress-store.js`
- Create: `src/persistence/migrations.js`
- Create: `src/app/routing.js`
- Create: `tests/unit/progress-store.test.js`
- Create: `tests/unit/routing.test.js`

- [ ] **Step 1: Write failing progress repair tests**

Use the exact valid example from spec section 6.4. Add corrupt JSON, wrong types, out-of-range IDs, gap completion, forged XP, oversized code, missing project revision, mismatched snapshot code/revision, bad draft lineage, quota exception, and unknown fields.

- [ ] **Step 2: Write failing routing tests**

Cover `#level=12`, malformed hash, level 0/51, locked target normalization, Back/Forward selection, and hash updates without reload.

- [ ] **Step 3: Implement repair and storage**

Use only key `teaching-myself:python-quest:v1`. Completion `passingCode` is authoritative. Reconstruct project snapshots exactly as specified. Preserve current in-memory state and return `{ ok:false }` on storage exceptions.

- [ ] **Step 4: Implement routing**

Routing requests an action through controller/reducer; it never mutates state or bypasses selectors.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/progress-store.test.js tests/unit/routing.test.js
git add src/persistence/progress-store.js src/persistence/migrations.js src/app/routing.js tests/unit/progress-store.test.js tests/unit/routing.test.js
git commit -m "feat: persist and repair learner progress"
```

### Task 16: Build the visual system and semantic app shell

**Files:**

- Create: `src/ui/app-shell.js`
- Create: `src/app/bootstrap.js`
- Create: `src/app/controller.js`
- Create: `src/styles/fonts.css`
- Create: `src/styles/tokens.css`
- Create: `src/styles/base.css`
- Create: `src/styles/layout.css`
- Create: `src/styles/components.css`
- Create: `src/styles/motion.css`
- Modify: `src/main.js`
- Modify: `index.html`

- [ ] **Step 1: Write a failing DOM shell test**

Add a jsdom test in `tests/unit/tooling.test.js` requiring semantic `header`, `nav`, `main`, onboarding host, editor region, console region, feedback live region, settings button, one `h1`, and no authored inline style/script.

- [ ] **Step 2: Import exact local fonts and tokens**

Import only specified weights/subsets. Implement every color token in spec section 8.1, focus ring, type scale, spacing scale, 44 px target minimum, and reduced-motion override.

- [ ] **Step 3: Create semantic shell**

Return named references instead of querying repeatedly. Include skip link, top status, map host, lesson host, editor host, console stdout/stderr/input regions, feedback, hints, Previous/Next, and dialog host.

- [ ] **Step 4: Create the permanent bootstrap/controller boundary**

`bootstrap.js` constructs storage, repaired state, shell, and controller. `controller.js` implements `start`/`destroy`, renders the exact onboarding copy, dispatches `ONBOARDING_COMPLETED`, and transitions to the level shell. It accepts an optional runtime dependency but does not start Python yet. `main.js` only calls bootstrap. Later tasks extend this same controller; no temporary coordinator is introduced.

- [ ] **Step 5: Implement three responsive layouts**

Use exact desktop/tablet/mobile breakpoints and content order. Add CSS topographic background and line-art compass without remote images.

- [ ] **Step 6: Verify**

```bash
npm run test:unit -- tests/unit/tooling.test.js
npm run build
```

Expected: semantic shell test and build pass; no external font request appears in built CSS.

- [ ] **Step 7: Commit**

```bash
git add index.html src/main.js src/app/bootstrap.js src/app/controller.js src/ui/app-shell.js src/styles/fonts.css src/styles/tokens.css src/styles/base.css src/styles/layout.css src/styles/components.css src/styles/motion.css tests/unit/tooling.test.js
git commit -m "feat: build Python Quest visual shell"
```

### Task 17: Render lessons, trail map, navigation, dialogs, and celebrations

**Files:**

- Create: `src/ui/lesson-view.js`
- Create: `src/ui/trail-map.js`
- Create: `src/ui/dialog.js`
- Create: `src/ui/celebration.js`
- Modify: `src/styles/components.css`
- Modify: `tests/unit/tooling.test.js`

- [ ] **Step 1: Write failing rendering tests**

Test exact lesson anatomy order, text-only rendering of learner/content strings, checkpoint labels, locked/completed/current map states, state text not color-only, and dialog initial focus/cancel.

- [ ] **Step 2: Render lesson content**

Use `textContent` for all copy and code. Never use curriculum HTML. Render mission, what, why, example code/output/explanation, challenge, constraints, and reward.

- [ ] **Step 3: Render trail map**

Group 50 nodes into ten units. Locked details stay hidden. Mobile map is a full-height accessible dialog; desktop map is sticky.

- [ ] **Step 4: Implement dialogs and celebration**

Use focus trapping, Escape cancel, focus restoration, and explicit destructive copy. Celebration is CSS-only and no-op under reduced motion.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/tooling.test.js
git add src/ui/lesson-view.js src/ui/trail-map.js src/ui/dialog.js src/ui/celebration.js src/styles/components.css tests/unit/tooling.test.js
git commit -m "feat: render lessons and trail navigation"
```

### Task 18: Add CodeMirror, drafts, hints, reset controls, and console views

**Files:**

- Create: `src/editor/create-editor.js`
- Create: `src/editor/keymap.js`
- Create: `src/ui/editor-view.js`
- Create: `src/ui/console-view.js`
- Create: `src/ui/feedback-view.js`
- Create: `src/styles/editor.css`
- Create: `tests/unit/editor.test.js`
- Modify: `src/styles/components.css`
- Modify: `src/main.js`

- [ ] **Step 1: Write failing editor adapter tests**

Test `getCode`, `setCode`, read-only state, change callback, Cmd/Ctrl+Enter callback, four-space Tab, Shift+Tab, Ctrl+M tab-focus mode announcement, and destroy.

Run:

```bash
npm run test:unit -- tests/unit/editor.test.js
```

Expected: FAIL because `createEditor` does not exist.

- [ ] **Step 2: Implement light CodeMirror configuration**

Use Python language, line numbers, bracket matching, history, search, custom field-journal theme, and no autocomplete that writes solutions. Add `EditorView.cspNonce.of(CSP_NONCE)` using `src/app/security.js`. Unit/browser checks require every CodeMirror-generated `style` element to carry `nonce="python-quest-codemirror"`; never add `unsafe-inline`.

- [ ] **Step 3: Implement editor controls**

Run, Stop, Reset starter, Previous, Next, and hint buttons expose exact disabled/state labels. Run is the primary action.

- [ ] **Step 4: Implement console and feedback views**

Render input transcript, stdout, stderr, error summary, technical details, expected/actual output, hidden-case message, hint ladder, and storage warning as text.

- [ ] **Step 5: Wire 400 ms draft callback at the adapter boundary**

Controller integration comes later; expose the callback and immediate flush hook for navigation/run.

- [ ] **Step 6: Verify and commit**

```bash
npm run test:unit -- tests/unit/editor.test.js
npm run build
git add src/editor/create-editor.js src/editor/keymap.js src/ui/editor-view.js src/ui/console-view.js src/ui/feedback-view.js src/styles/editor.css src/styles/components.css src/main.js tests/unit/editor.test.js
git commit -m "feat: add learner editor and feedback panels"
```

### Task 19: Implement the runtime protocol and client state machine with a fake Worker

**Files:**

- Create: `src/runtime/protocol.js`
- Create: `src/runtime/runner-client.js`
- Create: `tests/unit/runtime-client.test.js`

- [ ] **Step 1: Write failing request-correlation tests**

Cover init, one active run, stale result ignored, matching result accepted, correlated `hidden-checking` progress delivered, stale progress ignored, fatal error, startup deadline, and destroy.

- [ ] **Step 2: Write failing Stop/timeout tests**

Cover SharedArrayBuffer signal value 2, no-SAB immediate Stop termination, 3-second regular and 5-second checkpoint soft budgets, hard budget +1 second, and exact restart state sequence.

- [ ] **Step 3: Implement protocol guards**

Reject unknown message/progress types, wrong request IDs, non-plain payloads, source over 20 KiB, and run while non-ready.

- [ ] **Step 4: Implement Worker factory/restart**

Inject Worker/timer factories for unit tests. After every Stop/timeout, terminate and create a new Worker. Normal result/error returns to ready without restart.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/runtime-client.test.js
git add src/runtime/protocol.js src/runtime/runner-client.js tests/unit/runtime-client.test.js
git commit -m "feat: add recoverable runtime client"
```

### Task 20: Load self-hosted Pyodide in the module Worker

**Files:**

- Create: `src/runtime/runner.worker.js`
- Create: `tests/browser/runtime.spec.js`
- Create: `tests/browser/helpers/app-driver.js`
- Modify: `src/app/bootstrap.js`
- Modify: `src/app/controller.js`
- Modify: `src/main.js`

- [ ] **Step 1: Write a failing real-browser startup test**

Start the public app, complete onboarding, and assert status transitions loading to ready. Capture network requests and assert every Pyodide URL is same-origin under `/assets/pyodide/`.

Run:

```bash
npm run test:browser:chromium -- tests/browser/runtime.spec.js -g "loads self-hosted Pyodide"
```

Expected: FAIL because Worker/runtime integration does not exist.

- [ ] **Step 2: Extend the permanent bootstrap/controller**

Inject `runner-client` into the existing controller. Start runtime only after `ONBOARDING_COMPLETED`; compute and pass exact `indexURL`. Preserve the controller boundary created in Task 16.

- [ ] **Step 3: Implement Worker initialization**

Import `loadPyodide` from pinned package in a module Worker, call with passed `indexURL`, set interrupt buffer when supplied, initialize no learner globals yet, and emit ready.

- [ ] **Step 4: Remove worker-global browser capabilities after startup**

Retain message sender in closure. Remove configurable `fetch`, `WebSocket`, `EventSource`, `XMLHttpRequest`, and `indexedDB` references after all runtime assets load. Fail explicitly if required runtime asset load fails.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:browser:chromium -- tests/browser/runtime.spec.js -g "loads self-hosted Pyodide"
git add src/runtime/runner.worker.js src/app/bootstrap.js src/app/controller.js src/main.js tests/browser/runtime.spec.js tests/browser/helpers/app-driver.js
git commit -m "feat: load local Pyodide in a worker"
```

### Task 21: Implement Python AST policy, builtins, imports, and error translation data

**Files:**

- Create: `src/runtime/harness.py.js`
- Modify: `src/runtime/runner.worker.js`
- Modify: `tests/browser/runtime.spec.js`
- Create: `src/grading/feedback.js`
- Create: `tests/unit/feedback.test.js`

- [ ] **Step 1: Write failing source-policy browser tests**

Test level-aware acceptance/rejection for every concept boundary, including `.items()` at 22/23, range arities at 12/13, `pass` at 25/26, imports at 35/36/38/39, and classes at 40/41.

- [ ] **Step 2: Write failing global-denial tests**

Reject `js`, `pyodide`, `micropip`, all unlisted imports, `eval`, `exec`, `compile`, dunder introspection, dynamic import spellings, absolute/traversal paths, and code over limit before learner execution.

- [ ] **Step 3: Implement AST visitor and canonical matchers**

Implement every matcher kind from spec section 4.2. Match actual AST structure, never raw word tokens. Return stable failure codes and source locations.

- [ ] **Step 4: Implement restricted builtins/import wrapper**

Include only runtime essentials plus level-permitted builtins and exception classes. Include `__build_class__` only when classes are permitted. Imports accept only exact allowlisted standard modules/members.

- [ ] **Step 5: Implement feedback catalog**

Map generic Python errors and every authored mistake/validator code to exact learner copy. Unit tests assert every validation feedback key resolves and no message contains shame language.

- [ ] **Step 6: Verify and commit**

```bash
npm run test:unit -- tests/unit/feedback.test.js
npm run test:browser:chromium -- tests/browser/runtime.spec.js -g "source policy|denies"
git add src/runtime/harness.py.js src/runtime/runner.worker.js src/grading/feedback.js tests/unit/feedback.test.js tests/browser/runtime.spec.js
git commit -m "feat: enforce beginner Python source policy"
```

### Task 22: Implement isolated execution, streams, files, and validator setup DSL

**Files:**

- Modify: `src/runtime/harness.py.js`
- Modify: `src/runtime/runner.worker.js`
- Modify: `tests/browser/runtime.spec.js`

- [ ] **Step 1: Write failing stream/input tests**

Cover CRLF normalization, exactly one terminal LF removal, extra blank line failure, separate stderr, exact input consumption, prompt/answer transcript, EOF after queue, and output truncation.

- [ ] **Step 2: Write failing namespace/filesystem tests**

Prove fresh globals/files per case and attempt, seeded files, safe read/write, exact bytes, absence, file count/size quota, symlink denial, absolute/traversal denial, and cleanup after errors.

- [ ] **Step 3: Write failing setup DSL tests**

Exercise every operation and assertion:

```text
bindValue
construct
callFunction
callMethod
snapshot
instrumentFunctions
stdoutExact
stderrExact
inputsConsumed
symbolExists
namespaceValue
callReturn
callStdout
classScenario
fileExact
fileAbsent
fileCountAtMost
bindingValue
sameIdentity
notMutated
callOrder
referenceEqual
```

Also reject unknown operations, duplicate bindings, broken references, and non-JSON snapshots.

- [ ] **Step 4: Implement case lifecycle**

For every case: create directory, seed files, create globals, install hooks, execute learner module, execute ordered setup, evaluate all assertions, capture result, restore hooks/cwd, destroy proxies, remove directory in `finally`.

After the visible case passes, and only when at least one hidden case remains, `runner.worker.js` must post the correlated progress message from spec section 9.7 before starting hidden execution:

```js
{
  type: "progress",
  requestId,
  stage: "hidden-checking",
  completedCases: 1,
  totalCases: validation.cases.length
}
```

Emit no progress message when the visible case fails or no hidden case exists. Add a runtime browser assertion for all three branches.

- [ ] **Step 5: Implement trusted references**

Add only named `seededRandInt` and `ceilMeanAndSeededIndex`. Never evaluate a reference code string from content data.

- [ ] **Step 6: Implement quotas and result conversion**

Enforce exact source/output/input/file/case/time limits. Convert all return data to plain structured-clone-safe JavaScript and destroy every proxy.

- [ ] **Step 7: Verify and commit**

```bash
npm run test:browser:chromium -- tests/browser/runtime.spec.js -g "streams|input|filesystem|setup DSL|isolation"
git add src/runtime/harness.py.js src/runtime/runner.worker.js tests/browser/runtime.spec.js
git commit -m "feat: execute and validate isolated Python cases"
```

### Task 23: Implement result normalization, grading flow, and controller integration

**Files:**

- Create: `src/grading/result-normalizer.js`
- Modify: `src/app/controller.js`
- Modify: `src/app/bootstrap.js`
- Modify: `src/main.js`
- Modify: `tests/unit/feedback.test.js`
- Create: `tests/browser/progression.spec.js`

- [ ] **Step 1: Write failing result-priority tests**

Assert feedback order: unavailable, unsafe, syntax, future concept, missing requirement, runtime exception, visible mismatch, hidden mismatch, pass.

- [ ] **Step 2: Write failing public progression test**

Through UI: fail level 1, verify Next/level 2 locked, reveal one hint, fix code, Run, pass without a hidden-progress message, award 10 XP, unlock exactly level 2, and preserve passing code.

In a separate scenario, seed a structurally valid completion prefix through level 5, open level 6, run its reference fixture through the public editor, and assert this order: visible case passes, the UI announces exactly `Example passed. Checking another input...`, hidden validation finishes, and the final pass appears. Inject a stale progress message with another `requestId` and prove it causes no state or UI change.

- [ ] **Step 3: Implement controller**

Wire events, reducer, 400 ms draft saves, hash routing, runtime state, run/stop, reset confirmations, hint reveals, result normalization, completion transition, render, and focus management.

- [ ] **Step 4: Preserve completed status on replay**

Explicitly test editing a passed level, failing it, and retaining completion/XP/unlocks while console shows the new failure.

- [ ] **Step 5: Verify and commit**

```bash
npm run test:unit -- tests/unit/feedback.test.js
npm run test:browser:chromium -- tests/browser/progression.spec.js
git add src/grading/result-normalizer.js src/app/controller.js src/app/bootstrap.js src/main.js tests/unit/feedback.test.js tests/browser/progression.spec.js
git commit -m "feat: connect grading to gated progression"
```

### Task 24: Complete onboarding, rewards, resets, persistence, and project lineage

**Files:**

- Modify: `src/app/controller.js`
- Modify: `src/ui/dialog.js`
- Modify: `src/ui/celebration.js`
- Modify: `src/styles/base.css`
- Modify: `src/styles/motion.css`
- Create: `tests/browser/persistence.spec.js`
- Modify: `tests/browser/progression.spec.js`

- [ ] **Step 1: Write failing onboarding and persistence tests**

Cover first visit, runtime starts only after Start, reload draft/current/hints/attempts/completion/XP/settings, browser Back, and storage-unavailable warning.

- [ ] **Step 2: Write failing settings tests**

Use only the public Settings dialog. Assert exact radio choices `Follow system`, `Full motion`, `Reduced motion`, `Normal`, and `Large (115%)`; there is no Save button. Selecting a value must immediately:

1. dispatch `SETTINGS_CHANGED`;
2. set `data-motion` and `data-font-scale` on `document.documentElement`;
3. persist the validated values in the single app storage record; and
4. remain selected after close and reload.

Assert `Large (115%)` makes ordinary authored UI text 1.15 times its normal computed size while CodeMirror text size is unchanged. Assert invalid stored values repair to `motion: "system"` and `fontScale: "normal"`. Assert `Full motion` can override a reducing OS preference only after that explicit selection, and `Follow system` returns control to the media query.

- [ ] **Step 3: Write failing reset tests**

Cover unmodified draft immediate reset, modified draft confirm/cancel, completed replay reset preserving completion, and full reset clearing only the app key and returning onboarding.

- [ ] **Step 4: Write failing checkpoint/reward tests**

Pass level 5 from valid prior state; verify 30 XP once, badge once, unit recap, Rest/Continue behavior, and no auto-advance.

- [ ] **Step 5: Write failing project lineage tests**

Pass 46, open 47 from snapshot revision 1, edit 47, re-pass 46 to revision 2, verify no overwrite and "Use latest" visible, cancel unchanged, confirm full replacement, corrupt snapshot and reload reconstruction, malformed revision truncation.

- [ ] **Step 6: Implement exact flows**

Keep reducer pure; controller performs storage/dialog/runtime side effects. Storage writes completion and snapshot atomically as one serialized state.

The Settings dialog uses controlled radio inputs backed by reducer state. The controller dispatches `SETTINGS_CHANGED`, renders both root data attributes, and saves immediately after each accepted mutation. Define `--ui-type-scale: 1` by default and `1.15` for `html[data-font-scale="large"]`; apply it to authored UI typography while keeping the CodeMirror font rule independent. Full reset restores both settings defaults in memory and storage.

- [ ] **Step 7: Verify and commit**

```bash
npm run test:browser:chromium -- tests/browser/persistence.spec.js tests/browser/progression.spec.js
git add src/app/controller.js src/ui/dialog.js src/ui/celebration.js src/styles/base.css src/styles/motion.css tests/browser/persistence.spec.js tests/browser/progression.spec.js
git commit -m "feat: preserve progress and project lineage"
```

### Task 25: Finish accessibility, responsive behavior, and motion

**Files:**

- Modify: `src/ui/*.js`
- Modify: `src/editor/*.js`
- Modify: `src/styles/*.css`
- Create: `tests/browser/accessibility.spec.js`
- Create: `tests/browser/responsive.spec.js`

- [ ] **Step 1: Write failing axe checks**

Run on onboarding, normal lesson, failure, success, checkpoint dialog, settings dialog, and mobile map. Fail on serious/critical violations.

- [ ] **Step 2: Write failing keyboard checks**

Cover skip link, map, lesson, editor tab mode, Run shortcut, hint, expected/actual disclosure, reset dialog, Next, mobile map, Escape/focus restoration.

- [ ] **Step 3: Write failing responsive checks**

At 1440x900, 1024x768, 768x1024, 390x844, 360x640, and 200% emulated zoom, assert no page horizontal overflow, required order, 44 px controls, and visible focus.

- [ ] **Step 4: Write failing reduced-motion checks**

System reduce, `Follow system`, and explicit `Reduced motion` remove transform/scroll/confetti animations. `Full motion` may override system only after explicit user selection. Reconfirm that the persisted setting remains effective after reload.

- [ ] **Step 5: Fix semantic/CSS issues**

Meet spec section 11 without color-only states. Keep CodeMirror content DOM accessible and technical output selectable.

- [ ] **Step 6: Verify and commit**

```bash
npm run test:browser:chromium -- tests/browser/accessibility.spec.js tests/browser/responsive.spec.js
git add src/ui src/editor src/styles tests/browser/accessibility.spec.js tests/browser/responsive.spec.js
git commit -m "feat: complete accessible responsive experience"
```

### Task 26: Prove all curriculum code in real Pyodide

**Files:**

- Create: `tests/browser/curriculum-reference.spec.js`
- Create: `tests/browser/curriculum-near-miss.spec.js`
- Create: `tests/browser/curriculum-content.spec.js`
- Modify: `tests/browser/helpers/app-driver.js`
- Modify: curriculum/fixture files only when a real defect is found

- [ ] **Step 1: Implement public-UI test driver**

The driver seeds structurally valid prior completion records through `localStorage`, reloads, navigates with public hash/UI, replaces CodeMirror text via keyboard/contenteditable interaction, runs, and reads public feedback. It does not call private production functions.

- [ ] **Step 2: Run reference solutions and observe failures**

```bash
npm run test:curriculum
```

Expected first run: FAIL until every content/validator/harness mismatch is corrected.

- [ ] **Step 3: Make all 50 references pass**

For each level assert source, visible, hidden, and final pass; assert expected first-completion reward. Do not weaken tests to accommodate a wrong fixture. Resolve against the authoritative spec.

- [ ] **Step 4: Execute every example and resolved starter**

In `curriculum-content.spec.js`, iterate all 50 normalized records through the real Worker/Pyodide path:

- execute every `lesson.example.code` under that level's concept policy and assert its declared stdout exactly;
- resolve every inline and carry-forward starter using a valid prior project snapshot where required;
- run each starter against its own validation and assert it fails without unlocking;
- require an authored challenge failure code; explicitly reject syntax, concept-policy, runtime, timeout, stopped, unavailable, and harness/setup failures.

Failure output must include level ID, slug, code kind (`example` or `starter`), case ID, status, and failure code.

- [ ] **Step 5: Make all near misses fail for intended codes**

At least one per regular/project level and three per checkpoint/final. Assert stable failure code and no unlock.

- [ ] **Step 6: Add curriculum regression summary**

Test output must identify level ID/slug/case on failure so Spark can fix one content record without debugging the full suite.

- [ ] **Step 7: Verify and commit**

```bash
npm run test:curriculum
git add tests/browser/curriculum-reference.spec.js tests/browser/curriculum-near-miss.spec.js tests/browser/curriculum-content.spec.js tests/browser/helpers/app-driver.js src/curriculum tests/fixtures
git commit -m "test: verify all fifty Python missions"
```

### Task 27: Verify recovery, offline assets, performance budgets, and browsers

**Files:**

- Create: `scripts/check-build-budgets.mjs`
- Modify: `tests/browser/runtime.spec.js`
- Create: `tests/browser/degraded-runtime.spec.js`
- Create: `tests/browser/performance.spec.js`
- Modify: `playwright.config.js`
- Modify: `vite.config.js`
- Modify: runtime/UI code only for observed defects

- [ ] **Step 1: Test Stop and infinite-loop recovery**

Run the exact level-11-valid infinite fixture. Test SAB soft signal when isolated, forced no-SAB fallback, hard termination, exact restarting copy, disabled Run during reload, and a normal pass after recovery.

- [ ] **Step 2: Test quotas and crashes**

Exercise source, stdout, stderr, input, file bytes/count, case count, startup deadline, fatal Worker error, and stale result after restart.

- [ ] **Step 3: Test degraded runtime**

Abort `pyodide.asm.wasm`; verify lesson/editor/drafts/hints/settings remain, Run disabled, Retry shown, diagnostic available, and work survives reload/retry.

- [ ] **Step 4: Test offline/same-origin behavior**

Run:

```bash
npm run test:offline
```

This command must set `PYQUEST_SERVER=preview`; `playwright.config.js` must then launch `npm run build && npm run preview`, never the Vite development server. In the tagged `offline preview` test, block every non-loopback request, complete onboarding, wait for real Pyodide readiness, run a passing level, and assert every observed request uses the preview origin at `127.0.0.1`.

- [ ] **Step 5: Enforce build and runtime performance budgets**

Set `build.manifest: true` in Vite. Implement `scripts/check-build-budgets.mjs` to fail unless a production manifest exists, recursively count each unique JavaScript entry/import chunk once, exclude only chunks explicitly named for Pyodide and CodeMirror/Lezer/style-mod, sum gzip bytes for the remaining app shell, and enforce `<= 220 KiB`. Sum unique emitted CSS assets uncompressed and enforce `<= 80 KiB`. Print every counted/excluded file and subtotal so a failure is diagnosable.

In `performance.spec.js`, on desktop Chromium:

- fail on uncaught `pageerror` or unexpected console error during the happy path;
- install a `PerformanceObserver` before app bootstrap and fail if an authored main-thread long task exceeds 100 ms after shell readiness;
- measure three fresh cold runtime initializations and five warm regular-level attempts;
- attach raw samples and medians to the Playwright report;
- print comparisons with the 5-second and 500 ms targets without failing those hardware-sensitive targets.

Configure non-desktop-Chromium projects to ignore only `performance.spec.js`; desktop Chromium remains mandatory. Run:

```bash
npm run build
npm run check:budgets
npm run test:browser:chromium -- tests/browser/performance.spec.js
```

- [ ] **Step 6: Run browser matrix**

```bash
npm run build
npm run test:browser
```

Expected: Chromium, Firefox, WebKit, mobile Chromium, and mobile WebKit projects pass. If a mobile runtime is genuinely unsupported by the current engine, preserve readable/editable degraded mode and document the exact tested limitation; do not claim a pass.

- [ ] **Step 7: Commit**

```bash
git add scripts/check-build-budgets.mjs tests/browser/runtime.spec.js tests/browser/degraded-runtime.spec.js tests/browser/performance.spec.js playwright.config.js vite.config.js src
git commit -m "test: verify runtime recovery and compatibility"
```

### Task 28: Document operation and run final acceptance

**Files:**

- Modify: `README.md`
- Modify: `.gitignore`
- Modify: no application file unless verification exposes a defect

- [ ] **Step 1: Write README**

Include:

```text
What Python Quest is
Node 22.22.2+ prerequisite
npm ci
npm run dev
http://127.0.0.1:4173
npm run build
npm run preview
internet is not required after install/build
file:// is unsupported
progress storage key and reset behavior
local learner-only execution threat model
verification commands
browser targets
```

- [ ] **Step 2: Run formatting**

```bash
npm run format
```

Expected: deterministic formatting only; review generated changes before committing.

- [ ] **Step 3: Run the complete automated gate**

```bash
npm ci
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

Expected: every command exits 0; no unexpected skipped browser/curriculum test; only the plan's explicit project filters are allowed; no whitespace errors.

- [ ] **Step 4: Run exact structural audit**

Confirm test output states:

```text
50 levels
10 checkpoints at exact multiples of 5
720 total XP
10 badges
50 reference solutions passed
50 examples produced their declared stdout
50 resolved starters failed for authored challenge reasons
all required near misses failed
zero serious/critical axe violations
zero external runtime requests in offline preview
app shell <= 220 KiB gzip
emitted CSS <= 80 KiB uncompressed
```

- [ ] **Step 5: Perform manual acceptance**

Use current Chrome, Firefox, Safari, iOS Safari, and Android Chromium where available. Complete the manual checks in spec sections 14.4 and 16. Record browser versions and any residual limitation in the implementation completion report.

- [ ] **Step 6: Commit documentation**

```bash
git add README.md .gitignore
git commit -m "docs: explain local Python Quest operation"
```

- [ ] **Step 7: Invoke completion workflows**

Use `superpowers:verification-before-completion` with fresh full outputs. Confirm `git status --short` is empty after the final implementation commit. Then use `superpowers:requesting-code-review`. Address material findings through `superpowers:receiving-code-review`, rerun the full gate, and finish with `superpowers:finishing-a-development-branch`.

## 8. Acceptance traceability

| Requirement | Primary implementation tasks | Proof |
|---|---|---|
| 50 exact sequential levels | 3-13 | Static audit plus all reference suites |
| Checkpoint every fifth level | 3-13 | Exact ID/kind assertion |
| Focused lessons/examples/challenges | 3-12, 17 | Content schema and rendering tests |
| Hidden multi-case validation | 3-13, 22, 26 | Real Pyodide reference/near-miss suites |
| Gated progression | 14, 23 | Reducer and public E2E |
| Honest hints | 3-12, 18, 24 | Schema, persistence, no XP penalty |
| Saved local progress | 14-15, 24 | Corruption/reload/project tests |
| Safe local execution | 19-22, 27 | Policy, Worker, quota, recovery tests |
| Files/modules/classes/final project | 9-12, 22, 26 | Unit-specific hidden behavior |
| Playful simple visual design | 16-18, 25 | Responsive visual/interaction acceptance |
| Accessibility | 16-18, 25 | axe, keyboard, zoom, manual VoiceOver |
| Offline/degraded behavior | 1, 20, 27 | Same-origin request and aborted-runtime tests |
| Browser compatibility | 25, 27-28 | Playwright matrix and manual device pass |

## 9. Known risks and implementation fallbacks

| Risk | Mandatory response |
|---|---|
| Pyodide package layout differs from copy assumptions | Stop Task 1, inspect installed `pyodide@314.0.3`, update only the copy path while preserving the exact five output assets |
| Vite dev CSP blocks Wasm | Diagnose header/token behavior; do not remove CSP wholesale. Preserve same-origin and add the narrow browser-compatible Wasm directive only |
| Soft interrupts vary by browser | Preserve hard Worker termination as the correctness boundary |
| Restricted builtins break valid class code | Add only the minimal runtime builtin required by the pinned Python semantics; add a source-policy regression test before broadening |
| A reference solution fails | Compare data, matcher, harness, and fixture to the spec; never make checks output-only to force green |
| Browser test runtime is long | Shard by unit or Playwright project; do not sample fewer than all 50 reference solutions |
| localStorage approaches quota | Enforce 20 KiB bounds and report storage failure; do not silently drop passing/project code |
| Mobile Pyodide memory failure | Keep the complete read/edit/degraded experience and report exact device limitation; desktop remains required for execution acceptance |

## 10. Mechanical Spark handoff

GPT-5.3 Codex Spark should:

1. Open `/Users/tnt/teaching-myself`.
2. Read the authoritative spec and this plan completely.
3. Invoke `superpowers:subagent-driven-development` if subagents are available; otherwise invoke `superpowers:executing-plans`.
4. Execute Task 0 before creating any application file.
5. Follow tasks in order and do not reuse the superseded external prototype.
6. Treat all learner-facing content, hidden cases, rewards, policies, schemas, visual tokens, and state behavior as locked.
7. Stop only for a genuine contradiction or an environmental blocker; do not ask for product choices already resolved by the spec.
8. Report completion only after Task 28's fresh verification and review workflows pass.
