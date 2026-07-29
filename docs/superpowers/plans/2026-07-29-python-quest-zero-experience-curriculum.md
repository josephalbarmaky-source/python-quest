# Python Quest Zero-Experience Curriculum Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> superpowers:subagent-driven-development to implement this plan task-by-task.
> Every production change follows superpowers:test-driven-development. Steps use
> checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the compressed 50-level Python Quest with the independently
approved 15-unit, 89-level zero-experience curriculum while preserving Python
safety, grading rigor, project lineage, accessibility, responsive behavior, and
existing version-1 progress.

**Architecture:** A new curriculum structure module owns all unit/level/reward
metadata. The level schema explicitly separates learner-facing symbol
explanations and success criteria from hidden developer constraints. Atomic
concept/feature policy gates align safety permissions with actual first use.
Fifteen authored unit and validation pairs feed the existing declarative
Pyodide grader. Progress schema version 2 conservatively credits legacy
completion without inventing checkpoint rewards and directly remaps cumulative
project stages.

**Tech Stack:** Vite 8, vanilla JavaScript, Vitest/jsdom, Playwright, Pyodide
314.0.3, localStorage schema migration, ESLint, Prettier.

**Design:** `docs/superpowers/specs/2026-07-29-python-quest-zero-experience-curriculum-design.md`

**Required baseline:** `3cc45f5ad82108ecef0d4cfca02f01affec9001d`

**Do not:** merge, push, deploy, publish, change desktop scroll state/layout,
change console-reset state, weaken the source policy, or expose validation
internals.

---

## File map

### Shared curriculum/runtime

- Create `src/curriculum/structure.js`: canonical 15 units, 89 levels,
  checkpoint IDs, kinds, rewards, badges, and lookup helpers.
- Create `src/curriculum/learner-language.js`: learner-field traversal,
  forbidden-jargon patterns, and first-use token declarations.
- Modify `src/curriculum/schema.js`: `lesson.symbols`,
  `challenge.allowedTools`, `challenge.successCriteria`, migration-safe dynamic
  totals, and checkpoint rules.
- Modify `src/curriculum/concepts.js`: atomic concept rows and feature
  permissions at the exact design levels.
- Modify `src/runtime/harness.py.js`: feature distinctions that cannot be
  represented by a coarse AST allowlist.
- Modify `src/curriculum/index.js`: fifteen units/validation sets and dynamic
  ID bounds.

### Authored curriculum

- Replace `src/curriculum/units/` with 15 final unit modules.
- Replace `src/curriculum/validations/` with 15 matching validation modules.
- Replace `tests/fixtures/reference-solutions/` with 89 authored `.py` files.
- Replace `tests/fixtures/near-misses/` with 15 unit fixture modules.

### UI and app integration

- Modify `src/ui/lesson-view.js`: symbol definition list, allowed tools,
  learner checklist, no internal constraints.
- Modify `src/ui/trail-map.js`: dynamic unit metadata.
- Modify `src/ui/console-view.js`: friendly visible Python failure copy with
  error type/traceback inside collapsed technical details; no label/reset
  changes.
- Modify `src/app/controller.js`: dynamic totals/unit titles and revised
  onboarding copy only.
- Modify `src/app/routing.js`, `src/grading/result-normalizer.js`,
  `src/state/reducer.js`, `src/state/selectors.js`: shared dynamic bounds.
- Modify `src/ui/celebration.js`: dynamic unit/badge completion wording if
  tests require it.

### Persistence

- Modify `src/persistence/defaults.js`: schema version 2 and shared total.
- Modify `src/persistence/migrations.js`: deterministic v1→v2 semantic credit,
  collision provenance, old reward preservation, and project ID remap.
- Modify `src/persistence/progress-store.js`: migration-credit repair/replay,
  89-level bounds, project lineage, reward/badge recomputation.

### Tests/tooling/docs

