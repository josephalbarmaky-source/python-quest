# Python Quest Zero-Experience Curriculum Design

**Date:** 2026-07-29  
**Baseline:** `3cc45f5ad82108ecef0d4cfca02f01affec9001d`  
**Status:** Design for local implementation  
**Scope:** Complete beginner-language, prerequisite, checkpoint, schema/UI, and
persistence remediation. Python execution safety and grading rigor remain in
scope and must not be weakened.

## 1. Outcome

Python Quest will become a 15-unit, 89-level course for a learner with no prior
coding experience.

- Units 1-9, 11, 13, and 14 contain five focused lessons and one checkpoint.
- Unit 10 contains six focused file lessons and one checkpoint.
- Unit 12 contains four focused selective-import lessons and one checkpoint.
- Unit 15 contains four cumulative project stages and one final checkpoint.
- Every teaching unit groups a coherent family of ideas.
- Every ordinary level introduces one small concept or one bounded application.
- Every unit ends with a practical integration mission using only previously
  taught syntax.
- All learner-facing prose uses ordinary language. Internal grading vocabulary
  remains available to developers but is never rendered as lesson guidance.
- Existing version-1 progress is migrated to the nearest demonstrated concept
  boundary in the new sequence. Completed cumulative project stages retain
  their passing source and lineage.

The final course is 39 levels longer than the baseline. The added levels are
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

### B. Expand to 15 units and 89 levels — selected

This keeps every concept family coherent, gives files their required safe-open
prerequisite, splits module import forms, and separates class construction from
methods/state. It provides 74 focused teaching/project lessons and retains the
existing four-stage final project shape. It adds application levels only where
a syntax lesson needs a follow-up before integration.

### C. Expand beyond 15 units and roughly 96 levels

This would split inseparable safe patterns such as `with open(...) as ...:` into
non-working fragments or add more application-only practice. It offers more
repetition but no clearer prerequisite boundary.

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

## 5. Exact 15-unit, 89-level sequence

Internal concept IDs are shown for design and tests. They are not learner-facing.
“Application” means no new syntax unlock; the mission deepens already explained
ideas.

### Unit 1 — First Commands (levels 1-6)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 1 | Show Your First Text | `C_PRINT`, `C_STRING_LITERAL`; code instruction, `print`, call parentheses, matching quotes |
| 2 | Read a Small Script | `C_COMMENT`; comments with `#`, one instruction per line, top-to-bottom execution |
| 3 | Print a Number | `C_INTEGER_LITERAL`; numeric values are not quoted |
| 4 | Add and Subtract | `C_ADD_SUB`; `+`, `-`, expression result |
| 5 | Multiply and Group | `C_MULT_DIV_GROUP`; `*`, `/`, precedence, grouping parentheses |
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
| 14 | Ask Whether Values Match | `C_EQUALITY`; `==`, `!=`, booleans |
| 15 | Compare Size and Boundaries | `C_ORDERING`; `<`, `<=`, `>`, `>=` and boundary meaning |
| 16 | Choose Between Two Paths | `C_IF_ELSE`; `if`, `else`, colon, indentation |
| 17 | Choose Among Three Paths | `C_ELIF`; `elif` and first-matching-branch behavior |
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
| 35 | Visit Dictionary Key-Value Pairs | `C_TUPLE_UNPACK`, `C_DICT_ITEMS`; `.items()` and two-name unpacking |
| 36 | Checkpoint: Explorer Record | Integrate dictionary creation, lookup, update, and both iteration forms |

`C_TUPLE_UNPACK` and `C_DICT_ITEMS` unlock together because `.items()` produces
two-value pairs and the lesson teaches unpacking that pair as one bounded
dictionary operation. `C_TUPLE_LITERAL` remains locked until the general tuple
creation lesson.

### Unit 7 — More Collection Shapes (levels 37-42)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 37 | Pack and Unpack a Tuple | `C_TUPLE_LITERAL`; fixed ordered values, parentheses, positional unpacking |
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

