# Python Quest Beginner Usability Design

## Goal

Make Level 1 understandable and actionable for someone who has never coded,
without changing curriculum validation, runtime protocols, progression, or
persistence.

## Learner-facing language

- The console labels are “Your program’s output” and “Errors and helpful
  hints.” The corresponding accessible region names use the same plain
  language. Internal `stdout` and `stderr` fields remain unchanged.
- Level 1 teaches that `print()` tells Python to show something, matching quote
  marks identify the text to show, and the result appears as the program’s
  output.
- Every Level 1 field rendered by `lesson-view`—objective, What, Why, example
  explanation, challenge, constraints, and hints—avoids internal validation
  language such as “string literal,” “stdout,” “AST,” “source validation,”
  “argument,” and “executable statements.”
- Level 1’s validation metadata, starter code, expected output, rewards,
  feedback keys, and runtime rules do not change.

## Hint interaction

The visible Hints lesson section contains one clearly named “Reveal a hint”
button. A fresh lesson state with no persisted reveals contains no authored
hint. Activating the button dispatches the existing `HINT_REVEALED` action for
the next index, so one and only one additional authored hint appears. Reloading
restores all previously revealed hints from existing local persistence. The
button remains keyboard operable and restores focus after intermediate
reveals. Once all authored hints are visible, it becomes a disabled “All hints
revealed” control.

The old standalone workspace hint control is removed to avoid duplicate actions
and competing Hints areas. The reducer, controller action, persisted
`revealedHints` shape, and feedback-time hint action remain the source of truth.

## Responsive and motion behavior

The button uses the existing secondary-button styling and lives within the
responsive lesson column. It introduces no animation, so reduced-motion
behavior is unchanged. Existing overflow, touch-target, and responsive-order
coverage must remain green.

## Test strategy

1. Add focused unit assertions for the exact console labels and accessible
   names, Level 1 plain-language rendered content, an initially empty hint list,
   one-hint-per-activation behavior, and the exhausted disabled state.
2. Add focused Chromium coverage that verifies the beginner copy, accessible
   console regions, visible button name, keyboard focus, no pre-revealed hint,
   progressive reveals, and persistence after reload.
3. Confirm the assertions fail against the current baseline before production
   changes, then make the minimum implementation changes and rerun them.
4. Run the full unit suite, focused Chromium lesson/hints/accessibility suite,
   lint, format check, production build, build budgets, and `git diff --check`.

## Non-goals

Do not rewrite other levels, change validation or runtime protocol behavior,
merge into another branch, push, deploy, or publish.
