# Python Quest Zero-Experience Curriculum Design

**Date:** 2026-07-29  
**Baseline:** `3cc45f5ad82108ecef0d4cfca02f01affec9001d`  
**Status:** Design for local implementation  
**Scope:** Complete beginner-language, prerequisite, checkpoint, schema/UI, and
persistence remediation. Python execution safety and grading rigor remain in
scope and must not be weakened.

## 1. Outcome

Python Quest will become a 13-unit, 77-level course for a learner with no prior
coding experience.

- Units 1-12 each contain five focused lessons and one checkpoint.
- Unit 13 contains four cumulative project stages and one final checkpoint.
- Every teaching unit groups a coherent family of ideas.
- Every ordinary level introduces one small concept or one bounded application.
- Every unit ends with a practical integration mission using only previously
  taught syntax.
- All learner-facing prose uses ordinary language. Internal grading vocabulary
  remains available to developers but is never rendered as lesson guidance.
- Existing version-1 progress is migrated to the nearest demonstrated concept
  boundary in the new sequence. Completed cumulative project stages retain
  their passing source and lineage.

The final course is 27 levels longer than the baseline. The added levels are
required to separate compressed concepts, explain first-use punctuation, and
provide genuine unit-end assessments. No level exists only to reach a round
count.

## 2. Evidence from the baseline audit

### 2.1 Learner-rendered field inventory

The following text reaches the learner in the baseline:

| Source | Learner-visible content |
| --- | --- |
| `src/app/controller.js` | onboarding text, unit/level status, total progress, runtime status, reset and carry-forward dialog copy |
| `src/ui/lesson-view.js` | level number/title, kind, objective, `lesson.what`, `lesson.why`, example code, example result, example explanation, challenge brief, every `challenge.constraints` item, reward, and revealed hints |
| `src/ui/trail-map.js` | unit labels, level labels, lock/completion state, checkpoint labels |
| `src/ui/feedback-view.js` | success/failure messages, expected/actual output labels, hint controls, XP copy |
| `src/ui/console-view.js` | input transcript, program output, Python error type/message, traceback summary, hidden-case progress copy |
| `src/ui/celebration.js` | badge and unit-completion copy |
| `src/grading/feedback.js` | generic Python error explanations, policy/failure explanations, and authored level feedback |
| Curriculum records | titles, objectives, lesson prose, examples, challenge briefs, constraints, starter comments, hints, feedback, success copy, XP, and badge names |

The following fields are developer/internal and must not be rendered:

- `permittedThroughLevel`
- `introducedConcepts`
- `challenge.validationId`
- `challenge.visibleCaseId`
- `challenge.constraints` after this redesign
- validation policies, source matchers, setup operations, cases, assertions,
  visibility, and trusted references
- runtime protocol and harness failure codes

### 2.2 Internal language currently exposed

Forty-nine of the 50 baseline levels render `challenge.constraints` authored as
developer summaries. Examples include:

- `JoinedStr`, `Name node`, `Mult`, `Gt`, `Eq`, `ClassDef`, `FunctionDef`,
  `ImportFrom`, `With`, `For`, `Try`, and `Return`
- `AST operators`, `source validation`, `canonical ... relationship`, `visible
  stdout`, `hidden direct calls`, `trusted reference`, and `test harness`
- instructions such as “require,” “reject,” “disallowed,” “call assertion,” and
  “exact bytes”

Level 4 is the clearest failure: its lesson names an f-string, but its visible
checklist says a `JoinedStr` must contain two names. That description is useful
to the grader and meaningless to a new learner.

### 2.3 Prerequisite compression

The baseline has 51 internal concept records but only 34 syntax-unlock levels.
Several ordinary lessons introduce multiple independent ideas at once:

