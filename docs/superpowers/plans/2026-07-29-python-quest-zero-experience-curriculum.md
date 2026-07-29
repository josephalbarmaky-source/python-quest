# Python Quest Zero-Experience Curriculum Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> superpowers:subagent-driven-development task by task. Every production change
> follows superpowers:test-driven-development. Use
> superpowers:systematic-debugging for unexpected failures and
> superpowers:verification-before-completion before completion claims.

**Goal:** Replace the compressed 50-level Python Quest with the independently
approved 15-unit, 89-level zero-experience curriculum while preserving Python
safety, grading rigor, cumulative project work, accessibility, responsive
behavior, and version-1 progress.

**Design:**
`docs/superpowers/specs/2026-07-29-python-quest-zero-experience-curriculum-design.md`

**Required baseline:** `3cc45f5ad82108ecef0d4cfca02f01affec9001d`

**Do not:** merge, push, deploy, publish, change desktop scrolling/layout state,
change console-reset state, weaken source policy, expose validation internals,
or stage files outside the current task allowlist.

## 1. Transactional staging architecture

The legacy 50-level curriculum remains the live, runnable course until Task 21.
Tasks 1-20 build and test the replacement behind a non-live version-2 index:

- `src/curriculum/v2/index.js`
- `src/curriculum/v2/schema.js`
- `src/curriculum/v2/concepts.js`
- `src/curriculum/v2/units/*.js`
- `src/curriculum/v2/validations/*.js`
- `tests/fixtures/v2/reference-solutions/*.py`
- `tests/fixtures/v2/near-misses/*.js`

Before Task 21:

- do not change the exports or behavior of live `src/curriculum/index.js`,
  `schema.js`, or `concepts.js`;
- do not replace live validation or fixture files;
- do not change the live renderer to require version-2 fields;
- migration code may be added only as an exported, directly tested, inactive
  v1→v2 function;
- harness additions must be backward compatible with every legacy profile.

Task 21 is one atomic cutover. It activates the new catalog, migration, dynamic
bounds, UI, browser discovery, and global copy together, deletes the legacy
catalog, and is not committed until all unit/build/curriculum/integration/
accessibility/responsive/offline checks pass.

Every pre-cutover commit must pass:

```bash
npm run test:unit
npm run build
```

Every task formats only its allowlisted files. Before every commit:

```bash
git diff --check
git diff --cached --check
git diff --cached --name-status
git diff --cached
```

Reject the commit if the cached file list contains a path outside that task's
allowlist.

## 2. Canonical final catalog

The final `src/curriculum/index.js` imports these arrays in this exact order:

| Unit | Level module | Validation module | IDs | Test title |
| ---: | --- | --- | --- | --- |
| 1 | `v2/units/unit-01-first-commands.js` | `v2/validations/unit-01.js` | 1-6 | `Unit 1 First Commands contract` |
| 2 | `v2/units/unit-02-names-and-messages.js` | `v2/validations/unit-02.js` | 7-12 | `Unit 2 Names and Messages contract` |
| 3 | `v2/units/unit-03-decisions.js` | `v2/validations/unit-03.js` | 13-18 | `Unit 3 Decisions contract` |
| 4 | `v2/units/unit-04-repetition.js` | `v2/validations/unit-04.js` | 19-24 | `Unit 4 Repetition contract` |
| 5 | `v2/units/unit-05-lists.js` | `v2/validations/unit-05.js` | 25-30 | `Unit 5 Lists contract` |
| 6 | `v2/units/unit-06-dictionaries.js` | `v2/validations/unit-06.js` | 31-36 | `Unit 6 Dictionaries contract` |
| 7 | `v2/units/unit-07-collection-shapes.js` | `v2/validations/unit-07.js` | 37-42 | `Unit 7 Collection Shapes contract` |
| 8 | `v2/units/unit-08-functions.js` | `v2/validations/unit-08.js` | 43-48 | `Unit 8 Functions contract` |
| 9 | `v2/units/unit-09-errors-and-safe-values.js` | `v2/validations/unit-09.js` | 49-54 | `Unit 9 Errors and Safe Values contract` |
| 10 | `v2/units/unit-10-text-files.js` | `v2/validations/unit-10.js` | 55-61 | `Unit 10 Text Files contract` |
| 11 | `v2/units/unit-11-math-and-random.js` | `v2/validations/unit-11.js` | 62-67 | `Unit 11 Math and Random contract` |
| 12 | `v2/units/unit-12-selective-imports.js` | `v2/validations/unit-12.js` | 68-72 | `Unit 12 Selective Imports contract` |
| 13 | `v2/units/unit-13-classes-and-objects.js` | `v2/validations/unit-13.js` | 73-78 | `Unit 13 Classes and Objects contract` |
| 14 | `v2/units/unit-14-methods-and-state.js` | `v2/validations/unit-14.js` | 79-84 | `Unit 14 Methods and State contract` |
| 15 | `v2/units/unit-15-final-expedition.js` | `v2/validations/unit-15.js` | 85-89 | `Unit 15 Final Expedition contract` |

