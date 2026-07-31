# Editor Position and Theme Design

## Goal

Make the learner's current typing position visible and let the learner switch the existing Trailcraft interface between dark and light themes without changing the product layout.

## Editor position

Add a dedicated editor mount and a compact status strip immediately after it. The strip displays the primary caret location using familiar one-based coordinates: `Ln 1, Col 1`. `createEditor` owns coordinate calculation because CodeMirror is the source of truth and reports `{ line, column }` through an `onPositionChange` callback. Line is `state.doc.lineAt(state.selection.main.head).number`; column is the zero-based document offset from that line's start plus one. The initial position is reported after creation, and updates occur for selection and document changes. The app shell owns the mount and visible status element, guaranteeing that the strip stays below CodeMirror and does not compete with Run or Reset controls.

The status element is ordinary visible text with an accessible label and no `role=status`, `aria-live`, or other live-region semantics, avoiding noisy screen-reader announcements on every arrow key press. CodeMirror's existing keyboard behavior, indentation, bracket pairing, Tab, and Ctrl+M contracts remain unchanged.

## Theme setting

Add a `theme` field to the existing settings object with locked values `dark` and `light`; `dark` remains the default so existing learners see no surprise on upgrade. The Settings dialog gains a Theme radio group. A choice dispatches through the existing `SETTINGS_CHANGED` action, applies immediately through the public `selectRootAttributes` contract and a `data-theme` attribute on the root and document element, and persists in the existing local progress record. `selectRootAttributes` preserves the raw stored motion value (`system`, `full`, or `reduced`) so the existing CSS media query continues responding when the operating-system preference changes; `selectEffectiveMotion` remains available for one-time imperative animation decisions. Missing or invalid stored theme values repair to `dark` without changing the storage schema or discarding progress.

The current dark Trailcraft palette remains the selected visual direction. Light mode overrides shared semantic color tokens only, retaining the same red accents, typography, spacing, three-column layout, component shapes, and interaction behavior. Accent foregrounds are separated from the global ink token so red buttons stay readable in light mode, and every theme-relevant hard-coded color moves behind semantic variables, including editor syntax/gutters/selections, errors, Portfolio code, dialog surfaces/backdrops, and celebration accents. CodeMirror colors use these shared variables so it changes with the rest of the page without reconstructing the editor.

Both themes target WCAG 2.2 AA: at least 4.5:1 for normal text, labels, syntax text, gutters, error text, and selected normal text against its selection background; at least 3:1 for large text, control boundaries, focus indicators, and visually distinguishing the selection background from the surrounding editor surface. Disabled controls remain visually identifiable at 3:1 even though inactive controls are exempt. Automated axe coverage and focused computed-style assertions cover the Settings dialog, editor, status strip, controls, focus styles, selection token, feedback, Portfolio code, and secondary dialog surfaces in both themes.

## Testing

- Unit tests prove initial and updated one-based cursor positions from real CodeMirror state.
- Shell/controller tests prove the dedicated mount and non-live status strip are present and wired to editor selection changes.
- Reducer and persistence tests prove valid themes are accepted, invalid themes repair safely, legacy settings gain the dark default, and root attributes preserve raw `data-motion="system"` while adding the theme.
- Browser tests prove Settings exposes Light and Dark, applies each immediately, persists Light across reload, and meets the stated contrast/axe checks for editor and page surfaces in both themes.
- Existing unit, browser, lint, formatting, build, budget, and diff checks remain the completion gate.