| Baseline level | Compressed first uses |
| --- | --- |
| 1 | code instruction, `print`, call parentheses, quotes, and text |
| 2 | integers, expressions, `+`, `*`, precedence, and grouping parentheses |
| 3 | names, variables, assignment, and `=` |
| 4 | `f`, quoted f-string text, `{}`, and variable substitution |
| 8 | booleans plus two comparison operators |
| 9 | `if`, `elif`, `else`, colons, indentation, and branch order |
| 11 | `while`, changing conditions, and `-=` |
| 12 | `for`, loop variables, `in`, and `range(stop)` |
| 16 | list literals, brackets, commas, and `len()` |
| 21 | dictionary literals, key-value pairs, colons, and lookup brackets |
| 22 | dictionary update and direct dictionary iteration |
| 23 | tuple literals, unpacking, and `.items()` pairs |
| 24 | set literals, uniqueness, and `in` |
| 26 | `def`, function bodies, calls, and `pass` |
| 27 | parameters and positional arguments |
| 31 | `try`, `except`, and `ZeroDivisionError` |
| 33 | `with`, `open`, mode strings, `as`, a file variable, and `.write()` |
| 34 | file reading, file iteration, `.strip()`, conversion, and accumulation |
| 36 | modules, `import`, attribute access, and `math.sqrt()` |
| 38 | `random`, `.seed()`, `.randint()`, and repeatability |
| 39 | `from`, `import`, `as`, aliases, and `mean()` |
| 41 | classes and instance creation |
| 42 | `__init__`, `self`, parameters, attributes, and constructor calls |

Application ideas are also used before being explicitly taught. Comments appear
in the first starter without an explanation of `#`; multi-line execution,
reassignment, accumulator placement, early returns, and choosing a collection
shape are assumed rather than taught.

### 2.4 Baseline checkpoint audit

The baseline correctly places a checkpoint every fifth level, but the visible
missions often disclose grader implementation details. Some checkpoints test
the whole unit well; others depend on concepts introduced together only one
level earlier. The final unit is a genuine cumulative project, while ordinary
checkpoints need clearer tool boundaries, plain success criteria, and explicit
near-miss density.

### 2.5 Baseline verification

At the required commit:

- `npm run test:unit`: 226 tests pass.
- `npm run test:curriculum`: all five real-Pyodide curriculum suites pass.
- `npm test` is a pre-existing tooling defect: Vitest also collects the
  Playwright files and reports 10 collection failures. The explicit unit and
  browser commands are authoritative until the script is corrected.

## 3. Approaches considered

### A. Reword the existing 50 levels

This is the smallest code diff, but it cannot satisfy the prerequisite rule.
The compressed first uses would remain, and several checkpoints would continue
to assess concepts that received only one crowded lesson.

### B. Expand to 13 units and 77 levels — selected

This keeps every concept family coherent, provides 60 focused teaching lessons
before the final project, and retains the existing four-stage project shape.
It adds application levels only where a syntax lesson needs a follow-up before
integration.

### C. Expand to 15 units and roughly 86 levels

This would split files, exceptions, and classes even further. It offers more
practice but adds several application-only missions that are not necessary once
the explicit symbol explanations, examples, hints, and checkpoints are fixed.

Approach B is the minimum sequence that resolves every identified prerequisite
jump without creating filler.

## 4. Curriculum contract

Every level record keeps the internal fields needed by grading and adds explicit
learner/internal separation.

### 4.1 Learner-facing fields

- `title`
- `objective`
- `lesson.what`: one new idea in ordinary language
- `lesson.symbols`: ordered `{ code, meaning }` entries explaining every new
  keyword, punctuation mark, or code fragment before or at first use
- `lesson.example.code`
- `lesson.example.stdout`
- `lesson.example.explanation`: a line-by-line connection between code and
  result, not the baseline generic sentence
- `lesson.why`
- `challenge.brief`
- `challenge.allowedTools`: required for checkpoints and the final; empty for
  ordinary lessons unless a bounded choice is useful
- `challenge.successCriteria`: plain-language checklist rendered under “What
  your code needs to do”
- `challenge.starter.code` and `challenge.starter.append`, including comments
- `challenge.hints`: exactly three progressive hints
- `challenge.feedback`
- `challenge.success`
- reward XP and badge name

### 4.2 Internal-only fields

- `permittedThroughLevel`
- `introducedConcepts`
- `challenge.constraints`: developer summaries may remain for test diagnostics
  but are never rendered
- validation IDs and visible-case IDs
- complete validation records and runtime protocol details

The schema rejects a level without both `constraints` and `successCriteria`.
This preserves the current developer summary while making the learner contract
independent.

### 4.3 Lesson rendering

The lesson order becomes:

1. Mission
2. New idea
3. Code pieces in this lesson
4. Worked example
5. What the example shows
6. Why it matters
7. Your mission
8. Tools you can use (checkpoint/final only)
9. What your code needs to do
10. Reward
11. Progressive hints