The exact titles, slugs, concepts, checkpoint cases, badge names, rewards, XP,
legacy mapping, and project lineage come from the approved design and are not
re-decided during implementation.

Each unit task adds:

- every complete level contract for its ID range;
- one matching validation per level;
- one reference solution per level;
- at least one intentional near miss per lesson/project and at least three per
  checkpoint/final;
- an exact contract test under the title above.

Each unit RED/GREEN cycle uses:

```bash
npx vitest run tests/unit/curriculum-v2.test.js -t "<exact test title>"
```

Each unit regression uses:

```bash
npm run test:unit
npm run build
```

In Tasks 5-19, “v2 unit/validation `unit-NN`” is an exact shorthand for the two
paths in the canonical table above; “v2 near-miss `unit-NN.js`” means
`tests/fixtures/v2/near-misses/unit-NN.js`; “v2 index” means
`src/curriculum/v2/index.js`; and “v2 contract test” means
`tests/unit/curriculum-v2.test.js`. Reference ranges name every allowed `.py`
file inclusively. These expansions are the complete task allowlists; do not
stage the parent directories or use a wildcard with `git add`.

## Task 1: Canonical structure metadata

**Allowlist:** `src/curriculum/structure.js`,
`tests/unit/curriculum-structure.test.js`

- [ ] Write failing tests for 15 deeply frozen units, exact IDs/titles/slugs/
  ranges/checkpoints/badges, 89 levels, checkpoint IDs
  `[6,12,18,24,30,36,42,48,54,61,67,72,78,84,89]`, kinds, reward rules, and
  fresh XP total 1210.
- [ ] Run
  `npx vitest run tests/unit/curriculum-structure.test.js`; verify RED.
- [ ] Implement `UNITS`, totals, checkpoint IDs, and lookup/kind/reward helpers.
- [ ] Format the two allowlisted files; run focused GREEN, then the pre-cutover
  unit/build invariant.
- [ ] Stage only the allowlist, inspect the cached diff, and commit
  `feat: define expanded Python Quest structure`.

## Task 2: Strict non-live schema and learner-language traversal

**Allowlist:** `src/curriculum/v2/schema.js`,
`src/curriculum/learner-language.js`,
`tests/unit/curriculum-v2-schema.test.js`,
`tests/unit/learner-language.test.js`

- [ ] Write failing synthetic-record tests for strict unknown-key rejection,
  ordered `{code, meaning}` symbols, nonempty plain `successCriteria`, required
  checkpoint/final `allowedTools`, retained hidden `constraints`, three hints,
  rewards, starter lineage, JSON safety, and deep freezing.
- [ ] Do not impose an arbitrary maximum on `lesson.symbols`. Add an L55-shaped
  fixture proving at least these nine separately explainable pieces are valid:
  `with`, `open`, filename quotes, comma, `"w"`, `as`, the file variable, colon,
  and indentation.
- [ ] Write failing traversal tests covering every learner field named in
  design §4.1 plus starter comments, feedback labels/messages, and success copy.
- [ ] Run both focused files; verify RED.
- [ ] Implement `normalizeLevelV2`, `normalizeValidationV2`,
  `validateCurriculumV2`, and learner-field collection. Do not alter live
  schema/renderer behavior.
- [ ] Format allowlisted files; run focused GREEN and the invariant.
- [ ] Stage/inspect only the allowlist and commit
  `feat: define the version two learner contract`.

## Task 3: Non-live atomic concept policy

**Allowlist:** `src/curriculum/v2/concepts.js`,
`src/runtime/harness.py.js`, `tests/unit/concept-policy-v2.test.js`

