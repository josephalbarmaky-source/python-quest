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
level does not erase its visible result, but it retains the existing reducer
behavior that may materialize a missing carry-forward project draft.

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

## Running navigation and stale asynchronous events

The existing Previous and Next controls show that level navigation is intended
to be unavailable while a run is active. This contract is applied consistently
to every route:

- Previous, Next, all unlocked trail nodes, and the mobile All levels trigger
  are disabled while the runtime is `running` or `stopping`;
- controller dispatch rejects a different-level `SELECT_LEVEL` while the
  runtime is `running` or `stopping`; and
- if a manual hash change requests another level during that period, the router
  restores the hash for the still-current level.

The controls and router become available again when the runtime returns to a
non-busy status. No new ability to navigate during execution is introduced,
and a rejected transition does not clear the current attempt.

`RUN_PROGRESS` and `RUN_FINISHED` require an explicit valid `levelId`; missing,
invalid, and non-current values are rejected. The controller dispatches the
active run level with progress and checks that the active run still belongs to
the current level before normalizing resolved or rejected results, dispatching,
celebrating, or focusing feedback. These guards also cover a current-level
change caused by a non-navigation state replacement, so a delayed callback
cannot restore output or move focus after the destination renders. The final
runtime state notification remains authoritative and reconciles the busy state
before navigation is re-enabled.

## Test strategy

1. Add Chromium coverage at `1440 × 600` that proves the shell is bounded to the
   viewport, all three columns overflow vertically, wheel and keyboard scrolling
   one column leaves the other two and `window.scrollY` unchanged, and the
   header and footer remain visible. Repeat the bounded-region and visible-focus
   checks with persisted large text.
2. Add Chromium assertions at tablet and mobile widths that the page remains
   document-scrollable and the three elements do not become independent outer
   scrollers.
3. Add reducer tests showing that a real level change clears result and
   progress while preserving destination draft and all progression/hint state;
   same-level project draft materialization does not clear the result; and
   missing, invalid, or stale progress/result actions are ignored.
4. Add a Chromium controller integration test with a complete prior failed
   result. After selection, assert that output, errors, input transcript,
   progress, feedback, expected/actual values, and technical details disappear
   while the destination draft and persistent progression/hints remain.
5. Add controller tests that delay progress, successful resolution, and
   rejection; replace the current level while the request is pending; and prove
   none of those callbacks repopulates or refocuses the destination. Add
   Chromium coverage that all public navigation routes stay on the current level
   while a run is held and re-enable after final runtime reconciliation.
6. Confirm every new assertion fails for the intended missing behavior before
   production edits, then rerun the focused unit and Chromium tests to green.

## Non-goals

Do not redesign tablet or mobile, change CodeMirror or console pane sizing,
alter curriculum content, erase learner progress, merge into another branch,
push, deploy, or publish.