### Unit 10 — Text Files (levels 55-61)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 55 | Open a File Safely | `C_WITH_OPEN`; virtual file and the inseparable safe header `with open("name", "w") as file:` |
| 56 | Write Text to an Open File | `C_FILE_WRITE`; dot, `.write(...)`, text argument |
| 57 | Put Lines in a Text File | `C_NEWLINE_ESCAPE`; `\n` and predictable text layout |
| 58 | Read a Whole File | `C_FILE_READ`; read mode and `.read()` result |
| 59 | Read a File One Line at a Time | `C_FILE_ITERATION`; direct file iteration and line variable |
| 60 | Remove Line Endings with strip() | `C_STRIP`; method result before conversion/use |
| 61 | Checkpoint: Score Log | Integrate safe open, write, newline layout, read, iteration, and stripping |

The Level 55 header is one indivisible safe file-opening operation. The lesson
explains `with`, `open`, filename quotes, the comma, mode `"w"`, `as`, the file
name, the colon, and indentation separately. It does not expose `.write()` until
Level 56.

### Unit 11 — Math and Random Tools (levels 62-67)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 62 | Import a Module | `C_IMPORT_MODULE`; module, `import math`, and making a toolbox available |
| 63 | Call math.sqrt() | `C_MATH_SQRT`; module dot access and square-root result |
| 64 | Round Up with math.ceil() | `C_MATH_CEIL`; upward rounding |
| 65 | Reset a Random Sequence | `C_RANDOM_SEED`; `import random`, `.seed(...)`, repeatability |
| 66 | Choose a Random Whole Number | `C_RANDOM_RANDINT`; inclusive lower/upper bounds |
| 67 | Checkpoint: Expedition Planner | Integrate import, `sqrt`, `ceil`, seeded choice, and `randint` |

### Unit 12 — Selective Imports (levels 68-72)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 68 | Import One Tool | `C_IMPORT_FROM_MEAN`; the single import form `from statistics import mean` |
| 69 | Give an Imported Tool a Short Name | `C_IMPORT_ALIAS`; `as` and using the alias |
| 70 | Combine Module Results in a Function | parameter-driven `mean` plus `math.ceil` composition |
| 71 | Choose a Repeatable List Item | seeded index, `randint(0, len(values) - 1)`, and list lookup |
| 72 | Checkpoint: Mission Forecast | Integrate selective import, alias, composition, seeded index, and returned tuple |

### Unit 13 — Classes and Objects (levels 73-78)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 73 | Define a Class | `C_CLASS_DEF`; `class`, class name, colon, indented class body |
| 74 | Make an Object from a Class | `C_CLASS_INSTANTIATION`; class call and instance variable |
| 75 | Run Setup with __init__ | `C_INIT`, `C_SELF`; automatic constructor call and the current object |
| 76 | Store Data on an Object | `C_PUBLIC_ATTRIBUTE`; constructor parameter and `self.name = name` |
| 77 | Read Data from an Object | dot access and per-instance data |
| 78 | Checkpoint: Explorer Card Class | Integrate class, instance, constructor, `self`, and attributes |

`__init__` and `self` unlock together because Python requires the constructor's
first parameter to receive the new object. Attribute assignment is withheld
until the next level.

### Unit 14 — Methods and State (levels 79-84)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 79 | Give an Object a Method | `C_INSTANCE_METHOD`; method definition, `self`, and method call |
| 80 | Give a Method More Information | method parameters and call arguments after `self` |
| 81 | Return Data from a Method | attribute-backed return value instead of printing inside |
| 82 | Change an Object's State | `C_ATTRIBUTE_AUG_ASSIGN`; update an attribute and observe it later |
| 83 | Keep Objects Independent | two instances retain separate state |
| 84 | Checkpoint: Quest Pack Class | Integrate method calls, parameters, returns, updates, and independent state |

### Unit 15 — Final Expedition (levels 85-89)

| Level | Title | New concept or bounded application |
| --- | --- | --- |
| 85 | Project: Parse Quantities | safe boundary function for positive whole-number text |
| 86 | Project: Build QuestPack | class-owned inventory and update/total methods |
| 87 | Project: Load Entries | tuple unpacking, parser reuse, guarded model updates |
| 88 | Project: Save a Report | deterministic file report and derived day count |
| 89 | Final Checkpoint: Quest Pack Tracker | orchestrate parser, model, loader, reporter, and returned report |

The four project stages retain the baseline cumulative carry-forward shape.
Level 89 introduces no syntax and tests five responsibilities: parse, model,
load, report, and orchestration.

### 5.1 Canonical internal concept unlock map

Levels absent from this table are bounded applications, checkpoints, or project
stages and unlock no syntax.