`Constraints` is removed from the learner UI. No internal field is used as a
fallback for missing learner content.

### 4.4 Checkpoint behavior

A checkpoint:

- introduces no syntax concept;
- states a practical outcome;
- lists allowed previously learned tools without prescribing solution order;
- tests about five recent ideas together;
- has exactly one visible case and at least two hidden cases when input or
  callable behavior can vary;
- has at least three curated near misses;
- uses plain feedback and success criteria;
- remains subject to source-structure checks and the closed concept policy.

Static-output checkpoints may omit hidden cases only when structural matchers
prove the required computation. The reason remains developer-only.

## 5. Exact 13-unit, 77-level sequence

Internal concept IDs are shown for design and tests. They are not learner-facing.
“Application” means no new syntax unlock; the mission deepens already explained
ideas.

### Unit 1 — First Commands (levels 1-6)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 1 | Show Your First Text | `C_PRINT`, `C_STRING_LITERAL`; code instruction, `print`, call parentheses, matching quotes |
| 2 | Read a Small Script | comments with `#`, one instruction per line, top-to-bottom execution |
| 3 | Print a Number | `C_INTEGER_LITERAL`; numeric values are not quoted |
| 4 | Add and Subtract | `C_ARITHMETIC`; `+`, `-`, expression result |
| 5 | Multiply and Group | `*`, `/`, precedence, grouping parentheses |
| 6 | Checkpoint: Camp Supply Sign | Integrate the five lesson outcomes |

### Unit 2 — Names and Messages (levels 7-12)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 7 | Give a Value a Name | `C_NAME`, `C_ASSIGNMENT`; variable, `=`, left/right sides |
| 8 | Reuse and Change a Variable | read a stored value and reassign the same name |
| 9 | Place One Value in Text | `C_F_STRING`; `f`, quotes, `{}`, and the variable inside braces |
| 10 | Build a Message from Two Values | multiple substitutions and surrounding text |
| 11 | Ask for Text | `C_INPUT`; empty call parentheses and returned text |
| 12 | Checkpoint: Welcome Card | Integrate assignment, reuse, f-strings, and input |

Level 9 explicitly contrasts:

```python
name = "Ari"
print("Guide: name")
```

which shows `Guide: name`, with:

```python
name = "Ari"
print(f"Guide: {name}")
```

which shows `Guide: Ari`. Its checklist separately names the `f`, surrounding
quotes, opening and closing braces, and `name` inside the braces.

### Unit 3 — Decisions (levels 13-18)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 13 | Turn Number Text into a Number | `C_INT_CONVERSION`; `int(...)` around input text |
| 14 | Ask Whether Values Match | `C_COMPARISON`; `==`, `!=`, booleans |
| 15 | Compare Size and Boundaries | `<`, `<=`, `>`, `>=` and boundary meaning |
| 16 | Choose Between Two Paths | `C_CONDITIONAL`; `if`, `else`, colon, indentation |
| 17 | Choose Among Three Paths | `elif` and first-matching-branch behavior |
| 18 | Checkpoint: Trail Gate | Integrate conversion, comparisons, and branching |

### Unit 4 — Repetition (levels 19-24)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 19 | Update a Number in Place | `C_NAME_AUG_ASSIGN`; `+=` and `-=` |
| 20 | Repeat While Something Is True | `C_WHILE_LOOP`; condition, indented body, eventual stop |
| 21 | Visit a Number Sequence | `C_FOR_LOOP`, `C_RANGE_ONE_ARGUMENT`; `for`, `in`, loop name, `range(stop)` |
| 22 | Choose Where a Range Starts and Steps | `C_RANGE_MULTI_ARGUMENT`; commas and start/stop/step |
| 23 | Keep a Running Total | accumulator start, update inside loop, use after loop |
| 24 | Checkpoint: Expedition Counter | Integrate both loop forms, range control, and accumulation |

### Unit 5 — Lists (levels 25-30)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 25 | Make a List | `C_LIST_LITERAL`; square brackets, commas, order |
| 26 | Count List Items | `C_LEN`; collection argument and returned number |
| 27 | Pick an Item by Position | `C_LIST_INDEX`; index brackets, zero, and `-1` |
| 28 | Add an Item | `C_LIST_APPEND`; dot, method call, mutation |
| 29 | Visit Every List Item | direct list iteration and loop variable |
| 30 | Checkpoint: Supply Manifest | Integrate creation, count, index, append, and iteration |

