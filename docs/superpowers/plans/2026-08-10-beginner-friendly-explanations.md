# Beginner-Friendly Explanations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the audited Trailcraft explanations easier for complete beginners while preserving the complete 100-mission curriculum and every behavioral contract.

**Architecture:** The Markdown curriculum remains the single authored source. The generator refreshes the runtime JavaScript overlay, and existing contract tests prove that source parity, content structure, examples, validations, and progression remain sound.

**Tech Stack:** Markdown curriculum source, Node.js ESM generator, Vitest, Vite, Playwright.

## Global Constraints

- Keep all 100 missions, their order, objectives, challenges, starters, hints, validation, rewards, and real Python behavior unchanged.
- Change only learner-facing explanation wording with clear audit evidence.
- Put precise Python terms after the plain-language first pass.
- Do not add an AI helper or change interaction mechanics.

---

### Task 1: Establish the focused content-contract baseline

**Files:**
- Verify: `tests/unit/revised-learner-content.test.js`

**Interfaces:**
- Consumes: `revisedLearnerContent`, the generated 100-record runtime overlay.
- Produces: Baseline evidence for source parity, symbol explanations, independent examples, and immutable validation records.

- [ ] Run `npx vitest run tests/unit/revised-learner-content.test.js` and confirm the existing content contracts pass before editing.
- [ ] Do not add an exact-string prose test; the test-design standard explicitly treats human prose as content rather than runtime behavior.

### Task 2: Revise the authored explanations and regenerate

**Files:**
- Modify: `docs/curriculum/python-quest-revised-beginner-curriculum.md`
- Modify (generated): `src/curriculum/v2/revised-learner-content.js`

**Interfaces:**
- Consumes: The existing Markdown headings parsed by `parseCurriculumMarkdown`.
- Produces: The same 100 runtime records with revised `lesson.what` and selected `lesson.example.explanation` strings only.

- [ ] Rewrite only the audited fields using short concrete openings followed by precise terminology.
- [ ] Run `npm run generate:curriculum` to regenerate the runtime overlay and source mapping.
- [ ] Run `npx vitest run tests/unit/revised-learner-content.test.js` and confirm the same contracts still pass.
- [ ] Review the diff and confirm no objectives, challenges, code examples, fixtures, or validations changed.

### Task 3: Verify and commit the isolated change

**Files:**
- Verify all changed files from Tasks 1–2 plus this plan and design record.

**Interfaces:**
- Consumes: The updated authored curriculum and generated runtime overlay.
- Produces: A locally verified, focused commit on `codex/python-quest-89-level-build`.

- [ ] Run `npm run lint`.
- [ ] Run `npm run format:check`.
- [ ] Run `npm run test:unit`.
- [ ] Run `npm run build` and `npm run check:budgets`.
- [ ] Run `npm run test:curriculum` and `npm run test:offline` without starting a user-facing preview.
- [ ] Run `git diff --check` and inspect `git diff --stat` plus the learner-content diff.
- [ ] Commit only the scoped files with a beginner-friendly curriculum message.