| Level | Concept IDs unlocked |
| ---: | --- |
| 1 | `C_PRINT`, `C_STRING_LITERAL` |
| 2 | `C_COMMENT` |
| 3 | `C_INTEGER_LITERAL` |
| 4 | `C_ADD_SUB` |
| 5 | `C_MULT_DIV_GROUP` |
| 7 | `C_NAME`, `C_ASSIGNMENT` |
| 9 | `C_F_STRING` |
| 11 | `C_INPUT` |
| 13 | `C_INT_CONVERSION` |
| 14 | `C_EQUALITY` |
| 15 | `C_ORDERING` |
| 16 | `C_IF_ELSE` |
| 17 | `C_ELIF` |
| 19 | `C_NAME_AUG_ASSIGN` |
| 20 | `C_WHILE_LOOP` |
| 21 | `C_FOR_LOOP`, `C_RANGE_ONE_ARGUMENT` |
| 22 | `C_RANGE_MULTI_ARGUMENT` |
| 25 | `C_LIST_LITERAL` |
| 26 | `C_LEN` |
| 27 | `C_LIST_INDEX` |
| 28 | `C_LIST_APPEND` |
| 31 | `C_DICT_LITERAL` |
| 32 | `C_DICT_LOOKUP` |
| 33 | `C_DICT_UPDATE` |
| 34 | `C_DICT_ITERATION` |
| 35 | `C_TUPLE_UNPACK`, `C_DICT_ITEMS` |
| 37 | `C_TUPLE_LITERAL` |
| 38 | `C_SET_LITERAL` |
| 39 | `C_MEMBERSHIP` |
| 43 | `C_FUNCTION`, `C_NO_ARGUMENT_CALL` |
| 44 | `C_FUNCTION_PARAMETERS` |
| 45 | `C_POSITIONAL_ARGUMENTS` |
| 46 | `C_RETURN` |
| 47 | `C_DEFAULT_PARAMETERS` |
| 50 | `C_TRY_EXCEPT`, `C_ZERO_DIVISION_ERROR` |
| 51 | `C_VALUE_ERROR` |
| 55 | `C_WITH_OPEN` |
| 56 | `C_FILE_WRITE` |
| 57 | `C_NEWLINE_ESCAPE` |
| 58 | `C_FILE_READ` |
| 59 | `C_FILE_ITERATION` |
| 60 | `C_STRIP` |
| 62 | `C_IMPORT_MODULE` |
| 63 | `C_MATH_SQRT` |
| 64 | `C_MATH_CEIL` |
| 65 | `C_RANDOM_SEED` |
| 66 | `C_RANDOM_RANDINT` |
| 68 | `C_IMPORT_FROM_MEAN` |
| 69 | `C_IMPORT_ALIAS` |
| 73 | `C_CLASS_DEF` |
| 74 | `C_CLASS_INSTANTIATION` |
| 75 | `C_INIT`, `C_SELF` |
| 76 | `C_PUBLIC_ATTRIBUTE` |
| 79 | `C_INSTANCE_METHOD` |
| 82 | `C_ATTRIBUTE_AUG_ASSIGN` |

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
| L54 Safe Score | implement `safe_average(total_text, count_text)` and return a number or `"invalid"` | targeted `try`/`except`; `ZeroDivisionError`; `ValueError`; safe conversion; early guard return |
| L61 Score Log | write valid score lines, read them line by line, and return their total | safe `with open`; `.write`; `\n`; read/iteration; `.strip()` |
| L67 Expedition Planner | return `(sqrt_distance, trips, die_roll)` from distance, capacity, and seed | module import; `math.sqrt`; `math.ceil`; `random.seed`; `random.randint` |
| L72 Mission Forecast | return a rounded average and repeatably selected list value | selective import; alias; function composition; seeded valid index; tuple return |
| L78 Explorer Card Class | construct an explorer and print two stored fields | class definition; instantiation; `__init__`; `self`; public attributes |
| L84 Quest Pack Class | build two independent inventories and query their totals | instance method; method parameter; method return; state update; independent instances |
| L89 Quest Pack Tracker | produce and return the final report from mixed entries | parser; model; loader; reporter; orchestration/call order |

### 6.1 Exact checkpoint cases

Developer-only matcher names are intentionally omitted here; the implementation
plan maps each structural intent to the existing declarative matcher vocabulary.