### Unit 6 — Dictionaries (levels 31-36)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 31 | Label Values in a Dictionary | `C_DICT_LITERAL`; braces, key/value colon, commas |
| 32 | Look Up a Dictionary Value | `C_DICT_LOOKUP`; quoted key in brackets |
| 33 | Change a Dictionary Value | `C_DICT_UPDATE`; assignment through a key |
| 34 | Visit Dictionary Keys | `C_DICT_ITERATION`; direct key iteration and lookup |
| 35 | Visit Dictionary Key-Value Pairs | `C_TUPLE`, `C_DICT_ITEMS`; `.items()` and two-name unpacking |
| 36 | Checkpoint: Explorer Record | Integrate dictionary creation, lookup, update, and both iteration forms |

`C_TUPLE` and `C_DICT_ITEMS` unlock together because `.items()` produces
two-value pairs and the lesson teaches unpacking that pair as one bounded
dictionary operation. General tuple creation receives its own follow-up level.

### Unit 7 — More Collection Shapes (levels 37-42)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 37 | Pack and Unpack a Tuple | fixed ordered values, parentheses, positional unpacking |
| 38 | Keep Unique Values in a Set | `C_SET_LITERAL`; uniqueness and brace syntax without key/value colons |
| 39 | Ask Whether a Collection Contains a Value | `C_MEMBERSHIP`; `in`, `not in`, boolean result |
| 40 | Use Membership with Different Collections | membership meaning for list, set, and dictionary keys |
| 41 | Choose a Collection for the Job | select list/dictionary/tuple/set by data shape |
| 42 | Checkpoint: Route Tags | Integrate tuple unpacking, sets, membership, and collection choice |

### Unit 8 — Functions (levels 43-48)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 43 | Define and Call a Function | `C_FUNCTION`, `C_NO_ARGUMENT_CALL`; `def`, name, parentheses, colon, body, call |
| 44 | Receive a Value with a Parameter | `C_FUNCTION_PARAMETERS`; parameter as a local name |
| 45 | Supply Arguments to a Function | `C_POSITIONAL_ARGUMENTS`; argument-to-parameter order |
| 46 | Return a Result | `C_RETURN`; caller receives a value |
| 47 | Provide a Default Argument | `C_DEFAULT_PARAMETERS`; default in heading and override |
| 48 | Checkpoint: Route Analyzer | Integrate definition, parameters, arguments, return, and default |

`C_PASS` is removed from the course and policy. Starters remain syntactically
valid with real placeholder statements, so the learner never has to understand
an otherwise unnecessary scaffold keyword.

### Unit 9 — Errors and Safe Values (levels 49-54)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 49 | Read an Error Message | identify the line and friendly explanation, then repair a misspelled name |
| 50 | Catch Division by Zero | `C_TRY_EXCEPT`, `C_ZERO_DIVISION_ERROR`; protected block and targeted fallback |
| 51 | Catch Number Conversion Errors | `C_VALUE_ERROR`; failed `int(...)` conversion |
| 52 | Build a Safe Converter | conversion helper returning a dependable fallback |
| 53 | Stop Early for Invalid Data | guard condition and early return before later work |
| 54 | Checkpoint: Safe Score | Integrate targeted handling, conversion, fallback, and guard return |

### Unit 10 — Text Files (levels 55-60)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 55 | Write Text to a File | `C_WITH_OPEN_WRITE`; virtual file, `with`, `open`, mode, `as`, colon, indentation, `.write()` |
| 56 | Put Lines in a Text File | `\n` newline escape and predictable text layout |
| 57 | Read a Whole File | `C_FILE_READ`; read mode and `.read()` result |
| 58 | Read a File One Line at a Time | direct file iteration and line variable |
| 59 | Remove Line Endings with strip() | `C_STRIP`; method result before conversion/use |
| 60 | Checkpoint: Score Log | Integrate write, line layout, read, iteration, and stripping |

The Level 55 explanation is longer than other symbol lists because the `with
open(...) as ...:` header is one safety-oriented operation. Every part is
explained before the learner edits the body.