- [ ] Write failing tests for the exact design §5.1 unlock map and sibling
  distinctions: add/sub vs multiply/divide; equality vs ordering; `if/else` vs
  `elif`; tuple unpack vs tuple literal; file open/write/newline/read/iteration/
  strip; import forms/alias; random seed/randint; class definition/construction/
  constructor/attribute/method/state; and removal of `pass`.
- [ ] Verify RED with
  `npx vitest run tests/unit/concept-policy-v2.test.js`.
- [ ] Implement v2 profiles and only backward-compatible harness feature
  descriptors. Preserve the global deny list, import/file/call restrictions,
  output/time limits, and legacy policy behavior.
- [ ] Format allowlisted files; run focused GREEN and the invariant.
- [ ] Stage/inspect only the allowlist and commit
  `feat: gate version two concepts at first use`.

## Task 4: Version-2 registry and isolated contract harness

**Allowlist:** `src/curriculum/v2/index.js`,
`tests/unit/curriculum-v2.test.js`, `tests/unit/helpers/curriculum-v2.js`

- [ ] Write a failing empty-registry test that verifies the index aggregates
  only explicitly imported v2 arrays and reports missing IDs without touching
  the live catalog.
- [ ] Implement an initially empty explicit `UNIT_LEVELS` and
  `UNIT_VALIDATIONS` registry plus test helpers for exact contracts, fixtures,
  jargon, first-use declarations, checkpoint case counts, and near-miss counts.
- [ ] Run focused GREEN and the invariant; format, stage, inspect, and commit
  `test: add an isolated curriculum v2 registry`.

## Task 5: Unit 1 — First Commands

**Allowlist:** `src/curriculum/v2/units/unit-01-first-commands.js`,
`src/curriculum/v2/validations/unit-01.js`,
`tests/fixtures/v2/reference-solutions/level-01.py` through `level-06.py`,
`tests/fixtures/v2/near-misses/unit-01.js`,
`src/curriculum/v2/index.js`, `tests/unit/curriculum-v2.test.js`

- [ ] Add the RED test `Unit 1 First Commands contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 1 First Commands contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author L1-6 exactly: `print()`/parentheses/quotes/text; comments and line
  order; unquoted integers; add/subtract; multiply/divide/grouping; Camp Supply
  Sign checkpoint. Do not put a comment in the L1 starter.
- [ ] Add exact design §6.1 checkpoint behavior, references, and near misses.
- [ ] Run focused GREEN and the invariant; format/stage/inspect only the
  allowlist; commit `feat: teach first Python commands one step at a time`.

## Task 6: Unit 2 — Names and Messages

**Allowlist:** v2 unit/validation `unit-02`, reference `level-07.py` through
`level-12.py`, v2 near-miss `unit-02.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 2 Names and Messages contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 2 Names and Messages contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author assignment, reuse/reassignment, one and two f-string
  substitutions, and `input()`. L9 must explain `f`, both surrounding quotes,
  `{`, `}`, and the variable inside; show quoted text before and f-string after
  with both visible results; checklist names all four parts plainly.
- [ ] Add the Welcome Card checkpoint cases/references/near misses from §6.1.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach names input and f strings explicitly`.

## Task 7: Unit 3 — Decisions

**Allowlist:** v2 unit/validation `unit-03`, references `level-13.py` through
`level-18.py`, v2 near-miss `unit-03.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 3 Decisions contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 3 Decisions contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author `int`, equality/inequality, ordering/boundaries, `if`/`else`,
  `elif`, and Trail Gate. Explain boolean, colons, and indentation before use.
- [ ] Add exact checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach beginner decisions in atomic steps`.

## Task 8: Unit 4 — Repetition

**Allowlist:** v2 unit/validation `unit-04`, references `level-19.py` through
`level-24.py`, v2 near-miss `unit-04.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 4 Repetition contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 4 Repetition contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author augmented assignment, while, for/in/range(stop), shaped range, and
  accumulator placement; finish with Expedition Counter using only prior tools.
- [ ] Add exact checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach repetition and running totals progressively`.

## Task 9: Unit 5 — Lists

**Allowlist:** v2 unit/validation `unit-05`, references `level-25.py` through
`level-30.py`, v2 near-miss `unit-05.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 5 Lists contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 5 Lists contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author list literal, length, index, append, iteration, and Supply Manifest.
  Explain brackets, commas, zero/negative position, dot, method, and mutation.