| Checkpoint | Required learner outcome | Visible case | Hidden cases | Near-miss intents |
| --- | --- | --- | --- | --- |
| L6 | Print `Camp supply plan`, then values `12`, `12`, and `20`; calculate with `8 + 4`, `15 - 3`, and `(2 + 3) * 4` rather than answer literals. | no input → four exact lines | none; source structure proves all three calculations and grouping | answer literals; wrong line order; missing grouping/multiplication |
| L12 | Read one name; store `role = "navigator"` and `camp = "Pine"`; print `NAME is the navigator at Pine` with one f-string. | `Mira` → `Mira is the navigator at Pine` | `Ada`, `Bo` with matching lines | hard-coded Mira; concatenation instead of f-string; missing stored value |
| L18 | Read name and age; convert age; assign apprentice below 13, scout from 13 through 17, explorer from 18; print `NAME: RANK`. | `Mia`, `9` → `Mia: apprentice` | ages 13, 17, 18, and 40 with varied names | boundary error; independent `if` blocks; hard-coded visible name |
| L24 | Read positive `stop`; count down to 1 with `while`; sum 1 through stop with `for` and a shaped range; print `Total: SUM`. | `4` → `4\n3\n2\n1\nTotal: 10` | `1`, `5` | missing while update; literal total; wrong range stop |
| L30 | Start with `["rope", "water"]`; read one item, append it, print first/last/count, then every item. | `map` → exact six-line manifest | `torch`, `compass` | manual repeated output; hard-coded last item; append result assigned |
| L36 | Read name and numeric visit bonus; make `{"name": name, "visits": 1}`; update visits; count fields by direct key iteration; print both pairs with `.items()`. | `Mira`, `3` → `Fields: 2\nname: Mira\nvisits: 4` | bonus `0`, different names, bonus `6` | literal output; no dynamic update; only one dictionary iteration form |
| L42 | Read two coordinates, two tags, and a query; create/unpack a coordinate tuple, create a tag set, and print coordinate total, unique count, and membership result. | `3,4,map,map,map` → `Coordinate total: 7\nUnique tags: 1\nContains map: True` | distinct tags/query absent; negative coordinate | list instead of tuple/set; literal counts; equality chain instead of membership |
| L48 | Implement `analyze(steps, target=5)` returning `(sum, count_at_or_above_target)`; visible code prints both tuple items. | `[3,7,5]` → `15\n2` | `([],5)`, `([10,1,10],10)`, `([2,3],3)` | return inside loop; fixed target; print instead of return |
| L54 | Implement `safe_average(total_text, count_text)`; convert both in a `try` targeting `ValueError`, reject negative totals early, divide in a `try` targeting `ZeroDivisionError`, return number or `"invalid"`. | `"12","3"` → `4.0` | invalid total; invalid count; zero count; negative total | broad except; division outside protected block; file/output side effect |
| L61 | Implement `store_scores(texts, filename="scores.txt")`; safely convert nonnegative values, ignore invalid entries, write one number plus `\n` per line, read line by line with `.strip()`, and return total. | `["4","bad","7"]` → return `11`, file `4\n7\n` | empty list; custom filename; negatives/zero; several valid lines | writes invalid text; returns before read; hard-coded filename |
| L67 | Implement `plan(distance, capacity, seed)` returning `(math.sqrt(distance), math.ceil(distance / capacity), random.randint(1, 6))` after seeding. | `(16,6,4)` → `(4.0,3,2)` | `(81,9,1)`, `(25,8,9)` against trusted values | literal tuple; seed outside function; manual square root/rounding |
| L72 | Import `mean` as `average`; implement `forecast(values, seed)` returning `(math.ceil(average(values)), repeatably selected list value)` using a valid seeded index. | `([2,5,9],4)` → `6\n2` | `([1,1,8],2)`, `([4,6],9)` | missing alias; direct visible value; random value used as item instead of index |
| L78 | Define `Explorer(name, level)`; `__init__` stores both public attributes; visible code creates Mira/3 and prints both. | output `Mira\n3` | construct Ada/1 and Sol/8; verify independent attributes | class attributes instead of instance attributes; ignores parameters; no constructor |
| L84 | Define `QuestPack` with per-instance inventory, `add(item, quantity)`, and `total()`; repeated items accumulate and instances stay independent. | water 2 + rope 1 + water 3 → `5\n6` | empty pack; repeated item; two packs with different values | shared class dictionary; overwrite instead of add; fixed total |
| L89 | `main(entries, filename)` creates a pack, calls loader, calls reporter, reads/strips report, and returns it without rewriting helpers. | mixed valid/invalid/duplicate entries produce exact report and file | alternate entries/filename; empty-valid set; call-order instrumentation | bypass helper; hard-coded report; wrong call order |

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
- Coarse baseline concepts are split at actual symbol first use:
  `C_ADD_SUB`/`C_MULT_DIV_GROUP`, `C_EQUALITY`/`C_ORDERING`,
  `C_IF_ELSE`/`C_ELIF`, `C_TUPLE_UNPACK`/`C_TUPLE_LITERAL`,
  `C_WITH_OPEN`/`C_FILE_WRITE`/`C_FILE_READ`/`C_FILE_ITERATION`,
  `C_IMPORT_MODULE`/individual module calls/selective import/alias,
  `C_CLASS_DEF`/`C_CLASS_INSTANTIATION`/constructor/attribute/method/state.