### Unit 11 — Modules (levels 61-66)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 61 | Import and Use math | `C_MATH_SQRT`; module, `import`, dot access, `sqrt(...)` |
| 62 | Round Up with math.ceil() | `C_MATH_CEIL`; upward rounding |
| 63 | Make Repeatable Random Choices | `C_RANDOM`; seed, bounds, `randint(...)`, repeatability |
| 64 | Import One Tool Under a Short Name | `C_STATISTICS_MEAN`; `from`, `import`, `as`, alias |
| 65 | Combine Modules in a Function | compose module calls while keeping data in parameters/returns |
| 66 | Checkpoint: Mission Forecast | Integrate math, repeatable random choice, selective import, and return |

### Unit 12 — Classes and Objects (levels 67-72)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 67 | Define a Class and Make an Object | `C_CLASS`; `class`, class body, constructor call, instance |
| 68 | Set Up Each Object with __init__ | `C_INIT`, `C_SELF`, `C_PUBLIC_ATTRIBUTE`; initialization as one bounded object setup |
| 69 | Read Data from an Object | dot access and per-instance data |
| 70 | Give an Object a Method | `C_INSTANCE_METHOD`; method, `self`, call |
| 71 | Change an Object's State | `C_ATTRIBUTE_AUG_ASSIGN`; state update and later observation |
| 72 | Checkpoint: Quest Pack Class | Integrate construction, attributes, methods, dictionary state, and updates |

`__init__`, `self`, and the first public attribute unlock together because the
constructor only becomes meaningful when it stores constructor data on the
specific object. The lesson's symbol table explains each part separately.

### Unit 13 — Final Expedition (levels 73-77)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 73 | Project: Parse Quantities | safe boundary function for positive whole-number text |
| 74 | Project: Build QuestPack | class-owned inventory and update/total methods |
| 75 | Project: Load Entries | tuple unpacking, parser reuse, guarded model updates |
| 76 | Project: Save a Report | deterministic file report and derived day count |
| 77 | Final Checkpoint: Quest Pack Tracker | orchestrate parser, model, loader, reporter, and returned report |

The four project stages retain the baseline cumulative carry-forward shape.
Level 77 introduces no syntax and tests five responsibilities: parse, model,
load, report, and orchestration.

## 6. Checkpoint coverage matrix

| Unit checkpoint | Practical mission | Recent ideas tested |
| --- | --- | --- |
| L6 Camp Supply Sign | calculate and print a three-line supply sign | text in quotes; multiple lines/comment reading; numbers; addition/subtraction; multiplication/grouping |
| L12 Welcome Card | ask for a name and print a stored, formatted welcome card | assignment; reuse/reassignment; `f`/quotes/braces; two substitutions; `input()` text |
| L18 Trail Gate | classify a supplied age into a named trail access result | `int(input())`; equality; ordering/boundaries; `if`/`else`; `elif` chain |
| L24 Expedition Counter | count down, visit a shaped range, and report a total | `+=`/`-=`; `while`; `for`/`range(stop)`; start/stop/step; accumulator |
| L30 Supply Manifest | add a supplied item and print a summary plus every item | list literal; `len`; indexes; `.append`; direct iteration |
| L36 Explorer Record | update and print a labelled profile | dictionary literal; lookup; update; key iteration; `.items()` pair unpacking |
| L42 Route Tags | organize coordinates and tags, then answer membership questions | tuple unpack; set uniqueness; `in`/`not in`; collection-specific membership; collection choice |
| L48 Route Analyzer | implement a reusable list analyzer | define/call; parameter; arguments; return; default |
| L54 Safe Score | convert text, reject invalid/negative values, and return a result | error reading; targeted zero-division pattern; `ValueError`; safe converter; early guard return |
| L60 Score Log | validate scores, write predictable lines, read them, and total them | `with open`/write; `\n`; whole-file read; line iteration; `.strip()` |
| L66 Mission Forecast | return a rounded average and repeatable selected value | import/dot access; `sqrt`/math use; `ceil`; seeded `randint`; selective import/alias |
| L72 Quest Pack Class | build a class-backed inventory with update and total methods | class/instance; `__init__`/`self`; attribute access; instance method; state update |
| L77 Quest Pack Tracker | produce and return the final report from mixed entries | parser; model; loader; reporter; orchestration/call order |