- [ ] Add exact checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach lists through a supply manifest`.

## Task 10: Unit 6 — Dictionaries

**Allowlist:** v2 unit/validation `unit-06`, references `level-31.py` through
`level-36.py`, v2 near-miss `unit-06.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 6 Dictionaries contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 6 Dictionaries contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author literal, lookup, update, key iteration, pair iteration, and Explorer
  Record. Explain braces, key/value colon, lookup brackets, and `.items()`.
- [ ] Add exact checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach dictionaries without hidden prerequisites`.

## Task 11: Unit 7 — More Collection Shapes

**Allowlist:** v2 unit/validation `unit-07`, references `level-37.py` through
`level-42.py`, v2 near-miss `unit-07.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 7 Collection Shapes contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 7 Collection Shapes contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author tuple pack/unpack, set uniqueness, membership, cross-collection
  membership, bounded collection choice, and Route Tags. Keep tuple unpack and
  tuple literal feature gates distinct.
- [ ] Add exact checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach collection shapes and membership`.

## Task 12: Unit 8 — Functions

**Allowlist:** v2 unit/validation `unit-08`, references `level-43.py` through
`level-48.py`, v2 near-miss `unit-08.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 8 Functions contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 8 Functions contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author definition/call, parameter, supplied argument, return, default, and
  Route Analyzer. Define parameter versus argument plainly. Never use `pass`;
  starters are syntactically valid but fail grading.
- [ ] Add exact direct-call checkpoint cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach reusable functions without pass scaffolds`.

## Task 13: Unit 9 — Errors and Safe Values

**Allowlist:** v2 unit/validation `unit-09`, references `level-49.py` through
`level-54.py`, v2 near-miss `unit-09.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 9 Errors and Safe Values contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 9 Errors and Safe Values contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author friendly error reading, exact `ZeroDivisionError` and `ValueError`
  handling, converter practice, early return, and `safe_average` checkpoint.
  Target both error types without exposing internal setup/assertion language.
- [ ] Add exact dynamic cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach targeted recovery and safe values`.

## Task 14: Unit 10 — Text Files

**Allowlist:** v2 unit/validation `unit-10`, references `level-55.py` through
`level-61.py`, v2 near-miss `unit-10.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 10 Text Files contract`, including an exact L55
  assertion for separate meanings for `with`, `open`, filename quotes, comma,
  `"w"`, `as`, the file variable, colon, and indentation.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 10 Text Files contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author safe open at L55, `.write` at L56, `\n` at L57, whole-file read at
  L58, file iteration at L59, `strip` at L60, and Score Log at L61.
- [ ] Add exact file setup/bytes/cases/references/near misses and path safety.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach text files in safe progressive steps`.

## Task 15: Unit 11 — Math and Random Tools

**Allowlist:** v2 unit/validation `unit-11`, references `level-62.py` through
`level-67.py`, v2 near-miss `unit-11.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 11 Math and Random contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 11 Math and Random contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author module import, `sqrt`, `ceil`, random seed, `randint`, and
  Expedition Planner. Seed must precede generation where required.
- [ ] Add exact import/call-order/cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach module tools and repeatable randomness`.

## Task 16: Unit 12 — Selective Imports

**Allowlist:** v2 unit/validation `unit-12`, references `level-68.py` through
`level-72.py`, v2 near-miss `unit-12.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 12 Selective Imports contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 12 Selective Imports contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author one-tool import, alias, module-result composition, repeatable list
  choice, and Mission Forecast. Do not introduce new syntax in L72.
- [ ] Add exact form/alias/order/cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach selective imports and tool composition`.

## Task 17: Unit 13 — Classes and Objects

**Allowlist:** v2 unit/validation `unit-13`, references `level-73.py` through
`level-78.py`, v2 near-miss `unit-13.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 13 Classes and Objects contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 13 Classes and Objects contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author class definition, construction, `__init__`, storage, reading, and
  Explorer Card Class. Do not use `pass`; withhold method concepts until Unit 14.
- [ ] Add construction/identity/independence cases/references/near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach classes and objects one boundary at a time`.

## Task 18: Unit 14 — Methods and State