- A feature-level policy layer covers distinctions that share an AST node
  (for example `if` versus an `elif` chain and tuple unpack targets versus
  tuple literals). A future feature fails as `future_concept`, just like a
  future node or call does today.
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
first-use test tokenizes every example, starter, appended scaffold, challenge,
symbol table, hint, and feedback entry. It asserts that no tracked keyword,
operator, delimiter role, call form, or feature predicate appears before its
unlock/explanation level. This test is independent of the broader AST concept
profile, so shared-node distinctions cannot escape it.

## 8. UI and accessibility

- `lesson-view` renders `successCriteria`, never `constraints`.
- Symbol/meaning pairs use a semantic definition list.
- Checkpoint tools and success criteria use lists with visible headings.
- Existing Reveal a hint behavior remains.
- Existing approved learner-facing console section labels remain.
- Python error type and traceback move under the existing collapsed “Technical
  details” disclosure. The visible console sentence is plain language; specific
  friendly guidance remains in the feedback card.
- Unit selectors and trail maps derive 15 units from curriculum structure
  metadata instead of hard-coded loops.
- Status and progress derive `89` from a shared constant.
- Keyboard navigation, focus restoration, reduced motion, responsive behavior,
  and accessible names are preserved and retested.
- No desktop scroll-state or console-reset behavior is changed.

## 9. Central structure metadata

Add `src/curriculum/structure.js` as the single source for:

- 15 unit IDs, titles, slugs, level ranges, checkpoint IDs, and badge IDs;
- `TOTAL_UNITS = 15`;
- `TOTAL_LEVELS = 89`;
- checkpoint/final/project kind rules;
- reward rules;
- lookup helpers used by schema, curriculum index, trail map, persistence,
  routing, selectors, grading, and tests.

This replaces every behavioral hard-code of 10 units or 50 levels. CSS
percentages, timing values, and unrelated numeric literals are unaffected.

### 9.1 Canonical units, checkpoints, and badges

| Unit | Unit slug | Title | Levels | Checkpoint | Badge ID/name |
| ---: | --- | --- | --- | ---: | --- |
| 1 | `first-commands` | First Commands | 1-6 | 6 | `First Signal` |
| 2 | `names-and-messages` | Names and Messages | 7-12 | 12 | `Message Maker` |
| 3 | `decisions` | Decisions | 13-18 | 18 | `Path Chooser` |
| 4 | `repetition` | Repetition | 19-24 | 24 | `Loop Ranger` |
| 5 | `lists` | Lists | 25-30 | 30 | `List Keeper` |
| 6 | `dictionaries` | Dictionaries | 31-36 | 36 | `Dictionary Decoder` |
| 7 | `collection-shapes` | More Collection Shapes | 37-42 | 42 | `Collection Cartographer` |
| 8 | `functions` | Functions | 43-48 | 48 | `Function Smith` |
| 9 | `errors-and-safe-values` | Errors and Safe Values | 49-54 | 54 | `Safe Scripter` |
| 10 | `text-files` | Text Files | 55-61 | 61 | `File Keeper` |
| 11 | `math-and-random` | Math and Random Tools | 62-67 | 67 | `Module Scout` |
| 12 | `selective-imports` | Selective Imports | 68-72 | 72 | `Import Navigator` |
| 13 | `classes-and-objects` | Classes and Objects | 73-78 | 78 | `Object Starter` |
| 14 | `methods-and-state` | Methods and State | 79-84 | 84 | `Object Builder` |
| 15 | `final-expedition` | Final Expedition | 85-89 | 89 | `Python Trailblazer` |