## 7. Validation and safety design

The Python worker, virtual filesystem, time/output limits, protocol validation,
and closed concept policy remain unchanged in principle.

- Every level still has a declarative validation record.
- Every reference solution must pass the source policy, visible case, and all
  hidden cases in real Pyodide.
- Every starter must fail safely and must not unlock progress.
- Every level has at least one curated near miss. Checkpoints and the final have
  at least three.
- New split lessons get focused structural matchers so typing a final literal
  cannot bypass the intended concept.
- Existing validators are remapped only when their learner task remains
  semantically identical; their assertions and hidden cases stay intact.
- Checkpoints retain or strengthen hidden cases and source relationships.
- The policy unlock table moves concepts to the revised first-use levels.
- `C_PASS` is removed; all other capability denials remain.

An automated learner-language audit traverses every learner-facing narrative
field plus starter comments and global UI copy. It rejects:

- `AST`, “abstract syntax tree,” `JoinedStr`, `FormattedValue`, `BinOp`,
  `ClassDef`, `FunctionDef`, `ImportFrom`, `AugAssign`, “Name node,” and other
  node-type language;
- `stdout`, `stderr`, “source validation,” “validation schema,” “matcher,”
  “harness,” “namespace,” “visible case,” “hidden case/test,” “trusted
  reference,” and “exact-call schema”;
- developer directives such as “require a node” or “reject this call” in a
  learner checklist.

The audit does not ban useful Python terms after they are explicitly introduced
(`ValueError`, `__init__`, parameter, method, module, and so on). A separate
first-use test asserts that examples, starters, and missions never use a tracked
syntax concept before its unlock/explanation level.

## 8. UI and accessibility

- `lesson-view` renders `successCriteria`, never `constraints`.
- Symbol/meaning pairs use a semantic definition list.
- Checkpoint tools and success criteria use lists with visible headings.
- Existing Reveal a hint behavior remains.
- Existing approved learner-facing console section labels remain.
- Python error type and traceback move under the existing collapsed “Technical
  details” disclosure. The visible console sentence is plain language; specific
  friendly guidance remains in the feedback card.
- Unit selectors and trail maps derive 13 units from curriculum structure
  metadata instead of hard-coded loops.
- Status and progress derive `77` from a shared constant.
- Keyboard navigation, focus restoration, reduced motion, responsive behavior,
  and accessible names are preserved and retested.
- No desktop scroll-state or console-reset behavior is changed.

## 9. Central structure metadata

Add `src/curriculum/structure.js` as the single source for:

- 13 unit IDs, titles, slugs, level ranges, checkpoint IDs, and badge IDs;
- `TOTAL_UNITS = 13`;
- `TOTAL_LEVELS = 77`;
- checkpoint/final/project kind rules;
- reward rules;
- lookup helpers used by schema, curriculum index, trail map, persistence,
  routing, selectors, grading, and tests.

This replaces every behavioral hard-code of 10 units or 50 levels. CSS
percentages, timing values, and unrelated numeric literals are unaffected.

## 10. Persistence, IDs, URLs, XP, and migration

### 10.1 Schema version

Progress schema version increases from 1 to 2. The storage key remains
`teaching-myself:python-quest:v1` so existing local data is found and migrated
in place.

### 10.2 Old-to-new semantic mapping

The version-1 completion prefix maps as follows:

| Old | New | Old | New | Old | New | Old | New | Old | New |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 11 | 20 | 21 | 32 | 31 | 50 | 41 | 67 |
| 2 | 5 | 12 | 21 | 22 | 34 | 32 | 51 | 42 | 69 |
| 3 | 8 | 13 | 22 | 23 | 35 | 33 | 55 | 43 | 70 |
| 4 | 10 | 14 | 23 | 24 | 39 | 34 | 59 | 44 | 71 |
| 5 | 10 | 15 | 24 | 25 | 42 | 35 | 60 | 45 | 72 |
| 6 | 11 | 16 | 26 | 26 | 43 | 36 | 61 | 46 | 73 |
| 7 | 13 | 17 | 27 | 27 | 45 | 37 | 62 | 47 | 74 |
| 8 | 15 | 18 | 28 | 28 | 46 | 38 | 63 | 48 | 75 |
| 9 | 17 | 19 | 29 | 29 | 47 | 39 | 64 | 49 | 76 |
| 10 | 18 | 20 | 30 | 30 | 48 | 40 | 66 | 50 | 77 |

