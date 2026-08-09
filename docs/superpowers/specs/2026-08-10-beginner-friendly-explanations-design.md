# Beginner-Friendly Explanations Design

## Goal

Make Trailcraft's learner explanations easier for a complete beginner to enter without changing the 100-mission sequence, Python behavior, validation, challenge requirements, accessibility, or course depth.

## Evidence

The supplied Code Decoder comparison shows that its strongest teaching pattern is a short concrete picture before terminology: `print()` is a megaphone, a variable is a labeled box, and a function is a saved recipe. Trailcraft already provides more accurate examples, progressive hints, checkpoints, and real execution, but several explanations begin with a term or a dense rule list before giving the learner a mental model.

The audit of all 100 Trailcraft `lesson.what` openings and example explanations found four bounded issue types:

1. **Term before meaning:** f-string, accumulator, traceback, and orchestration appear before a plain explanation.
2. **Dense first pass:** branching, `range()`, file opening, and class setup present several syntax rules in one paragraph.
3. **Misleading or discouraging wording:** modules are described as “hidden by default to keep things fast”; sets “destroy” duplicates and are “the fastest”; errors “crash” or programs “explode.”
4. **Generic examples:** four example explanations merely say that the example shows the expected result.

## Design

- Edit only the learner-content source in `docs/curriculum/python-quest-revised-beginner-curriculum.md`, then regenerate `src/curriculum/v2/revised-learner-content.js` through the existing generator.
- Keep the first sentence short and concrete. Add a metaphor only where it maps cleanly to the concept: megaphone (`print()`), labeled box (variable), backpack (list), labeled card (dictionary), recipe (function), clue (error), toolbox (module), blueprint (class), and assembly line (pipeline).
- Put the precise Python term immediately after the plain explanation, so friendliness does not replace correctness.
- Preserve code examples, expected output, objectives, challenges, starters, success criteria, hints, validation records, progression, rewards, and accessibility behavior.
- Replace generic example explanations with a sentence that traces the example's actual data or control flow.

## Audited Change Set

- Metaphor/plain-first openings: Missions 1, 7, 9, 25, 31, 43, 49, 62, 73, and 99.
- Dense or technical openings: Missions 16, 20–23, 27, 37–38, 50, 55, 65, 75, 89–90, 94, and 100.
- Generic example explanations: Missions 52, 61, 71, and 72.

All other mission text remains unchanged because the audit found it already begins plainly enough or because a rewrite would be preference rather than a clear beginner benefit.

## Verification

- Existing source-generation parity and validation-immutability tests will prove that the generated catalog matches its authored source and that validators did not change.
- No exact-string copy test will be added: learner prose is reviewed as content, while tests protect its schema, source parity, example independence, and behavioral contracts.
- The complete unit suite, lint, format check, production build, budget check, curriculum browser suite, offline check, and diff review remain the acceptance gate.
