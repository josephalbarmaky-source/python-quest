# Beginner Bridges, Lesson Flow, and Blue-Green Theme

## Goal

Make Python Quest easier to enter without reducing its 100-mission depth. Add seven missing beginner concepts, simplify the first-pass explanation flow, and offer Code Decoder's slate-and-emerald visual direction as an optional theme.

## Curriculum design

The course remains exactly 100 missions. No mission IDs move, so saved progress, drafts, XP, and completion records do not need migration.

- Mission 7 teaches creating and updating a variable. This absorbs the former one-line reassignment exercise without losing the skill.
- Mission 8 becomes **Inspect and Convert Values**, introducing `type()` and `str()` together as two related tools: identify a value's kind, then make a text version.
- Mission 10 becomes **Change Letter Case**, introducing `.upper()` and `.lower()` together. The displaced multi-value f-string practice remains in Mission 12's checkpoint.
- Mission 15 becomes **Combine Comparisons**, introducing both `and` and `or` while retaining ordering comparisons. Equality remains in Mission 14 and branching begins in Mission 16.
- Mission 28 becomes **Change and Add List Items**, adding replacement by index before `.append()`. Index reading remains in Mission 27 and the list checkpoint remains in Mission 30.

Each changed mission keeps a small starter, deterministic expected behavior, concept-policy gating, a reference solution, and a meaningful near miss. Later missions continue to require the relevant earlier concepts through the existing progression policy.

## Lesson presentation

The lesson pane uses this first-pass sequence:

1. **Here's the idea** — a short, plain-language explanation.
2. **Tiny example** — one small code example, output, and one-sentence reading.
3. **Try it** — the learner's immediate task and success criteria.

Technical teaching points and the deeper reason remain available in a native, keyboard-operable `<details>` disclosure labeled **More detail**. Mission, reward, and hints remain visible. The content model is unchanged; only its learner-facing presentation and order change.

## Optional theme

Add a third persisted theme named **Blue-green**. It uses Code Decoder's actual visual ingredients—deep slate page and panels, slate borders, emerald active states, readable pale text, rose errors—through Python Quest's existing design tokens. Dark remains the default and Light remains available.

The new theme:

- uses no remote assets or new dependency;
- preserves semantic state colors, keyboard focus, reduced-motion behavior, and the existing layout;
- is selected through the current settings radio group and persisted by the existing settings store;
- does not change curriculum behavior or introduce an AI feature.

## Verification

- Unit tests prove the 100-level order and the new authored contracts.
- Real harness tests prove valid programs pass and near misses fail, including future-concept rejection before each unlock.
- UI tests prove lesson order, optional details, and accessible settings controls.
- Persistence/reducer tests prove the new theme round-trips and invalid values still repair safely.
- Full unit, lint, formatting, build, budgets, and exhaustive curriculum browser checks run before completion.