For a contiguous old completion prefix ending at old level `N`, migration:

1. finds the mapped new endpoint;
2. creates a contiguous new completion prefix through that endpoint;
3. uses the nearest source old completion as provenance for newly split levels;
4. preserves the exact passing code on directly mapped levels;
5. marks synthesized split-level history with a harmless historical comment;
6. recomputes XP and badges from the new curriculum;
7. unlocks the next new level, capped at 77.

This treats completion of a compressed old lesson as evidence for the smaller
concepts into which it was split. It does not unlock a new concept beyond the
mapped old lesson.

### 10.3 Project lineage

Old project levels map exactly:

- 46 → 73
- 47 → 74
- 48 → 75
- 49 → 76
- 50 → 77

Their passing code, revision, snapshots, carry-forward base IDs, and compatible
drafts are renumbered rather than synthesized. This preserves cumulative
project work.

Ordinary in-progress drafts are preserved only when their old level has one
direct semantic destination and that destination is unlocked. Otherwise the
new level uses its authored starter; the old persisted JSON is not destroyed
until the migrated state is successfully saved. Attempts and revealed hints
are mapped only to direct semantic destinations.

### 10.4 URLs

Routes remain `#level=N`, now bounded by 77. Numeric bookmarks contain no schema
version, so an old copied bookmark may point to a different new lesson number.
Persisted in-app current location is migrated semantically; external old hashes
cannot be distinguished and are canonicalized under the new sequence.

### 10.5 XP and badges

- ordinary lesson/project: 10 XP
- unit checkpoints 1-12: 30 XP
- final checkpoint: 50 XP
- 13 badges, one per checkpoint

Migrated XP and badges are recomputed from migrated completions, never trusted
from stored totals.

## 11. Test strategy and required evidence

All behavior changes follow red-green-refactor.

### Schema and curriculum

- structure metadata, exact 13/77 totals, contiguous IDs, unit ranges, kinds,
  rewards, and badges;
- required `lesson.symbols`, `successCriteria`, and checkpoint `allowedTools`;
- internal constraints retained and not rendered;
- forbidden-jargon traversal of every learner field and global UI copy;
- first-use concept ordering;
- exact checkpoint IDs and coverage declarations;
- all records deeply frozen and JSON-safe.

### Persistence, state, routing, and UI

- version-1 to version-2 completion mapping at early, checkpoint, late, partial,
  and complete states;
- exact project snapshot/draft lineage migration;
- corrupted-state repair under 77 levels;
- 13-unit map and selector;
- 77-level progress and routing bounds;
- beginner lesson symbol rendering;
- “What your code needs to do” rendering and absence of `Constraints`;
- Level 9 f-string anatomy and before/after example;
- collapsed technical errors with friendly visible copy;
- keyboard, focus, zoom, reduced-motion, and axe checks.

### Real Pyodide curriculum checks

- all 77 examples produce their authored results;
- all 77 starters fail without unlocking;
- all 77 reference solutions pass all visible/hidden cases;
- every near miss fails for the intended non-policy/runtime reason;
- at least one near miss per ordinary level and three per checkpoint/final;
- cumulative project carry-forward remains deterministic.

### Full verification

- focused unit tests after each TDD slice;
- full unit suite;
- focused curriculum and browser suites;
- full Chromium browser suite and configured cross-browser suite;
- accessibility suite;
- lint;
- formatting check;
- production build;
- build budgets;
- offline preview;
- `git diff --check`;
- clean worktree and reviewed commits.

## 12. Independent review gates

Before implementation:

1. an independent spec reviewer checks this document against the user
   requirements, prerequisite logic, exact map, checkpoint matrix, migration,
   and safety;
2. an independent plan reviewer checks the implementation plan for complete
   file coverage, TDD order, exact commands, migration fixtures, and browser
   evidence.

After implementation:

1. a pedagogy/content reviewer audits every learner field and progression;
2. a spec-compliance reviewer checks every requirement;
3. a code-quality reviewer checks architecture, migrations, safety, and tests;
4. fresh verification runs after all review fixes.

No merge, push, deployment, or publication is part of this work.