- Create `tests/unit/curriculum-structure.test.js`.
- Create `tests/unit/learner-language.test.js`.
- Create `tests/unit/legacy-progress-migration.test.js`.
- Rewrite data-bound portions of `tests/unit/curriculum-schema.test.js`,
  `tests/unit/concept-policy.test.js`, `tests/unit/tooling.test.js`,
  `tests/unit/progress-store.test.js`, `tests/unit/reducer.test.js`,
  `tests/unit/routing.test.js`, and `tests/unit/feedback.test.js`.
- Modify curriculum browser specs and helpers to derive counts/fixtures from
  shared metadata.
- Add focused beginner/checklist/migration coverage to
  `tests/browser/progression.spec.js`, `tests/browser/persistence.spec.js`,
  `tests/browser/accessibility.spec.js`, and
  `tests/browser/responsive.spec.js`.
- Modify `package.json` or Vite/Vitest config so `npm test` does not collect
  Playwright specs.
- Update `README.md` after behavior is verified.

## Task 1: Canonical structure metadata

**Files:**

- Create: `src/curriculum/structure.js`
- Create: `tests/unit/curriculum-structure.test.js`

- [ ] **Step 1: Write the failing exact-structure tests**

  Assert:

  - 15 deeply frozen unit records;
  - exact unit IDs/titles/slugs/ranges/checkpoints/badges from design §9.1;
  - `TOTAL_LEVELS === 89`, `TOTAL_UNITS === 15`;
  - exact checkpoint IDs `[6,12,18,24,30,36,42,48,54,61,67,72,78,84,89]`;
  - levels 85-88 are `project`, 89 is `final`, other unit endings are
    `checkpoint`, all remaining levels are `lesson`;
  - reward rules and fresh total `1210`.

- [ ] **Step 2: Run the focused test and verify RED**

  Run: `npm run test:unit -- tests/unit/curriculum-structure.test.js`

  Expected: FAIL because `src/curriculum/structure.js` does not exist.

- [ ] **Step 3: Implement the minimal structure module**

  Export `UNITS`, `TOTAL_UNITS`, `TOTAL_LEVELS`, `CHECKPOINT_LEVEL_IDS`,
  `getUnit`, `unitForLevel`, `kindForLevel`, `rewardForLevel`,
  `isCheckpointLevel`, and `isProjectLevel`.

- [ ] **Step 4: Run focused tests and verify GREEN**

  Run: `npm run test:unit -- tests/unit/curriculum-structure.test.js`

  Expected: all structure tests pass.

- [ ] **Step 5: Commit**

  ```bash
  git add src/curriculum/structure.js tests/unit/curriculum-structure.test.js
  git commit -m "feat: define expanded Python Quest structure"
  ```

## Task 2: Learner/internal schema and rendering boundary

**Files:**

- Modify: `src/curriculum/schema.js`
- Modify: `src/ui/lesson-view.js`
- Create: `src/curriculum/learner-language.js`
- Create: `tests/unit/learner-language.test.js`
- Modify: `tests/unit/curriculum-schema.test.js`
- Modify: `tests/unit/tooling.test.js`

- [ ] **Step 1: Write failing schema tests**

  Add fixtures proving:

  - `lesson.symbols` is an ordered 1-8 element array of exact
    `{code, meaning}` records for lessons and may be empty only for
    checkpoints/projects;
  - `challenge.successCriteria` is a nonempty plain string array;
  - `challenge.allowedTools` is required and nonempty for checkpoints/final;
  - hidden `challenge.constraints` remains required;
  - unknown keys, empty meanings, developer jargon in learner fields, and
    missing checklist fields fail.

- [ ] **Step 2: Write failing renderer tests**

  Assert the heading order from design §4.3, a semantic `<dl>` for code pieces,
  “Tools you can use” on checkpoints, and “What your code needs to do”.
  Assert `challenge.constraints` text and the heading `Constraints` are absent.