**Allowlist:** v2 unit/validation `unit-14`, references `level-79.py` through
`level-84.py`, v2 near-miss `unit-14.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 14 Methods and State contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 14 Methods and State contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Author method, method parameter/argument, method return, state change,
  independent objects, and Quest Pack Class.
- [ ] Add exact call sequences, identity, non-mutation, independence,
  references, and near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: teach methods state and independent objects`.

## Task 19: Unit 15 — Final Expedition

**Allowlist:** v2 unit/validation `unit-15`, references `level-85.py` through
`level-89.py`, v2 near-miss `unit-15.js`, v2 index, v2 contract test.

- [ ] Add RED test `Unit 15 Final Expedition contract`.
- [ ] Run
  `npx vitest run tests/unit/curriculum-v2.test.js -t "Unit 15 Final Expedition contract"`
  and verify the expected missing-unit failure before authoring.
- [ ] Preserve four cumulative carry-forward stages and exact
  85→86→87→88→89 lineage, helper names, parser/model/loader/reporter/final
  safety, identity, file, non-mutation, and call order. Introduce no syntax.
- [ ] Add exact final cases/references and at least three final near misses.
- [ ] Run focused GREEN/invariant and exact-path format/stage/inspection; commit
  `feat: preserve the cumulative final expedition`.

## Task 20: Full staged curriculum and inactive migration

**Allowlist:** the three exact v2 root files `index.js`, `schema.js`, and
`concepts.js`; the 15 exact v2 unit and 15 exact v2 validation paths in §2;
`src/curriculum/learner-language.js`; `src/persistence/migrations.js`;
`tests/unit/curriculum-v2.test.js`; `tests/unit/learner-language.test.js`;
`tests/unit/legacy-progress-migration.test.js`; the 89 exact v2 reference files
`level-01.py` through `level-89.py`; and the 15 exact v2 near-miss files
`unit-01.js` through `unit-15.js`. Expand these names in the staged manifest;
never stage a parent directory or wildcard.

- [ ] Add RED full-catalog tests for exact 15/89 ordering/totals, every authored
  field, checkpoint coverage declarations/cases, fixture completeness, and no
  missing/extra IDs.
- [ ] Add RED forbidden-jargon traversal over all 89 learner records and exact
  first-use symbol/feature tests. The forbidden set includes AST/node names,
  stdout/stderr, source validation, harness, namespace, exact-call schema, and
  comparable grader vocabulary. Never relax the list to accommodate copy.
- [ ] Add RED migration tests for old prefixes 0-50 (including collisions and
  corrupted/noncontiguous data), explicit §10.2 endpoints, migration credit,
  exact-once historical XP preservation, old badge mapping, migration-output
  idempotence, and exact 46→85 through 50→89 project
  code/revision/snapshot/draft lineage. Replay rewards are deliberately deferred
  to Task 21 because they require the live store and reducer.
- [ ] Implement an exported inactive `migrateV1ProgressToV2` using explicit
  tables. Do not bump the live schema version or call it from the store yet.
- [ ] Run focused files, then the invariant. Format only allowlisted changed
  files; stage explicit individual paths (expand fixture lists first), inspect,
  and commit `test: close the staged curriculum and migration contracts`.

## Task 21: Atomic live cutover

**Production allowlist:**

- `src/curriculum/index.js`, `schema.js`, `concepts.js`, `structure.js`, and
  `learner-language.js`; the three exact v2 root files, 15 v2 unit files, and 15
  v2 validation files enumerated in Task 20;
- `src/runtime/harness.py.js`;
- `src/persistence/defaults.js`, `migrations.js`, `progress-store.js`;
- `src/app/controller.js`, `routing.js`;
- `src/grading/result-normalizer.js`, `feedback.js`;
- `src/state/reducer.js`, `selectors.js`;
- `src/ui/lesson-view.js`, `trail-map.js`, `console-view.js`,
  `feedback-view.js`, `celebration.js`, `dialog.js`, and `app-shell.js`.

