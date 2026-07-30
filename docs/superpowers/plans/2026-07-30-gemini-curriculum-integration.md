# Gemini Curriculum Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the supplied 89-level beginner curriculum into the isolated Python Quest worktree while retaining its IDs, progression mechanics, validation linkage, input fixtures, and site layout.

**Architecture:** Keep the existing 15-unit catalog and its 89 validation records as the source of runtime mechanics. Add a static, in-repository learner-content layer derived from the supplied Markdown and apply it to the live v2 catalog without changing internal identity or UI layout. Treat code-bearing fields separately: preserve existing carry-forward mechanics and update validation, references, fixtures, and near-misses only where the revised challenge’s behavior differs.

**Tech Stack:** ES modules, Vite, Vitest, Playwright, Pyodide-backed Python fixtures, ESLint, Prettier.

---

## File structure

- Create: `src/curriculum/v2/revised-learner-content.js` — static Level 1–89 learner-facing content translated from the supplied Markdown.
- Modify: `src/curriculum/v2/index.js` — overlay the learner content onto existing v2 records while preserving all non-learner fields.
- Create: `docs/curriculum/python-quest-revised-beginner-curriculum.md` — the supplied Markdown retained as the in-repository content source and level-traceability record.
- Create: `docs/curriculum/python-quest-source-mapping.md` — all 89 source-to-game mappings, including starter adaptations that preserve runnable game mechanics.
- Modify: `src/curriculum/v2/schema.js`, `src/ui/lesson-view.js`, `src/curriculum/learner-language.js` — represent and render Level 49’s expected error output in the existing Example region.
- Modify: `tests/unit/curriculum-v2.test.js` — assert catalog identity and the updated Level 13 title/content contract.
- Modify: `tests/browser/helpers/curriculum-test-utils.js` — source-aligned example-only input and file fixtures without changing deterministic grading cases.
- Modify: `tests/browser/interactive-input.spec.js` — one input/transcript/progression assertion for each of Levels 11–18.
- Modify only if a source challenge changes accepted behavior: the corresponding `src/curriculum/v2/validations/unit-*.js`, `tests/fixtures/v2/reference-solutions/level-*.py`, `tests/fixtures/v2/near-misses/unit-*.js`, and focused unit/browser curriculum tests.

### Task 1: Build a static learner-content map

**Files:**

- Create: `src/curriculum/v2/revised-learner-content.js`
- Test: `tests/unit/curriculum-v2.test.js`

- [ ] Add a failing source-parity test that reads the vendored Markdown and verifies a complete ordered 89-entry translation, including escaped Markdown such as `__init__`, content heading variants, and all mapped learner fields.
- [ ] Compare the vendored Markdown byte-for-byte and by SHA-256 against the supplied external source before generation; fail rather than silently treating a divergent copy as authoritative.
- [ ] Add a failing catalog test that expects source-authoritative Level 13 learner copy and Level 49’s broken-code error example.
- [ ] Run the focused test and confirm it fails before the content overlay exists.
- [ ] Translate each source Level N’s title, objective, teaching, symbols, example, challenge, success criteria, hints, feedback/success message, and safe starter text into a frozen content record.
- [ ] Map a source “Why it matters” to `lesson.why`; map symbols without an explicit explanation to a short learner-facing meaning; retain checkpoint/project symbol lists as recap teaching points rather than changing level mechanics.
- [ ] Preserve carry-forward starter mechanics for Levels 86–89; map source stage instructions to the carry-forward append text rather than replacing prior project code.
- [ ] Preserve all source hint advice while adapting it to the game’s fixed three progressive reveals by combining overflow guidance into the third reveal.
- [ ] Support the Level 49 broken example with an optional `lesson.example.stderr` value: extend the strict schema, learner-language collector, and the existing Example section so it shows “Error output” in the same placement and styling currently used for “Output”; retain `stdout` for runnable examples and do not change page layout or navigation.
- [ ] Run the focused test and catalog schema tests.

### Task 2: Overlay source content without changing game contracts

**Files:**

- Modify: `src/curriculum/v2/index.js`
- Test: `tests/unit/curriculum-v2.test.js`
- Test: `tests/unit/live-curriculum-v2.test.js`

- [ ] Add a small pure overlay that replaces only title, objective, `lesson`, and learner-facing `challenge` text/code fields.
- [ ] Keep all levels in the existing order with the same IDs, unit IDs, kinds, slugs, concept permits, validation IDs, visible case IDs, rewards, and estimated minutes.
- [ ] Export a raw baseline catalog for test-only contract comparison and assert every level retains all non-allowlisted fields: ID, slug, unit, kind, concept permit, introduced concepts, constraint copy, validation/visible-case IDs, reward, minutes, and complete carry-forward metadata.
- [ ] Assert the complete validation array is unchanged unless a manifest-authorized semantic replacement requires an update; compare policy, source matchers, every visible/hidden case, inputs, seed files, setup, and assertions.
- [ ] Assert that every level still resolves to one existing validation with its original visible case.
- [ ] Run focused catalog tests.

### Task 3: Audit code-bearing curriculum changes

**Files:**

- Modify only where evidence requires it: `src/curriculum/v2/validations/unit-*.js`, `tests/fixtures/v2/reference-solutions/level-*.py`, `tests/fixtures/v2/near-misses/unit-*.js`
- Test: `tests/browser/curriculum-reference.spec.js`
- Test: `tests/browser/curriculum-near-miss.spec.js`
- Test: `tests/browser/interactive-input.spec.js`

- [ ] Create a 89-row mapping manifest that classifies each level as learner-copy-only, source starter/example formatting only, safe starter adaptation, or authorized semantic change; include exact validation/reference/fixture/near-miss files for every semantic change.
- [ ] Compare each revised starter/example/challenge against its existing reference solution and validation behavior.
- [ ] For a real semantic change, update that level’s validation, reference solution, visible and hidden fixtures, and near-miss test together. Do not silently substitute an uncheckable requirement.
- [ ] Update the source-aligned example input/seed-file map used by `curriculum-content.spec.js`, while retaining each validation’s deterministic authored fixtures.
- [ ] Update `curriculum-content.spec.js` so standard examples must execute and match `stdout`, while an error example must produce the expected Python error category and render the authored `stderr` text. Add the focused lesson-rendering assertion for its unchanged Example region and “Error output” label.
- [ ] Retain Levels 11–18 input dialogs, ordered answer transcript rows, deterministic authored fixtures, navigation state, and progression. Expand the interactive browser test to assert all eight levels.
- [ ] Do not alter CSS, layout, editor controls, navigation placement, scroll-reset behavior, or feedback placement.

### Task 4: Verify and commit the isolated branch

**Files:**

- Verify: all files changed above

- [ ] Run strict catalog and focused curriculum checks.
- [ ] Run `npm run test:unit`, `npm run lint`, `npm run format:check`, `npm run build`, `npm run check:budgets`, `npm run test:curriculum`, `npm run test:browser`, `npm run test:offline`, and `git diff --check`.
- [ ] Use the local Chromium preview only if automated coverage leaves a content-rendering uncertainty.
- [ ] Commit the finished local work on `codex/python-quest-89-level-build`; do not merge, push, deploy, or publish.