- [ ] **Step 3: Run the focused tests and verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js tests/unit/tooling.test.js tests/unit/learner-language.test.js`

  Expected: FAIL for missing fields/collector and old Constraints rendering.

- [ ] **Step 4: Implement learner-field normalization and traversal**

  Keep validation records unchanged. Add strict schema helpers and a
  learner-text collector covering objective, lesson prose/symbol meanings,
  example explanations, brief, allowed tools, checklist, starter comments,
  hints, feedback, and success copy.

- [ ] **Step 5: Implement the lesson renderer**

  Render only learner-facing fields. Use text nodes, headings, lists, and a
  definition list. Do not add style/layout changes.

- [ ] **Step 6: Run focused tests and verify GREEN**

  Run the command from Step 3.

- [ ] **Step 7: Commit**

  ```bash
  git add src/curriculum/schema.js src/curriculum/learner-language.js src/ui/lesson-view.js tests/unit/curriculum-schema.test.js tests/unit/learner-language.test.js tests/unit/tooling.test.js
  git commit -m "feat: separate learner checklists from grading constraints"
  ```

## Task 3: Atomic concept and feature policy

**Files:**

- Modify: `src/curriculum/concepts.js`
- Modify: `src/runtime/harness.py.js`
- Modify: `tests/unit/concept-policy.test.js`
- Modify: `tests/browser/runtime.spec.js`

- [ ] **Step 1: Write failing atomic unlock tests**

  Encode the exact design §5.1 map. Test split permissions for arithmetic,
  comparisons, `elif`, tuple unpack versus tuple literal, file open/write/read/
  iteration, import forms/alias, random seed/randint, class definition/
  construction, constructor/attribute/method/state, and removed `pass`.

- [ ] **Step 2: Add failing real-runtime feature-policy cases**

  Through the browser source-check helper, prove each future sibling feature
  fails at the preceding level and passes at its own level. Include `elif`,
  tuple literal at L35 versus L37, `.write` at L55 versus L56, `randint` at L65
  versus L66, class call at L73 versus L74, and instance method at L78 versus
  L79.

- [ ] **Step 3: Run and verify RED**

  Run:
  `npm run test:unit -- tests/unit/concept-policy.test.js && npm run test:browser:chromium -- tests/browser/runtime.spec.js -g "atomic concept policy"`

  Expected: unit failures for old unlock rows and browser failures where coarse
  policy permits a future sibling.

- [ ] **Step 4: Implement atomic profiles and feature flags**

  Preserve the global deny list and call/import/file restrictions. Add only the
  minimum source feature descriptors required for same-node distinctions.

- [ ] **Step 5: Run and verify GREEN**

  Run the commands from Step 3.

- [ ] **Step 6: Commit**

  ```bash
  git add src/curriculum/concepts.js src/runtime/harness.py.js tests/unit/concept-policy.test.js tests/browser/runtime.spec.js
  git commit -m "feat: gate Python concepts at exact first use"
  ```

## Task 4: Author Units 1-4 and their grading contracts

**Files:**

- Modify/Create: `src/curriculum/units/unit-01-first-commands.js`
- Modify/Create: `src/curriculum/units/unit-02-names-and-messages.js`
- Modify/Create: `src/curriculum/units/unit-03-decisions.js`
- Modify/Create: `src/curriculum/units/unit-04-repetition.js`
- Modify/Create: matching `src/curriculum/validations/unit-01.js` through
  `unit-04.js`
- Create/Modify: reference solutions `level-01.py` through `level-24.py`
- Modify: near-miss fixtures `unit-01.js` through `unit-04.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Write failing contract assertions for levels 1-24**

  Assert exact IDs, slugs, titles, kinds, concepts, symbol explanations,
  before/after f-string example at L9, plain criteria, checkpoint tools, rewards,
  starters, three hints, feedback maps, and design checkpoint cases.

- [ ] **Step 2: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Units 1-4 zero-experience contracts"`

  Expected: FAIL because the new records/files do not exist.

- [ ] **Step 3: Author levels 1-12**

  Explain `print`, parentheses, quotes, comments, line order, integers,
  operators, variables, `=`, reassignment, `f`, quotes, braces, substitutions,
  and `input()` before use. Avoid comment starters before L2.