**Test/tool allowlist:** `tests/unit/curriculum-schema.test.js`,
`tests/unit/concept-policy.test.js`, `tests/unit/tooling.test.js`,
`tests/unit/progress-store.test.js`, `tests/unit/reducer.test.js`,
`tests/unit/routing.test.js`, `tests/unit/feedback.test.js`,
`tests/unit/runtime-recovery-ui.test.js`,
`tests/unit/legacy-progress-migration.test.js`,
`tests/browser/helpers/curriculum-test-utils.js`,
`tests/browser/helpers/app-driver.js`,
`tests/browser/curriculum-reference.spec.js`,
`tests/browser/curriculum-content.spec.js`,
`tests/browser/curriculum-near-miss.spec.js`,
`tests/browser/runtime.spec.js`, `tests/browser/progression.spec.js`,
`tests/browser/persistence.spec.js`, `tests/browser/accessibility.spec.js`,
`tests/browser/responsive.spec.js`, `package.json`, and `vite.config.js`.
The fixture allowlist is the exact 89 references and 15 near-miss modules
enumerated in Task 20. Create and review an explicit changed-file manifest from
these names before staging; never stage a parent directory or wildcard.

- [ ] Write RED integration tests for live 89/15 bounds, L89 terminal behavior,
  dynamic totals, 15 badges, route canonicalization, trail count, learner
  rendering order, semantic `<dl>`, checkpoint tools, “What your code needs to
  do”, absent Constraints/internal text, L9 f-string anatomy, and collapsed
  technical Python details.
- [ ] Write RED rendered-DOM global-copy tests covering controller onboarding,
  all dialogs, feedback view/generic feedback, celebrations, trail labels, and
  console messages. Do not audit only source constants.
- [ ] Write RED live-store/browser migration tests before wiring schema v2.
- [ ] Add RED credited-replay tests in `progress-store.test.js` and
  `reducer.test.js`: verified replay of credited ordinary, checkpoint, and final
  records replaces credit provenance, awards current XP/badge once, and a
  second verified replay awards nothing.
- [ ] Add a failing `tests/unit/tooling.test.js` assertion that the default
  Vitest scope excludes `tests/browser/**`; run `npm test` and verify the known
  Playwright collection failure/RED before changing configuration.
- [ ] Change `npm test`/Vitest scope so browser specs cannot be collected, and
  verify `npm test` GREEN.
- [ ] Activate, in one working-tree transaction:
  1. v2 index/schema/concepts and exact import array from §2;
  2. progress schema version 2 and `migrateV1ProgressToV2`;
  3. credited replay upgrade and one-time rewards in
     `progress-store.js`/`reducer.js`;
  4. dynamic routing/state/grading/UI totals from `structure.js`;
  5. learner-only lesson rendering in design §4.3 order;
  6. friendly console failure summary with error type/message/traceback under
     collapsed “Technical details”, without changing labels/reset/state;
  7. v2 fixture discovery and browser expectations;
  8. global beginner copy.
- [ ] Delete these legacy level modules:
  `unit-01-base-camp.js`, `unit-02-forked-path.js`,
  `unit-03-looping-trail.js`, `unit-04-supply-pack.js`,
  `unit-05-map-room.js`, `unit-06-function-forge.js`,
  `unit-07-safety-cabin.js`, `unit-08-module-observatory.js`,
  `unit-09-workshop.js`, `unit-10-final-expedition.js`.
- [ ] Delete legacy `src/curriculum/validations/unit-01.js` through
  `unit-10.js`, `tests/fixtures/reference-solutions/level-01.py` through
  `level-50.py`, and `tests/fixtures/near-misses/unit-01.js` through
  `unit-10.js`. Browser helpers use only `tests/fixtures/v2/**` afterward.
- [ ] Run `rg -n "\\b50\\b|\\b10\\b|Fifty|fifty" src tests README.md
  package.json`; classify every hit and change only course assumptions.
- [ ] Format exact changed files, never the whole repository.
- [ ] Before committing, all must pass:

  ```bash
  npm run test:unit
  npm run build
  npm run test:curriculum
  npx playwright test tests/browser/runtime.spec.js --project=chromium -g "atomic concept policy"
  npx playwright test tests/browser/progression.spec.js tests/browser/persistence.spec.js --project=chromium
  npx playwright test tests/browser/accessibility.spec.js tests/browser/responsive.spec.js --project=chromium
  npm run test:browser
  npm run test:offline
  ```

- [ ] The pre-commit real-Pyodide atomic-policy test must prove, at minimum,
  `elif`, tuple unpack versus tuple literal, file open/write/read/iteration,
  seed versus `randint`, class definition versus construction, and class methods
  at the immediately preceding and own level boundaries.
