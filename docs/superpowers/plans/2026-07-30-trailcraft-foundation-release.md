# Trailcraft Foundation Release Implementation Plan

## Outcome

Evolve the local Python Quest course into the Trailcraft Foundation Release
without changing the Python runtime or the established Levels 1–89 contracts.
The release contains exactly 100 levels, a restrained near-black/red interface,
and a small local-first platform shell around the existing three-column course.

## Scope decisions

- Preserve Level IDs 1–89, their validation IDs, rewards, fixtures, reference
  solutions, unlock order, and saved progress.
- Add Unit 16, **Applied Data & Automation**, with Levels 90–100.
- Introduce only one new Python tool, `str.split(separator)`, then deliberately
  practice cleaning, conversion, filtering, summarizing, formatting, file
  reading, and file writing with already-taught tools.
- Preserve the persisted `xp` property so old browser data remains valid.
  Present the same lifetime, non-spendable value as **Trail Tokens**.
- Add local Notes to the progress schema. Derive Mastery and Portfolio from
  existing attempts, hints, completions, and project snapshots.
- Pilot the Study Shelf with Unit 4 repetition resources. Other units show a
  clear pilot boundary instead of invented resources.
- Keep Learn as the primary three-column workspace. Study Shelf, Notes, Mastery,
  and Portfolio open as accessible contained dialogs, so the selected visual
  direction does not replace the working course layout.
- Explicitly defer accounts, sync/cloud storage, social and teacher features,
  generative chat or NotebookLM API integration, new runtimes, adaptive
  placement, a spendable cosmetics economy, and broad curriculum rewrites.

## Level migration map

| New ID | Title | Gap filled |
| ---: | --- | --- |
| 90 | Split a Delimited Record | Introduces `split(",")` before data rows require it. |
| 91 | Clean Fields After Splitting | Connects `split()` with the already-taught `strip()`. |
| 92 | Convert a Numeric Field Safely | Reuses `try`/`except` to validate row data. |
| 93 | Skip Invalid Records | Bridges safe conversion into conditional filtering. |
| 94 | Collect Clean Values | Builds a clean list one validated record at a time. |
| 95 | Summarize Count and Total | Rehearses two accumulators over clean data. |
| 96 | Calculate a Safe Average | Connects summary values to a guarded function. |
| 97 | Build a Summary Record | Stores derived metrics in a dictionary. |
| 98 | Format a Text Report | Turns a summary record into deterministic report text. |
| 99 | Project: Automate a Data Report | Reads records and writes a report in one pipeline. |
| 100 | Final Checkpoint: Trail Report Automation | Integrates parsing, validation, summary, and file output. |

## TDD sequence

1. Add catalog tests asserting 100 ordered levels, preserved Levels 1–89, Unit
   16 structure, the `split()` concept boundary, and source traceability.
2. Add reference solutions and near-miss fixtures for Levels 90–100, then add
   the authored level and validation records until strict catalog tests pass.
3. Extend the canonical curriculum Markdown and generator, regenerate learner
   content and traceability, and test that generated artifacts are current.
4. Add persistence tests for schema migration, bounded per-level notes, legacy
   progress repair, Trail Token presentation, derived mastery, and portfolio.
5. Add shell/dialog unit tests and browser tests for platform navigation,
   local notes, Study Shelf pilot boundaries, mastery, Portfolio, and the
   preserved three-column Learn workspace.
6. Apply Trailcraft copy and near-black/red design tokens without glow or
   layout restructuring; verify normal and short desktop sizes.
7. Run focused tests, complete unit suite, curriculum browser suite, full
   browser suite where the local runner is responsive, lint, formatting,
   production build, budgets, strict catalog validation, and `git diff --check`.

## Verification boundaries

Use bounded Vite/Playwright starts because the worktree is Dropbox-backed. A
stalled filesystem hydration is infrastructure evidence, not a reason to leave
an unbounded process running. Preserve all files and use targeted Chromium
coverage plus static/unit contract checks if a full multi-browser startup gate
cannot finish within the bounded diagnostic window.