- [ ] **Step 4: Author levels 13-24**

  Explain conversion, equality/order comparisons, booleans, branch punctuation/
  indentation, augmented assignment, while, for/in/range, shaped ranges, and
  accumulator placement.

- [ ] **Step 5: Author validations, references, and near misses**

  Preserve/generalize current hidden cases. Implement checkpoint cases exactly
  from design §6.1. Minimum near misses: one per lesson, three per checkpoint.

- [ ] **Step 6: Run focused schema tests and verify GREEN**

  Run the Step 2 command.

- [ ] **Step 7: Commit**

  ```bash
  git add src/curriculum/units src/curriculum/validations/unit-0{1,2,3,4}.js tests/fixtures/reference-solutions tests/fixtures/near-misses/unit-0{1,2,3,4}.js tests/unit/curriculum-schema.test.js
  git commit -m "feat: rebuild beginner output decisions and loops"
  ```

## Task 5: Author Units 5-9 and their grading contracts

**Files:**

- Create/Modify: unit modules for Lists, Dictionaries, Collection Shapes,
  Functions, Errors and Safe Values
- Modify/Create: validation modules `unit-05.js` through `unit-09.js`
- Create/Modify: reference solutions `level-25.py` through `level-54.py`
- Modify: near-miss fixtures `unit-05.js` through `unit-09.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Write failing contract assertions for levels 25-54**

  Assert exact sequence, atomic first uses, all learner fields, checkpoint tools,
  and the L54 `safe_average` contract including both targeted error types.

- [ ] **Step 2: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Units 5-9 progressive contracts"`

- [ ] **Step 3: Author Lists and Dictionaries**

  Separate list literal/length and dictionary literal/lookup/update/key
  iteration/pair iteration. Explain every bracket, brace, colon, comma, dot, and
  method term at first use.

- [ ] **Step 4: Author Collection Shapes and Functions**

  Keep tuple unpack distinct from tuple literal. Define set, membership,
  parameter, argument, return, and default in ordinary language. Remove all
  `pass` scaffolds and use valid placeholder statements.

- [ ] **Step 5: Author Errors and Safe Values**

  L49 repairs a misspelled name after reading friendly error guidance. L50/L51
  target exact errors. L52/L53 provide converter/guard practice. L54 integrates
  both `ValueError` and `ZeroDivisionError`.

- [ ] **Step 6: Author validations/references/near misses**

  Add dynamic hidden cases and direct-call/class/file setup only where already
  supported. Do not expose setup/assertion terms in curriculum prose.

- [ ] **Step 7: Run focused tests and verify GREEN**

  Run the Step 2 command.

- [ ] **Step 8: Commit**

  ```bash
  git add src/curriculum/units src/curriculum/validations tests/fixtures/reference-solutions tests/fixtures/near-misses tests/unit/curriculum-schema.test.js
  git commit -m "feat: deepen collections functions and safe values"
  ```

## Task 6: Author Units 10-14 and their grading contracts

**Files:**

- Create/Modify: unit modules for Text Files, Math and Random Tools, Selective
  Imports, Classes and Objects, Methods and State
- Create/Modify: validation modules `unit-10.js` through `unit-14.js`
- Create/Modify: reference solutions `level-55.py` through `level-84.py`
- Create/Modify: near-miss fixtures `unit-10.js` through `unit-14.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Write failing contract assertions for levels 55-84**

  Assert the six file lessons, split module/random/import forms, split class/
  construction/constructor/attribute/method/state lessons, exact symbol entries,
  and checkpoints L61/L67/L72/L78/L84.

- [ ] **Step 2: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Units 10-14 progressive contracts"`

- [ ] **Step 3: Author Text Files**

  Keep `with open(...) as ...:` as one safe header at L55, with each token
  separately explained. Withhold `.write` until L56, `\n` until L57, read until
  L58, iteration until L59, and strip until L60.

- [ ] **Step 4: Author both module units**

  Teach `import` before module calls, seed before random integer generation,
  selective import before alias, and composition after each individual tool.