- [ ] Stage only the enumerated allowlists, inspect every cached path/diff, and
  specifically confirm `console-view.js` contains error-disclosure-only changes
  and no scroll/reset/state change.
- [ ] Commit `feat: activate the 89-level beginner curriculum`.

## Task 22: Real-Pyodide, beginner UI, and screenshot evidence

**Allowlist:** `tests/browser/helpers/curriculum-test-utils.js`,
`tests/browser/helpers/app-driver.js`,
`tests/browser/curriculum-reference.spec.js`,
`tests/browser/curriculum-content.spec.js`,
`tests/browser/curriculum-near-miss.spec.js`,
`tests/browser/runtime.spec.js`, `tests/browser/progression.spec.js`,
`tests/browser/persistence.spec.js`, `tests/browser/accessibility.spec.js`, and
`tests/browser/responsive.spec.js`; plus the exact 89 reference and 15 near-miss
fixture paths named in Task 20. If a new failing test proves a production edit
necessary, add that one exact production path to this allowlist in the plan
before editing it. Generate and review an explicit changed-file manifest before
staging; never stage a parent directory or wildcard.

- [ ] Ensure dynamic discovery asserts 89 examples, starters, references, and 15
  near-miss modules with unique IDs and required density.
- [ ] Run all examples, starters, references, near misses, visible/hidden cases,
  and cumulative carry-forward in real Pyodide. Task 21 already gates the live
  atomic policy before cutover; keep that coverage in the full suite here.
- [ ] Add focused L1/L9/L55 lesson/checklist/hint/no-jargon browser coverage,
  15-unit/89-level progression, representative v1 migrations, keyboard/focus/
  axe/zoom/reduced-motion, and defined mobile overflow checks.
- [ ] Capture reviewer evidence with Playwright screenshots at:
  `test-results/curriculum-audit-evidence/lesson-01.png`,
  `lesson-09-f-string.png`, `checkpoint-61.png`,
  `technical-error-details.png`, `mobile-map.png`, and `final-89.png`.
  These are review artifacts, not committed product assets.
- [ ] Run:

  ```bash
  npm run test:curriculum
  npm run test:browser
  npm run test:offline
  ```

- [ ] Format/stage/inspect exact changed allowlist paths and commit
  `test: verify the expanded beginner course in browsers`.

## Task 23: Documentation and complete verification

**Allowlist:** `README.md`, `package.json`, `vite.config.js`,
`tests/unit/tooling.test.js`, plus only files changed by a new failing
verification test.

- [ ] Update README to 15 units/89 levels, commands, local-only persistence,
  migration behavior, and the external numeric-hash limitation.
- [ ] Run fresh:

  ```bash
  npm test
  npm run lint
  npm run format:check
  npm run build
  npm run check:budgets
  npm run test:curriculum
  npm run test:browser
  npm run test:offline
  git diff --check
  ```

- [ ] Format only exact allowlisted changed files, stage/inspect, and commit
  `docs: document the expanded Python Quest`.

## Task 24: Independent final reviews and remediation

- [ ] Give a fresh pedagogy/content reviewer the design, 89-level live catalog,
  learner-language audit output, checkpoint matrix, exact test evidence, and
  the six screenshot paths from Task 22. Require prerequisite, tone, jargon,
  symbol-first-use, and integration-assessment findings.
- [ ] For each valid finding: write or strengthen a failing audit/contract/
  browser test, verify RED, fix, verify GREEN, commit exact paths, and re-review.
- [ ] Give a separate spec-compliance reviewer
  `3cc45f5...HEAD`, the approved design/plan, and user requirements. Remediate
  every valid gap with TDD.
- [ ] Give a separate code-quality/security reviewer structure/schema/policy/
  harness/migration/UI/test changes. Require severity-ranked findings and an
  explicit execution-safety verdict. Remediate Critical/Important findings with
  TDD and re-review.
- [ ] Repeat the complete Task 23 verification matrix after all review fixes.
  Record exact test counts, build sizes, branch, commits, migration behavior,
  and honest limitations.
- [ ] Run
  `git diff --check 3cc45f5ad82108ecef0d4cfca02f01affec9001d..HEAD`
  and require `git status --short` to be empty.
- [ ] Use superpowers:finishing-a-development-branch. The selected finish is
  “keep the branch as-is”: do not merge, push, deploy, publish, or remove the
  worktree.