Badge strings above are canonical IDs and learner names; there is no separate
unstated identifier.

### 9.2 Canonical level slugs

| IDs | Slugs in order |
| --- | --- |
| 1-6 | `show-your-first-text`, `read-a-small-script`, `print-a-number`, `add-and-subtract`, `multiply-and-group`, `camp-supply-sign` |
| 7-12 | `give-a-value-a-name`, `reuse-and-change-a-variable`, `place-one-value-in-text`, `build-a-message-from-two-values`, `ask-for-text`, `welcome-card` |
| 13-18 | `turn-number-text-into-a-number`, `ask-whether-values-match`, `compare-size-and-boundaries`, `choose-between-two-paths`, `choose-among-three-paths`, `trail-gate` |
| 19-24 | `update-a-number-in-place`, `repeat-while-true`, `visit-a-number-sequence`, `shape-a-range`, `keep-a-running-total`, `expedition-counter` |
| 25-30 | `make-a-list`, `count-list-items`, `pick-an-item-by-position`, `add-an-item`, `visit-every-list-item`, `supply-manifest` |
| 31-36 | `label-values-in-a-dictionary`, `look-up-a-dictionary-value`, `change-a-dictionary-value`, `visit-dictionary-keys`, `visit-dictionary-pairs`, `explorer-record` |
| 37-42 | `pack-and-unpack-a-tuple`, `keep-unique-values-in-a-set`, `ask-whether-a-collection-contains-a-value`, `membership-across-collections`, `choose-a-collection`, `route-tags` |
| 43-48 | `define-and-call-a-function`, `receive-a-parameter`, `supply-function-arguments`, `return-a-result`, `provide-a-default-argument`, `route-analyzer` |
| 49-54 | `read-an-error-message`, `catch-division-by-zero`, `catch-number-conversion-errors`, `build-a-safe-converter`, `stop-early-for-invalid-data`, `safe-score` |
| 55-61 | `open-a-file-safely`, `write-text-to-an-open-file`, `put-lines-in-a-text-file`, `read-a-whole-file`, `read-a-file-line-by-line`, `remove-line-endings`, `score-log` |
| 62-67 | `import-a-module`, `call-math-sqrt`, `round-up-with-math-ceil`, `reset-a-random-sequence`, `choose-a-random-whole-number`, `expedition-planner` |
| 68-72 | `import-one-tool`, `name-an-imported-tool`, `combine-module-results`, `choose-a-repeatable-list-item`, `mission-forecast` |
| 73-78 | `define-a-class`, `make-an-object`, `run-setup-with-init`, `store-data-on-an-object`, `read-data-from-an-object`, `explorer-card-class` |
| 79-84 | `give-an-object-a-method`, `give-a-method-more-information`, `return-data-from-a-method`, `change-an-objects-state`, `keep-objects-independent`, `quest-pack-class` |
| 85-89 | `project-parse-quantities`, `project-build-quest-pack`, `project-load-entries`, `project-save-a-report`, `final-quest-pack-tracker` |

## 10. Persistence, IDs, URLs, XP, and migration

### 10.1 Schema version

Progress schema version increases from 1 to 2. The storage key remains
`teaching-myself:python-quest:v1` so existing local data is found and migrated
in place.

### 10.2 Old-to-new semantic mapping

The version-1 completion prefix maps as follows:

| Old | New | Old | New | Old | New | Old | New | Old | New |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 11 | 20 | 21 | 32 | 31 | 50 | 41 | 74 |
| 2 | 5 | 12 | 21 | 22 | 34 | 32 | 52 | 42 | 77 |
| 3 | 5 | 13 | 22 | 23 | 35 | 33 | 53 | 43 | 77 |
| 4 | 5 | 14 | 23 | 24 | 35 | 34 | 53 | 44 | 77 |
| 5 | 10 | 15 | 24 | 25 | 42 | 35 | 61 | 45 | 84 |
| 6 | 11 | 16 | 26 | 26 | 43 | 36 | 63 | 46 | 85 |
| 7 | 11 | 17 | 27 | 27 | 45 | 37 | 64 | 47 | 86 |
| 8 | 11 | 18 | 28 | 28 | 46 | 38 | 66 | 48 | 87 |
| 9 | 11 | 19 | 29 | 29 | 47 | 39 | 66 | 49 | 88 |
| 10 | 18 | 20 | 30 | 30 | 48 | 40 | 72 | 50 | 89 |