- [ ] **Step 5: Author both object units**

  Split class definition, construction, constructor/self, attribute storage,
  attribute reading, methods, method data, method return, mutation, and
  independent instances. Do not use `pass`.

- [ ] **Step 6: Author validations/references/near misses**

  Add direct-call, file, import, call-order, class-scenario, identity, and
  non-mutation coverage. Implement design §6.1 checkpoint cases exactly.

- [ ] **Step 7: Run focused tests and verify GREEN**

  Run the Step 2 command.

- [ ] **Step 8: Commit**

  ```bash
  git add src/curriculum/units src/curriculum/validations tests/fixtures/reference-solutions tests/fixtures/near-misses tests/unit/curriculum-schema.test.js
  git commit -m "feat: teach files modules and objects step by step"
  ```

## Task 7: Preserve the cumulative final project at levels 85-89

**Files:**

- Create/Modify: `src/curriculum/units/unit-15-final-expedition.js`
- Create/Modify: `src/curriculum/validations/unit-15.js`
- Create/Modify: `tests/fixtures/reference-solutions/level-85.py` through
  `level-89.py`
- Create/Modify: `tests/fixtures/near-misses/unit-15.js`
- Modify: `tests/unit/curriculum-schema.test.js`

- [ ] **Step 1: Write failing final-project contract tests**

  Assert four carry-forward stages, exact from-level lineage 85→86→87→88→89,
  no new concepts, developer constraints hidden, plain tools/checklists, and
  exact final cases/call order.

- [ ] **Step 2: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js -t "Unit 15 cumulative project"`

- [ ] **Step 3: Author the four stages and final**

  Preserve baseline helper names and cumulative source compatibility. Improve
  every learner-facing field. Keep stage starters failing but syntactically
  valid.

- [ ] **Step 4: Author validators/references/near misses**

  Preserve parser/model/loader/reporter/final safety, identity, file,
  non-mutation, and call-order assertions.

- [ ] **Step 5: Run focused tests and verify GREEN**

  Run the Step 2 command.

- [ ] **Step 6: Commit**

  ```bash
  git add src/curriculum/units/unit-15-final-expedition.js src/curriculum/validations/unit-15.js tests/fixtures/reference-solutions/level-{85,86,87,88,89}.py tests/fixtures/near-misses/unit-15.js tests/unit/curriculum-schema.test.js
  git commit -m "feat: preserve the expanded cumulative final project"
  ```

## Task 8: Switch the live curriculum to 15 units and dynamic totals

**Files:**

- Modify: `src/curriculum/index.js`
- Modify: `src/persistence/defaults.js`
- Modify: `src/app/routing.js`
- Modify: `src/grading/result-normalizer.js`
- Modify: `src/state/reducer.js`
- Modify: `src/state/selectors.js`
- Modify: `src/ui/trail-map.js`
- Modify: `src/app/controller.js`
- Modify: `src/ui/celebration.js`
- Modify: unit tests for routing/reducer/tooling/feedback

- [ ] **Step 1: Write failing integration tests**

  Assert 89 live levels/validations, dynamic bounds, exact 15-unit map, 89-level
  progress, L89 terminal behavior, 15 badges, and onboarding copy without
  “Fifty”.

- [ ] **Step 2: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/curriculum-schema.test.js tests/unit/routing.test.js tests/unit/reducer.test.js tests/unit/tooling.test.js tests/unit/feedback.test.js`

- [ ] **Step 3: Switch imports and replace behavioral hard-codes**

  Import structure metadata everywhere. Remove or archive unused old unit files
  only after the new index validates. Do not edit styles/layout state.

- [ ] **Step 4: Run focused tests and verify GREEN**

  Run the Step 2 command.

- [ ] **Step 5: Search for stale behavioral hard-codes**

  Run:
  `rg -n "\\b50\\b|\\b10\\b|Fifty|fifty" src tests README.md package.json`

  Classify each result; update only course total/unit assumptions, not CSS,
  durations, values, fixtures, or mathematical examples.

