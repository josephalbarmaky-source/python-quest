# Python Quest Desktop Scrolling and Level Reset Design

## Goal

Keep the Python Quest header visible on desktop while allowing the trail map,
current lesson, and complete code/results workspace to scroll independently.
Whenever the current level changes, remove every transient presentation from
the previous run without disturbing saved learner progress.

## Desktop shell and scrolling

The existing three-column breakpoint begins at `1180px`; that remains the
desktop boundary for this feature. At that breakpoint, the application root
uses the browser's available height and a three-row grid:

1. an automatically sized header row;
2. a `minmax(0, 1fr)` content row; and
3. an automatically sized footer row.

The onboarding card and three-column application layout occupy the content row
at different times. The dialog host remains outside normal layout flow so it
does not create an implicit grid row. The document itself does not vertically
scroll at the desktop breakpoint.

Within the content row, `.app-layout` retains its existing three columns. The
complete `.trail-nav`, `.mission-main`, and `.workspace` elements each use
`min-height: 0`, `overflow-y: auto`, and vertical overscroll containment. This
makes them the only three outer column scrollers. CodeMirror keeps its existing
editor scrolling, and the console `<pre>` elements keep their existing
overflow and height behavior; no additional editor-only or console-only pane is
introduced.

The three scroll containers remain named landmarks and become directly
keyboard-focusable. The trail navigation keeps its “Quest trail” name, the main
landmark gains the name “Current lesson,” and the workspace keeps its “Code and
results” name. Existing focus-ring styling applies to each region. Large text
continues to enlarge the shell, with the bounded content row giving the three
regions less space and their own scrolling rather than clipping content.

## Tablet and mobile behavior

All viewport-height and independent-column rules are inside
`@media (min-width: 1180px)`. The existing tablet grid, mobile flex layout,
document scrolling, visual order, sticky tablet run controls, touch targets,
and mobile All levels dialog remain unchanged.

## Level-transition reset

`state.runtime.result` and `state.runtime.progress` are transient presentation
for one run attempt, not learner progress. When a valid `SELECT_LEVEL` action
actually changes `currentLevelId`, the reducer clears both fields immediately
while preserving the runtime engine status. Selecting the already-current
level remains a no-op and does not erase its visible result.

The rest of the state remains intact: destination drafts, completions, unlocked
levels, XP, badges, attempts, project snapshots, settings, and per-level
revealed hints are neither removed nor rewritten. The controller continues to
flush the departing editor draft before selection and then loads the
destination draft through the existing selector.

Clearing the result removes all render-derived attempt UI in one state
transition:

- stdout and stderr;
- input transcript rows;
- visible runtime errors and their technical details;
- hidden-checking progress;
- normalized success or failure feedback;
- expected and actual output;
- failure codes, diagnostics, and first-pass XP messaging.

The runtime readiness message remains because it describes the Python engine,
not the previous attempt.

## Stale asynchronous events

The existing `RUN_FINISHED` reducer guard continues to reject a result whose
`levelId` is not the current level. Progress receives the same protection:
`RUN_PROGRESS` carries the active run's `levelId`, and the reducer accepts it
only for the current level while the runtime is running. The controller also
checks that the active run still belongs to the current level before
normalizing, dispatching, celebrating, or focusing feedback.

The existing navigation controls remain disabled while a run is active. No new
ability to navigate during execution is introduced.

## Test strategy

1. Add Chromium coverage at `1440 × 600` that proves the shell is bounded to the
   viewport, all three columns overflow vertically, wheel and keyboard scrolling
   one column leaves the other two and `window.scrollY` unchanged, and the
   header and footer remain visible.
2. Add Chromium assertions at tablet and mobile widths that the page remains
   document-scrollable and the three elements do not become independent outer
   scrollers.
3. Add reducer tests showing that a real level change clears result and
   progress while preserving destination draft and all progression/hint state;
   reselecting the current level does not clear; and stale progress/result
   actions for another level are ignored.
4. Add a Chromium controller integration test with a complete prior failed
   result. After selection, assert that output, errors, input transcript,
   progress, feedback, expected/actual values, and technical details disappear
   while the destination draft and persistent progression/hints remain.
5. Confirm every new assertion fails for the intended missing behavior before
   production edits, then rerun the focused unit and Chromium tests to green.

## Non-goals

Do not redesign tablet or mobile, change CodeMirror or console pane sizing,
alter curriculum content, erase learner progress, merge into another branch,
push, deploy, or publish.