These are conservative prefix endpoints, not direct record renames. A prefix
never crosses a new checkpoint unless a completed old checkpoint integrated
the concepts on both sides:

- old 5 covers new L6 but not new L12;
- old 10 covers new L12 and L18;
- old 25 covers new L36 and L42;
- old 35 covers new L54 and L61;
- old 40 covers new L67 and L72;
- old 45 covers new L78 and L84.

For a contiguous old completion prefix ending at old level `N`, migration:

1. finds the mapped new endpoint;
2. creates a contiguous new completion prefix through that endpoint;
3. marks each synthesized record as `migrationCredit` with a deterministic
   `sourceLevelId`;
4. chooses the smallest completed old level whose endpoint covers the new
   level; if several old levels share an endpoint, the greatest old ID supplies
   the stored historical code and all colliding source IDs are recorded;
5. never treats historical non-project code as a currently validated reference
   solution;
6. unlocks the next new level, capped at 89.

This treats completion of a compressed old lesson as evidence for the smaller
concepts into which it was split. It does not unlock a new concept beyond the
mapped old lesson and it does not invent checkpoint evidence.

Migration-credit records unlock progression but are distinguishable from a
verified pass. Replaying a credited level successfully upgrades it to a normal
completion. Ordinary passing source from colliding old records is not all
retained because the application has no history UI and does not use it for
reset; project source is preserved exactly as described below.

### 10.3 Project lineage

Old project levels map exactly:

- 46 → 85
- 47 → 86
- 48 → 87
- 49 → 88
- 50 → 89

Their passing code, revision, snapshots, carry-forward base IDs, and compatible
drafts are renumbered rather than synthesized. This preserves cumulative
project work.

Ordinary in-progress drafts are preserved only when their old level has one
direct semantic destination and that destination is unlocked. Otherwise the
new level uses its authored starter; the old persisted JSON is not destroyed
until the migrated state is successfully saved. Attempts and revealed hints
are mapped only to direct semantic destinations.

### 10.4 URLs

Routes remain `#level=N`, now bounded by 89. Numeric bookmarks contain no schema
version, so an old copied bookmark may point to a different new lesson number.
Persisted in-app current location is migrated semantically; external old hashes
cannot be distinguished and are canonicalized under the new sequence.

### 10.5 XP and badges

- ordinary lesson/project: 10 XP
- unit checkpoints 1-14: 30 XP
- final checkpoint: 50 XP
- 15 badges, one per checkpoint
- maximum fresh-course XP: `74 × 10 + 14 × 30 + 50 = 1,210 XP`

Migration-credit records award 0 XP and no badge. Each old verified completion
contributes its repaired old `xpAwarded` exactly once to the new endpoint record;
collisions sum those awards and retain the source ID list. Old badge IDs map to
the furthest equivalent new checkpoint badge: 5→First Signal, 10→Path Chooser,
15→Loop Ranger, 20→List Keeper, 25→Collection Cartographer, 30→Function Smith,
35→File Keeper, 40→Import Navigator, 45→Object Builder, and 50→Python
Trailblazer. Thus migration preserves the old earned XP total and ten earned
badge milestones. A later verified replay of a migration-credit checkpoint
awards its current reward and badge once.

## 11. Test strategy and required evidence

All behavior changes follow red-green-refactor.

### Schema and curriculum

- structure metadata, exact 15/89 totals, contiguous IDs, unit ranges, kinds,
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
- corrupted-state repair under 89 levels;
- 15-unit map and selector;
- 89-level progress and routing bounds;
- beginner lesson symbol rendering;
- “What your code needs to do” rendering and absence of `Constraints`;
- Level 9 f-string anatomy and before/after example;
- collapsed technical errors with friendly visible copy;
- keyboard, focus, zoom, reduced-motion, and axe checks.

### Real Pyodide curriculum checks

- all 89 examples produce their authored results;
- all 89 starters fail without unlocking;
- all 89 reference solutions pass all visible/hidden cases;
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
