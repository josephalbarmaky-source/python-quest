# Beginner Bridges, Lesson Flow, and Blue-Green Theme Plan

> Execute test-first. Preserve 100 stable mission IDs and all existing progression behavior.

## 1. Lock the curriculum contract with failing tests

- Extend curriculum tests for Missions 7, 8, 10, 15, and 28.
- Add concept-policy tests for `type()`, `str()`, `.upper()`, `.lower()`, `and`, `or`, and indexed list assignment.
- Update real reference-solution and near-miss fixtures only after the tests demonstrate the missing behavior.

## 2. Implement the curriculum bridges

- Add concept profiles and safe harness support for boolean operators and indexed list assignment.
- Author the five affected lessons, starters, expected results, validations, reference solutions, and near misses.
- Update the learner-content source document and regenerate its checked-in overlay.
- Preserve the 100-level catalog and later checkpoint depth.

## 3. Reframe the lesson pane test-first

- Change renderer tests to require the new visible order and the optional `More detail` disclosure.
- Update the safe DOM renderer and narrowly scoped lesson styles.
- Preserve mission, reward, hints, code examples, criteria, and accessibility semantics.

## 4. Add the optional theme test-first

- Add failing tests for allowed values, persistence repair, reducer behavior, dialog controls, and applied document state.
- Add the `decoder` value, Blue-green radio control, and scoped token override.
- Verify readable contrast for core text, controls, focus, success, and errors.

## 5. Verify and commit

- Run targeted tests after each phase.
- Run the full unit suite, lint, format check, production build, bundle budgets, exhaustive real-Pyodide curriculum checks, and `git diff --check`.
- Review the complete diff for accidental mechanics, validation, AI, or course-length changes.
- Commit only the scoped implementation locally; do not push or deploy.