- [ ] **Step 6: Commit**

  ```bash
  git add src tests/unit
  git commit -m "feat: activate the 89-level curriculum"
  ```

## Task 9: Version-1 progress migration and project lineage

**Files:**

- Modify: `src/persistence/defaults.js`
- Modify: `src/persistence/migrations.js`
- Modify: `src/persistence/progress-store.js`
- Modify: `src/state/reducer.js`
- Create: `tests/unit/legacy-progress-migration.test.js`
- Modify: `tests/unit/progress-store.test.js`
- Modify: `tests/unit/reducer.test.js`

- [ ] **Step 1: Write failing endpoint migration tests**

  Cover old prefixes 0, 1, 2, 3, 4, 5, 6, 9, 10, 24, 25, 33, 34, 35, 39,
  40, 41-45, 46-50, and corrupted/noncontiguous data. Assert design §10.2
  endpoints and no checkpoint crossing before covered evidence.

- [ ] **Step 2: Write failing provenance/reward tests**

  Assert `migrationCredit`, deterministic `sourceLevelId`/collision lists, old
  XP contributed exactly once, old badge mapping, 0 reward for synthetic credit,
  replay upgrade/one-time reward, and idempotent v2 repair.

- [ ] **Step 3: Write failing project lineage tests**

  Assert exact 46→85 through 50→89 remap for passing code, revisions,
  snapshots, carry-forward bases, compatible drafts, current level, attempts,
  hints, and custom filenames.

- [ ] **Step 4: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/legacy-progress-migration.test.js tests/unit/progress-store.test.js tests/unit/reducer.test.js`

- [ ] **Step 5: Implement schema v2 migration**

  Keep the storage key. Validate before mutation. Use explicit mapping tables
  from the spec, not arithmetic inference. Preserve settings. Drop unsafe/
  oversized code and invalid lineage.

- [ ] **Step 6: Implement migration-credit replay**

  A verified replay replaces credit metadata, awards the current reward/badge
  once, and keeps progression deterministic.

- [ ] **Step 7: Run focused tests and verify GREEN**

  Run the Step 4 command.

- [ ] **Step 8: Commit**

  ```bash
  git add src/persistence src/state/reducer.js tests/unit/legacy-progress-migration.test.js tests/unit/progress-store.test.js tests/unit/reducer.test.js
  git commit -m "feat: migrate legacy progress to the expanded course"
  ```

## Task 10: Automated learner-language and first-use audits

**Files:**

- Modify: `src/curriculum/learner-language.js`
- Modify: `tests/unit/learner-language.test.js`
- Modify: `tests/unit/curriculum-schema.test.js`
- Modify: `src/grading/feedback.js`
- Modify: `src/ui/console-view.js`
- Modify: `tests/unit/feedback.test.js`
- Modify: `tests/unit/tooling.test.js`

- [ ] **Step 1: Write failing full-course jargon tests**

  Traverse all 89 learner records and rendered global copy. Forbid design §7
  terms. Include starter comments, feedback keys/messages, generic feedback,
  onboarding, celebrations, dialogs, and console progress/failure copy.

- [ ] **Step 2: Write failing symbol first-use tests**

  Tokenize examples/starters/appends/narrative code spans. Assert every tracked
  symbol/feature appears at or after its exact concept level and its
  `lesson.symbols` explanation is present at first use.

- [ ] **Step 3: Write failing f-string regression**

  Assert L9 explains `f`, both quotes, `{`, `}`, and the variable name; includes
  the before/after example and result; and its checklist names all four parts in
  plain language.

- [ ] **Step 4: Verify RED**

  Run:
  `npm run test:unit -- tests/unit/learner-language.test.js tests/unit/curriculum-schema.test.js tests/unit/feedback.test.js tests/unit/tooling.test.js`

- [ ] **Step 5: Remediate every reported learner string**

  Never weaken the forbidden list to accommodate current copy. Reword the
  learner field or move legitimate developer detail to hidden constraints.

- [ ] **Step 6: Collapse technical Python error details**

  Preserve approved console labels. Show plain visible failure copy; keep Python
  error type/message/traceback under “Technical details”. Do not alter reset or
  console state behavior.

- [ ] **Step 7: Run focused tests and verify GREEN**

  Run the Step 4 command.

- [ ] **Step 8: Commit**

  ```bash
  git add src/curriculum src/grading/feedback.js src/ui/console-view.js tests/unit
  git commit -m "test: enforce beginner language and first-use order"
  ```

## Task 11: Real-Pyodide fixtures and curriculum browser audit

**Files:**

- Modify: `tests/browser/helpers/curriculum-test-utils.js`
- Modify: `tests/browser/curriculum-reference.spec.js`
- Modify: `tests/browser/curriculum-content.spec.js`
- Modify: `tests/browser/curriculum-near-miss.spec.js`
- Modify: `tests/browser/runtime.spec.js`
- Modify: all reference/near-miss fixtures as failures reveal

- [ ] **Step 1: Write failing dynamic fixture discovery tests**

  Derive 89 IDs and 15 unit fixture modules from structure metadata. Assert no
  missing/extra reference file, unique near-miss case IDs, ≥1 near miss per
  ordinary/project level, and ≥3 per checkpoint/final.

- [ ] **Step 2: Verify RED**

  Run: `npm run test:curriculum`

  Expected: FAIL on stale 50-level fixture loading/counts or incomplete authored
  cases.

- [ ] **Step 3: Update helpers/specs without weakening assertions**

  Keep real Pyodide, exact example result, starter failure/non-unlock, reference
  completion persistence, near-miss intended failure, and final XP checks.

- [ ] **Step 4: Run all 89 examples in real Pyodide**

  Run:
  `npx playwright test tests/browser/curriculum-content.spec.js --project=chromium -g "examples"`

  Fix content/policy errors; do not relax expected outputs.

- [ ] **Step 5: Run all 89 starters**

  Run:
  `npx playwright test tests/browser/curriculum-content.spec.js --project=chromium -g "starters"`

- [ ] **Step 6: Run all references**

  Run:
  `npx playwright test tests/browser/curriculum-reference.spec.js --project=chromium`

- [ ] **Step 7: Run all near misses**

  Run:
  `npx playwright test tests/browser/curriculum-near-miss.spec.js --project=chromium`

- [ ] **Step 8: Run complete curriculum suite**

  Run: `npm run test:curriculum`

  Expected: all curriculum browser tests pass.

- [ ] **Step 9: Commit**

  ```bash
  git add tests/browser tests/fixtures src/curriculum src/runtime
  git commit -m "test: verify all 89 missions in real Pyodide"
  ```

## Task 12: Beginner UI, persistence, accessibility, and responsive browser tests

**Files:**

- Modify: `tests/browser/progression.spec.js`
- Modify: `tests/browser/persistence.spec.js`
- Modify: `tests/browser/accessibility.spec.js`
- Modify: `tests/browser/responsive.spec.js`
- Modify: `tests/browser/helpers/app-driver.js`
- Production files only as focused failures require

- [ ] **Step 1: Add failing beginner lesson/checklist browser test**

  On L1/L9/L55, assert symbol explanations, worked result, learner checklist,
  progressive hints, no Constraints heading, and no internal jargon.

- [ ] **Step 2: Add failing 15-unit/89-level progression test**

  Assert trail count, checkpoint badge cadence, L89 terminal state, progress
  percentage, and deterministic Next/Previous behavior.

- [ ] **Step 3: Add failing v1 browser migration test**

  Seed representative raw v1 state, reload, assert semantic current level,
  credits/rewards, project draft lineage, settings, and stable second reload.

- [ ] **Step 4: Add failing accessibility/responsive checks**

  Run axe on beginner lesson/checkpoint, symbol definition list, unit selector,
  mobile map, zoom, and error disclosure. Assert no horizontal overflow at
  defined viewports. Do not modify desktop scroll-state behavior.

- [ ] **Step 5: Run focused tests and verify RED**

  Run:
  `npx playwright test tests/browser/progression.spec.js tests/browser/persistence.spec.js tests/browser/accessibility.spec.js tests/browser/responsive.spec.js --project=chromium -g "beginner curriculum|expanded curriculum|version 1 curriculum migration"`

- [ ] **Step 6: Implement only focused integration fixes**

  Keep approved labels and hint control. Avoid styles unless an accessibility or
  overflow assertion proves a required change.

- [ ] **Step 7: Run focused tests and verify GREEN**

  Run the Step 5 command.

- [ ] **Step 8: Commit**

  ```bash
  git add src tests/browser
  git commit -m "test: cover expanded beginner experience in browser"
  ```

## Task 13: Tooling, documentation, and complete verification

**Files:**

- Modify: `package.json` and/or `vite.config.js`
- Modify: `tests/unit/tooling.test.js`
- Modify: `README.md`

- [ ] **Step 1: Write a failing tooling test for Vitest scope**

  Assert the default unit command cannot collect `tests/browser/**`. Prefer a
  Vitest include/exclude configuration or make `npm test` delegate to
  `test:unit`.

- [ ] **Step 2: Verify RED**

  Run: `npm test`

  Expected before fix: Playwright collection failures reproduced from baseline.

- [ ] **Step 3: Fix the test command and update README**

  Document 15 units/89 levels, local commands, migration behavior, and no
  network/server persistence. Do not claim verification yet.

- [ ] **Step 4: Run formatter**

  Run: `npm run format`

- [ ] **Step 5: Run fresh unit verification**

  Run: `npm test`

  Expected: all unit tests pass and no browser files are collected.

- [ ] **Step 6: Run fresh lint/format/build/budget verification**

  Run:
  `npm run lint && npm run format:check && npm run build && npm run check:budgets`

- [ ] **Step 7: Run fresh curriculum verification**

  Run: `npm run test:curriculum`

- [ ] **Step 8: Run the full browser suite**

  Run: `npm run test:browser`

- [ ] **Step 9: Run offline verification**

  Run: `npm run test:offline`

- [ ] **Step 10: Run repository integrity checks**

  Run:
  `git diff --check 3cc45f5ad82108ecef0d4cfca02f01affec9001d..HEAD && git status --short`

- [ ] **Step 11: Commit documentation/tooling**

  ```bash
  git add package.json vite.config.js tests/unit/tooling.test.js README.md
  git commit -m "docs: document the expanded Python Quest"
  ```

## Task 14: Independent final reviews and remediation

**Files:** all changed artifacts

- [ ] **Step 1: Dispatch independent pedagogy/content review**

  Provide the design, live curriculum files, learner-language audit output,
  checkpoint matrix, and browser screenshots/test evidence. Require exact
  prerequisite/jargon/checkpoint findings.

- [ ] **Step 2: Fix every valid pedagogy finding with TDD**

  Add or change a failing content/audit/browser test first, verify RED, fix
  content, verify GREEN, commit.

- [ ] **Step 3: Dispatch independent spec-compliance review**

  Compare `3cc45f5...HEAD` against every user requirement and the approved
  design/plan. Require missing/extra behavior findings.

- [ ] **Step 4: Fix every valid spec finding with TDD**

- [ ] **Step 5: Dispatch independent code-quality/security review**

  Inspect structure/schema/policy/harness/migration/UI/test changes. Require
  severity-ranked findings and explicit safety assessment.

- [ ] **Step 6: Fix every Critical/Important finding with TDD and re-review**

- [ ] **Step 7: Run the complete fresh verification matrix again**

  Repeat Task 13 Steps 5-10 after all review fixes. Capture exact test counts,
  build sizes, and honest limitations.

- [ ] **Step 8: Use superpowers:finishing-a-development-branch**

  The user has already selected “keep the branch as-is”: do not merge, push,
  deploy, publish, or remove the worktree. Verify branch/commit/worktree state
  and report it.
