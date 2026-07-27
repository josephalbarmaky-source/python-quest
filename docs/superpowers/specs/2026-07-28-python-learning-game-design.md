# Teaching Myself: Python Quest - Authoritative Product and Technical Design

**Status:** Approved architecture, implementation-ready specification
**Date:** 2026-07-28
**Repository:** `/Users/tnt/teaching-myself`
**Replaces:** The earlier draft specification and prototype created outside the repository
**Product name:** Python Quest
**Delivery:** Local single-page web application using Pyodide in the browser

## 1. Product definition

Python Quest is a private, local learning game for a person who has never programmed before. It teaches Python through 50 sequential levels. Every level explains one focused idea in plain language, gives a different worked example, and ends with a small coding challenge. The learner edits Python, runs it in the browser, sees its output or error, and advances only after both visible and hidden checks pass.

The game should feel like a compact expedition rather than a classroom portal. Its visual metaphor is a field journal and trail map. The learner always sees the current destination, the concept being practiced, what the program produced, and the next useful action. There are no streaks, lives, timers, leaderboards, penalties, or currencies to manage.

### 1.1 Audience

- A complete beginner who may not know what code, a variable, or an error is.
- A self-directed learner using a current desktop or mobile browser.
- A learner who benefits from short explanations, concrete output, forgiving retries, and honest hints.

### 1.2 Required outcome

After completing level 50, the learner can read and write small Python scripts using:

- `print()`, literals, expressions, variables, strings, numbers, and f-strings;
- `input()`, conversions, comparisons, booleans, and branching;
- `while`, `for`, `range()`, and accumulators;
- lists, dictionaries, tuples, and sets;
- functions, parameters, defaults, and return values;
- targeted exceptions and constrained text-file reading and writing;
- standard-library imports using `math`, `random`, and `statistics`;
- classes, instances, attributes, methods, and mutable object state;
- decomposition of a small project into parsing, data-model, processing, file-report, and orchestration functions.

### 1.3 Success criteria

- Exactly 50 level records exist, with contiguous IDs 1 through 50.
- Levels 5, 10, 15, 20, 25, 30, 35, 40, 45, and 50 are checkpoints.
- A locked level cannot be selected through normal UI, routing, reducer, or repaired-storage flows. Deliberate developer-tools tampering is outside the local learner threat model.
- A level passes only when its source-policy checks, visible run, and hidden behavior checks all pass.
- All 50 reference solutions pass; curated near-miss submissions fail for the intended reason.
- Progress, drafts, attempts, hint reveals, XP, badges, settings, and final-project snapshots survive reload.
- Learner code runs off the main thread and cannot freeze the interface indefinitely.
- Learner code has no host-filesystem access and receives only a fresh, quota-limited virtual workspace.
- Accidental network, JavaScript bridge, package-install, dynamic-code, and path-traversal attempts are rejected.
- The app remains readable and drafts remain editable if the Python runtime cannot load.
- Core flows work with keyboard only, at 200% zoom, with reduced motion, and from a 360 px viewport upward.

### 1.4 Non-goals

- Accounts, cloud sync, telemetry, social features, teacher dashboards, certificates, payments, or remote code execution.
- Competitive scoring, attempt penalties, hint penalties, daily streaks, or time pressure.
- Arbitrary third-party packages, package installation, graphical Python libraries, notebooks, or a general-purpose IDE.
- A hostile multi-tenant code-execution service. The controls in this document protect a local beginner workflow and the app's responsiveness; they are defense in depth, not a claim that restricted Python `exec` is a mathematically secure sandbox.
- Perfect source-code secrecy for hidden tests. A static client is inspectable in developer tools; "hidden" means not displayed during normal play.
- Native host-file access or persistent learner-created files outside the browser runtime.

## 2. Locked product decisions

### 2.1 Architecture

- Vanilla JavaScript ES modules, HTML, and CSS built with Vite.
- CodeMirror 6 configured for Python as the embedded editor.
- Pyodide `314.0.3`, pinned exactly and copied from the npm package into the production build. There is no runtime CDN dependency.
- Pyodide runs in a module-type dedicated Web Worker.
- Curriculum and validation are declarative JavaScript data split into ten unit files.
- Vitest covers pure logic and curriculum contracts; Playwright covers the real browser, Pyodide, accessibility, persistence, responsive layouts, and failure recovery.
- `localStorage` is the source of persisted learner state. The app keeps an in-memory fallback if storage is unavailable.
- The app must be served over local HTTP with `npm run dev` or `npm run preview`; opening `index.html` through `file://` is unsupported.

### 2.2 Why self-host Pyodide

The app must still run after internet access is removed once dependencies are installed. Pyodide's official bundler guidance supports copying its runtime into a Vite build. The build includes only the core runtime and Python standard library needed by this course; it does not copy third-party wheels. This also allows a same-origin Content Security Policy and avoids a learner-code network path needed only for runtime startup.

`vite-plugin-static-copy` copies exactly `pyodide.mjs`, `pyodide.asm.mjs`, `pyodide.asm.wasm`, `python_stdlib.zip`, and `pyodide-lock.json` from `pyodide@314.0.3` to `dist/assets/pyodide/`. Development serves the same files at `/assets/pyodide/`. The main thread computes `indexURL` as `new URL(import.meta.env.BASE_URL + "assets/pyodide/", location.origin).href` and passes it in the Worker `init` message. No wheel is copied or loaded.

### 2.3 Checkpoint interpretation

Each five-level unit contains four focused lessons followed by a synthesis checkpoint. The checkpoint tests the four new concepts from that unit plus selected prerequisite concepts. This is the only internally coherent interpretation for level 5, where five earlier levels do not exist. Later checkpoints may also reuse the previous checkpoint's skills, but must primarily assess the current unit.

### 2.4 Challenge integrity

- Worked examples never solve the challenge verbatim.
- Starter code establishes context but never already passes.
- A fixed-output challenge also requires relevant source structure so a literal `print()` cannot bypass the learning objective.
- Dynamic challenges use at least one visible and two hidden cases whenever the concept permits.
- Advanced syntax not yet taught is rejected by the cumulative concept guard with a coaching message.
- Hints do not reduce XP and attempts are unlimited.

## 3. Learning and pacing model

### 3.1 Lesson anatomy

Every level renders the same predictable sequence:

1. **Mission:** one sentence describing the concrete result.
2. **What it is:** two short sentences with no unexplained jargon.
3. **Why it matters:** one practical sentence.
4. **Worked example:** code, expected output, and one sentence connecting them.
5. **Challenge:** a single outcome, explicit constraints, visible test data, and exact output when applicable.
6. **Editor:** non-passing starter code with comments that identify the learner's next action.
7. **Run result:** input transcript, stdout, stderr, and plain-language feedback.
8. **Hints:** up to three progressively more specific hints.
9. **Advance:** a gated action enabled only after pass.

Copy limits:

- "What" is at most 55 words.
- "Why" is at most 30 words.
- A regular lesson example is at most 8 nonblank lines. Checkpoint and project examples may use up to 14; the final example may use up to 16.
- A regular starter is at most 14 nonblank lines.
- A checkpoint starter may be up to 24 nonblank lines.
- A final-project stage may exceed this only because it carries forward previously completed code.

### 3.2 Permitted-concept rule

Each level may use every concept introduced in earlier levels plus the current level's new concept. When an entry below says "L1-L12", it means the exact cumulative concept set introduced by those levels. Checkpoints introduce no new Python syntax.

The source analyzer categorizes Python AST nodes and selected calls into concept IDs. A construct whose unlock level is later than the current level fails with:

> That tool appears later on the trail. Solve this mission with the ideas unlocked so far.

Comments and string contents are never token-scanned, so words such as "for" inside prose do not trigger a false rejection.

Globally disallowed learner capabilities are listed in section 9 and remain disallowed even after level 50.

The concept guard is closed by default: any learner-authored syntax, builtin, method, or import not listed below is rejected. Context-only AST nodes such as `Load`, `Store`, operator marker nodes, and the top-level `Module` container inherit the unlock level of the construct that contains them.

| Unlock | Newly allowed learner-authored constructs |
|---|---|
| L1 | String constants, expression statements, comments, `print(value)` |
| L2 | Integer constants, unary `+`/`-`, binary `+`, `-`, `*`, `/`, parentheses |
| L3 | Simple names and `name = value` assignment |
| L4 | F-strings (`JoinedStr` and `FormattedValue`) |
| L6 | `input()` |
| L7 | `int(value)` |
| L8 | `==`, `!=`, `<`, `<=`, `>`, `>=`; booleans produced by comparisons |
| L9 | `if`/`else`; `elif` represented as an `If` nested in the parent's `orelse` |
| L11 | `while`; `+=` and `-=` |
| L12 | `for`; one-argument `range(stop)` |
| L13 | Two- and three-argument `range(start, stop[, step])` |
| L16 | List literals and `len(value)` |
| L17 | Integer and negative-integer subscripts |
| L18 | `list.append(value)` |
| L21 | Dictionary literals and dictionary key lookup |
| L22 | Dictionary key assignment/update and iteration directly over dictionary keys |
| L23 | Tuple literals/unpacking and `dict.items()` pair iteration |
| L24 | Set literals and membership with `in`/`not in` |
| L26 | `def`, no-argument calls, and `pass` as a removable scaffold statement |
| L27 | Function parameters and positional arguments |
| L28 | `return` |
| L29 | Default parameter values |
| L31 | `try`/`except` and the name `ZeroDivisionError` |
| L32 | The name `ValueError` |
| L33 | `with ... as ...`, constrained `open`, and text-file `write` |
| L34 | Text-file `read`, line iteration, and `str.strip()` |
| L36 | `import math` and `math.sqrt` |
| L37 | `math.ceil` |
| L38 | `import random`, `random.seed`, and `random.randint` |
| L39 | `from statistics import mean` with an optional `as <alias>`, and calls through the imported local name |
| L41 | `class`, class instantiation, and class-body `pass` |
| L42 | `__init__`, `self`, and public attribute assignment/read |
| L43 | Additional instance methods and method calls |
| L44 | Augmented assignment to public instance attributes |

Checkpoints and levels 40, 45, and 46-50 add no syntax entries. They compose the closed set already unlocked.

### 3.3 Pacing

- Regular lesson target: 5-8 minutes.
- Checkpoint target: 12-18 minutes.
- Levels 46-49 target: 10-15 minutes each.
- Final checkpoint target: 25-40 minutes.
- Total expected first pass: 7-10 hours, naturally split into ten units.
- A unit-complete screen provides a stopping point and a "Continue" action; it never auto-advances.

The level constructor assigns exact `estimatedMinutes` values by kind: `lesson: 6`, `checkpoint: 15`, `project: 12`, and `final: 30`. Content records do not override these values in version one.

### 3.4 Hints

Each level has exactly three authored hints:

1. Restates the mental model or points to the relevant lesson.
2. Gives pseudocode or the shape of the solution.
3. Reveals one key expression or line, but not the complete program.

One press reveals one hint. Revealed hints remain visible and persist locally. There is no forced delay and no XP penalty.

### 3.5 Rewards

- Regular lesson first completion: 10 XP.
- Checkpoints 5-45 first completion: 30 XP.
- Final checkpoint 50 first completion: 50 XP.
- Maximum XP: 720.
- Replays never award additional XP.
- Each checkpoint awards a named trail badge. There are ten badges.
- XP is feedback, not spendable currency. No feature depends on XP.

Badge sequence:

1. Signal Starter
2. Path Chooser
3. Loop Ranger
4. List Keeper
5. Collection Cartographer
6. Function Smith
7. Safe Scripter
8. Module Scout
9. Object Builder
10. Python Trailblazer

## 4. Curriculum-wide grading contract

### 4.1 Validator order

For every Run action:

1. Enforce code-size and request-shape limits.
2. Parse with Python `ast.parse`.
3. Apply global capability policy.
4. Apply cumulative concept policy.
5. Apply level-specific source requirements.
6. Execute the visible case in a fresh namespace and fresh virtual directory.
7. Compare visible stdout, input consumption, namespace, return values, and files as declared.
8. If the visible case passes, execute hidden cases independently.
9. Return the first actionable failure category; never expose hidden expected output.
10. Mark complete, award first-pass XP, save the exact passing code, and unlock the next level only if every check passes.

### 4.2 Canonical declarative validator DSL

There is one validator representation. Policy, every `source.require` matcher, every `source.forbid` matcher, every case, and every assertion within a case are combined with logical AND. A level passes only when all of them pass. No production validation record may contain an arbitrary JavaScript or Python callback.

`source.require` and `source.forbid` accept these matcher kinds:

| `kind` | Required fields | Meaning |
|---|---|---|
| `node` | `node`, optional `min`/`max` | Count an AST node type |
| `call` | `name`, optional `receiver`, `min`/`max`, `argCount` | Match a direct builtin/function or allowed method call |
| `operator` | `node`, `operator`, optional `withinCall` | Match a unary, binary, comparison, or augmented operator |
| `assignment` | `target`, optional `valueNode` | Match assignment to a simple name, subscript, or public attribute |
| `function` | `name`, `parameters`, `defaults` | Match a function signature |
| `class` | `name`, optional `methods` | Match a class and required method names |
| `import` | `module`, optional `name`, `alias` | Match `import` or `from` import exactly |
| `relationship` | `type`, matcher-specific fields | Match AST relationships such as print-uses-name, return-uses-parameter, or call-before-call |

Cases have exact shape:

```js
{
  id: "visible",
  visibility: "visible", // visible | hidden
  inputs: [],
  seedFiles: {},
  setup: [],
  assertions: []
}
```

The learner module is executed first. `setup` operations then run sequentially in the same fresh namespace and workspace. An operation may bind a result under a case-local name. Arguments are either JSON-safe literals or references shaped `{ ref: "binding.optional.path" }`; references are resolved by the trusted harness and are never inserted into learner globals.

Allowed setup operations are:

| `op` | Required fields | Result |
|---|---|---|
| `bindValue` | JSON-safe `value`, `bind` | Bind a trusted deep copy of literal test data |
| `construct` | `className`, `args`, `bind` | Instantiate a learner class and bind the instance |
| `callFunction` | `function`, `args`, optional `bind`, optional `captureStdoutAs` | Call a learner function and bind return/output |
| `callMethod` | `target` reference, `method`, `args`, optional `bind` | Call a public method on a bound instance |
| `snapshot` | `target` reference, `bind` | Bind a trusted deep JSON-safe copy for later mutation comparison |
| `instrumentFunctions` | `names`, `bind` | Wrap named learner functions transparently and bind an initially empty ordered call trace |

Setup operations fail closed when a symbol, method, path, or JSON conversion is unavailable. Binding names are unique within a case. Instrumentation wrappers preserve arguments, return values, exceptions, and function metadata needed by the grader.

Allowed assertion types are:

| `type` | Semantics |
|---|---|
| `stdoutExact` | Normalized stdout equals `value` |
| `stderrExact` | Normalized stderr equals `value` |
| `inputsConsumed` | Exactly `count` input values were consumed |
| `symbolExists` | Namespace contains a symbol of `symbolType` |
| `namespaceValue` | JSON-safe namespace value at `path` deep-equals `value` |
| `callReturn` | Convenience assertion for a direct function call with JSON-safe literal `args`; deep-compare return to `value` or trusted `reference` |
| `callStdout` | Call `function`; normalized captured stdout equals `value` |
| `classScenario` | Instantiate `className`, run ordered `steps`, then compare declared returns/attributes |
| `fileExact` | Safe relative `path` exists and bytes equal `value` |
| `fileAbsent` | Safe relative `path` does not exist |
| `fileCountAtMost` | Workspace file count is at most `count` |
| `bindingValue` | Value at `actual: { ref }` deep-equals JSON-safe `value` or another reference |
| `sameIdentity` | Objects at `left: { ref }` and `right: { ref }` are the same Python object |
| `notMutated` | Current `actual: { ref }` deep-equals trusted snapshot `before: { ref }` |
| `callOrder` | Trace at `trace: { ref }` contains the exact `names` sequence |
| `referenceEqual` | `actualPath` deep-equals the result of a named, trusted harness reference |

`classScenario` is shorthand for a `construct` plus ordered `callMethod` setup sequence and `bindingValue` assertions. Its steps support only `call`, `inspectAttribute`, and `inspectReturn`; it cannot execute arbitrary snippets. Trusted references are named functions compiled into the harness (`seededRandInt`, `ceilMeanAndSeededIndex`) rather than code strings in curriculum data.

Project scenarios are therefore exact and callback-free:

- Level 48 setup binds literal test data as `entries`, snapshots it as `entriesBefore`, constructs `QuestPack` as `pack`, calls `load_entries(pack, entries)` as `result`, then assertions compare inventory/total, `sameIdentity(result, pack)`, and `notMutated(entries, entriesBefore)`.
- Level 49 setup constructs and populates `pack`, snapshots `pack.inventory`, calls `save_report(pack, filename)`, then asserts file bytes and no inventory mutation.
- Level 50 setup instruments `load_entries` and `save_report` as `trace`, calls `main(entries, filename)` as `report`, then asserts report text, file bytes, and `callOrder(trace, ["load_entries", "save_report"])`.

Python has no distinct `elif` AST node. The `relationship` matcher `ifElifElseChain` means an outer `If`, an `If` as the sole statement in its `orelse`, and a final non-`If` `orelse` block.

Output normalization first converts CRLF and lone CR to LF, then removes exactly one terminal LF if present. It performs no `trim`, case change, whitespace collapse, or removal of additional trailing blank lines. Therefore normal `print()` output can match a specification written without its one line terminator, while an extra blank line fails.

### 4.3 Feedback priority

1. Runtime unavailable or restarting.
2. Source too large or unsafe capability.
3. Syntax or indentation error.
4. Future concept used.
5. Missing required concept.
6. Runtime exception.
7. Visible output mismatch.
8. Hidden behavior mismatch.
9. Pass.

Hidden-case failure copy is:

> Your example works, but another allowed input found a gap. Re-read the mission and avoid hard-coded values.

The UI may append one authored diagnostic tied to the failed validator, but never the hidden input or expected answer.

### 4.4 Generic error translations

- `SyntaxError`: "Python could not read this line. Check punctuation, quotes, and colons."
- `IndentationError`: "Python uses indentation to group code. Align this block with four spaces."
- `NameError`: "Python does not know that name yet. Check spelling and whether you assigned it first."
- `TypeError`: "These values cannot be used together in that way. Check whether text needs conversion."
- `ValueError`: "The value has the right general type, but Python cannot convert or use its contents."
- `IndexError`: "That list position does not exist. Remember that the first position is 0."
- `KeyError`: "That dictionary does not contain the requested key. Check its exact spelling."
- `ZeroDivisionError`: "A number cannot be divided by zero."
- `EOFError`: "The program asked for more input than this mission provides."

The final six relevant traceback lines remain available under "Technical details".

## 5. Complete 50-level curriculum

The source requirements below supplement the global and cumulative policies. "Hidden" checks are hidden from normal learner UI, not cryptographically secret.

## Unit 1 - Base Camp: Output, numbers, variables, and strings

### Level 1 - First Message

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Call `print()` with a string literal and recognize stdout as the program's visible result.
- **Permitted concepts:** String literal and `print()` introduced here; comments are always allowed.
- **Teaching copy - What:** "`print()` sends a value to the console. Text written between matching quotes is a string."
- **Teaching copy - Why:** "Visible output lets you check what a program is doing."
- **Example:** `print("Trail ready")` produces `Trail ready`.
- **Starter code:**

```python
# Print the mission phrase on the next line.
```

- **Challenge:** Print exactly `Hello, Python!` on one line.
- **Validation:** Require one `print` call with one string argument. Visible stdout is exactly `Hello, Python!`. Reject extra executable statements.
- **Hints:** "Use the `print()` shape from the example."; "Put the requested text between matching quotes."; "The key line begins `print(\"Hello`."
- **Common mistakes:** Missing quotes -> "Text needs matching quotes."; Wrong case or punctuation -> "The console text must match the mission exactly."
- **Success:** "Signal received. Your first Python message is live."

### Level 2 - Number Machines

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Build and print a numeric expression using addition, multiplication, and Python's order of operations.
- **Permitted concepts:** L1 plus integer literals, `+`, `-`, `*`, `/`, and parentheses.
- **Teaching copy - What:** "An expression combines values and operators to make a new value. Python multiplies before it adds unless parentheses change the order."
- **Teaching copy - Why:** "Programs become useful when they calculate instead of only repeating text."
- **Example:** `print(4 + 3 * 2)` produces `10`.
- **Starter code:**

```python
# Replace 0 with one expression that uses * and +.
print(0)
```

- **Challenge:** Use multiplication and addition in the argument to `print()` to produce `17`.
- **Validation:** Require `print` whose argument contains both `Mult` and `Add` AST operators. Visible stdout is exactly `17`; a literal-only print fails source validation.
- **Hints:** "Build the number instead of typing 17 directly."; "Find a multiplication result close to 17, then add the remainder."; "`3 * 5 + 2` has the right shape."
- **Common mistakes:** Direct `print(17)` -> "Use both multiplication and addition so Python does the calculation."; Output other than 17 -> "Check multiplication-before-addition."
- **Success:** "The number machine is humming."

### Level 3 - Pack a Variable

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Assign a value to a variable and use that variable later.
- **Permitted concepts:** L1-L2 plus assignment and simple variable names.
- **Teaching copy - What:** "A variable is a name attached to a value. Assignment uses `=` to store the value, and the name can be used again."
- **Teaching copy - Why:** "Names make data easier to reuse and change."
- **Example:** `direction = "east"\nprint(direction)` produces `east`.
- **Starter code:**

```python
direction = "change me"
# Print the variable, not a second copy of the text.
```

- **Challenge:** Store `north` in the variable `direction`, then print the variable.
- **Validation:** Require assignment to `direction`; require `print(direction)` through a `Name` node. Visible stdout is exactly `north`.
- **Hints:** "Change the value on the assignment line."; "Use the name `direction` inside `print()`."; "Your second executable line can be `print(direction)`."
- **Common mistakes:** Printing `"north"` directly -> "Print the stored variable so the name is actually used."; Using `==` -> "One `=` stores a value; two compare values later."
- **Success:** "Your first variable is packed and ready."

### Level 4 - Build a Message

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Insert variables into an f-string.
- **Permitted concepts:** L1-L3 plus f-strings.
- **Teaching copy - What:** "An f-string starts with `f` before the opening quote. Names inside braces are replaced by their current values."
- **Teaching copy - Why:** "F-strings make readable messages from changing data."
- **Example:** `name = "Ari"\nprint(f"Guide: {name}")` produces `Guide: Ari`.
- **Starter code:**

```python
name = "Mira"
role = "navigator"
# Print one f-string using both variables.
```

- **Challenge:** Print exactly `Mira is the navigator` using one f-string and both variables.
- **Validation:** Require a `JoinedStr` containing `name` and `role`; require one print. Visible stdout is exact.
- **Hints:** "Put `f` before the opening quote."; "Use `{name}` and `{role}` where their values belong."; "The message shape is `f\"{name} is the {role}\"`."
- **Common mistakes:** Literal braces -> "An f-string needs `f` before its quote."; Repeating literal values -> "Use both variable names inside braces."
- **Success:** "Your message now changes with its data."

### Level 5 - Checkpoint: Hero Card

- **Type / reward:** Checkpoint, 30 XP, Signal Starter badge.
- **Objective:** Combine printing, arithmetic, variables, and f-strings in a two-line hero card.
- **Permitted concepts:** L1-L4 only.
- **Teaching copy - What:** "A small program can calculate values, store them under clear names, and format them into useful output."
- **Teaching copy - Why:** "This is the complete pattern behind many simple reports."
- **Example:** `pilot = "Ada"\nscore = 4 + 5\nprint(f"{pilot}: {score}")` produces `Ada: 9`.
- **Starter code:**

```python
hero = "change me"
level = 0
place = "change me"

# Print the two requested lines with f-strings.
```

- **Challenge:** Set `hero` to `Nova`, calculate level 6 with a multiplication expression, set `place` to `Base Camp`, then print `Hero: Nova` and `Level 6 at Base Camp` on separate lines.
- **Validation:** Require assignments to all three names, `level` value from a `Mult` expression, two f-string print calls, and exact two-line stdout. No hidden data case is needed because source structure supplies integrity.
- **Hints:** "Finish the three variables before printing."; "Make 6 with multiplication, such as two factors."; "The second line needs all of `level`, `at`, and `place` in one f-string."
- **Common mistakes:** One combined line -> "Use two separate `print()` calls."; Literal level 6 -> "The checkpoint asks Python to calculate the level with multiplication."
- **Success:** "Hero card complete. Base Camp is behind you."

## Unit 2 - Forked Path: Input, conversion, booleans, and decisions

### Level 6 - Ask the Player

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Read one text value with `input()` and use it in output.
- **Permitted concepts:** L1-L5 plus `input()`.
- **Teaching copy - What:** "`input()` pauses for one answer and returns that answer as text. In Python Quest, the mission supplies test answers automatically."
- **Teaching copy - Why:** "Input lets the same program respond to different people."
- **Example:** `city = input()\nprint(f"Next stop: {city}")`; input `Lyon` produces `Next stop: Lyon`.
- **Starter code:**

```python
name = input()
# Greet the supplied name with an f-string.
```

- **Challenge:** Read one name and print `Welcome, NAME!`.
- **Validation:** Require one assigned `input()` call and an f-string using that variable. Visible input `Mira` -> `Welcome, Mira!`; hidden `Ada` and `Bo` must produce matching greetings. Exactly one input must be consumed.
- **Hints:** "`input()` already gives you text."; "Store the answer, then place that variable in an f-string."; "Use the shape `print(f\"Welcome, {name}!\")`."
- **Common mistakes:** Printing the word `name` -> "Put the variable in braces inside an f-string."; Calling input twice -> "This mission provides exactly one answer."
- **Success:** "Your program answered a real traveler."

### Level 7 - Text into Numbers

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Convert input text with `int()` and multiply two numbers.
- **Permitted concepts:** L1-L6 plus `int()`.
- **Teaching copy - What:** "`input()` returns text, even when the answer looks numeric. `int(text)` converts whole-number text into a number."
- **Teaching copy - Why:** "Conversion lets user answers participate in calculations."
- **Example:** `age = int(input())\nprint(age + 1)`; input `9` produces `10`.
- **Starter code:**

```python
width_text = input()
height_text = input()

# Convert both answers, then print their product.
```

- **Challenge:** Read width and height, convert both with `int()`, and print the rectangular area.
- **Validation:** Require two input calls, two conversions using `int`, and multiplication. Visible `4`, `3` -> `12`; hidden `7`, `5` -> `35` and `1`, `9` -> `9`.
- **Hints:** "Convert each stored text answer before multiplying."; "Area is width times height."; "A conversion line can look like `width = int(width_text)`."
- **Common mistakes:** Concatenated text such as 43 -> "Convert both answers before using `*`."; One input call -> "The mission supplies width first and height second."
- **Success:** "Text became numbers, and the area checks out."

### Level 8 - True or False

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Produce booleans with greater-than and equality comparisons.
- **Permitted concepts:** L1-L7 plus comparisons and boolean values.
- **Teaching copy - What:** "A comparison asks a yes-or-no question. Python answers with the boolean values `True` or `False`."
- **Teaching copy - Why:** "Decisions start with questions the program can evaluate."
- **Example:** `coins = 8\nprint(coins >= 5)` produces `True`.
- **Starter code:**

```python
number = int(input())

# Print whether number is greater than 10.
# Then print whether number is exactly 10.
```

- **Challenge:** Print two booleans: `number > 10`, then `number == 10`.
- **Validation:** Require `Gt` and `Eq` comparisons. Visible `12` -> `True\nFalse`; hidden `10` -> `False\nTrue` and `4` -> `False\nFalse`.
- **Hints:** "Each comparison can go directly inside `print()`."; "Greater-than uses `>`."; "Equality asks with `==`, not `=`."
- **Common mistakes:** Assignment in comparison -> "Use `==` to ask whether values are equal."; Quoted booleans -> "Print the comparisons themselves, not text that says True or False."
- **Success:** "Your program can now answer yes-or-no questions."

### Level 9 - Choose a Path

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Use `if`, `elif`, and `else` to choose one of three outputs.
- **Permitted concepts:** L1-L8 plus conditional blocks.
- **Teaching copy - What:** "`if` tests the first condition, `elif` tests another only when needed, and `else` handles everything left. Only the first matching branch runs."
- **Teaching copy - Why:** "Branches let one program handle different situations."
- **Example:** `light = 2\nif light == 0:\n    print("dark")\nelse:\n    print("lit")` produces `lit`.
- **Starter code:**

```python
temperature = int(input())

# Above 25: hot
# From 15 through 25: mild
# Below 15: cold
```

- **Challenge:** Print `hot`, `mild`, or `cold` using one `if`/`elif`/`else` chain.
- **Validation:** Require the canonical `ifElifElseChain` relationship (nested `If` in `orelse` plus a final else block). Visible `30` -> `hot`; hidden `20` -> `mild`, `15` -> `mild`, and `5` -> `cold`.
- **Hints:** "Test the hottest range first."; "After `temperature > 25` fails, test `temperature >= 15`."; "The final `else` needs no condition."
- **Common mistakes:** Missing colons -> "Each branch heading ends with a colon."; Separate `if` blocks -> "Use one chain so only one label prints."
- **Success:** "The trail now changes when the conditions change."

### Level 10 - Checkpoint: Gatekeeper

- **Type / reward:** Checkpoint, 30 XP, Path Chooser badge.
- **Objective:** Combine input, integer conversion, comparisons, branching, variables, and f-string output.
- **Permitted concepts:** L1-L9 only.
- **Teaching copy - What:** "Interactive programs read values, convert them when needed, choose a branch, and format the result."
- **Teaching copy - Why:** "This pattern powers forms, menus, and simple games."
- **Example:** `name = "Ada"\nage = 16\nif age < 16:\n    label = "junior"\nelse:\n    label = "senior"\nprint(f"{name}: {label}")` produces `Ada: senior`. This example shows the same read-decide-format flow with different labels and fixed data.
- **Starter code:**

```python
name = input()
age = int(input())
rank = ""

# Under 13: apprentice
# From 13 through 17: scout
# 18 or older: explorer

print(f"{name}: {rank}")
```

- **Challenge:** Assign the correct rank with `if`/`elif`/`else`, then print `NAME: RANK`.
- **Validation:** Require two inputs, `int`, an assigned `rank`, a three-way conditional, and an f-string. Visible `Mia`, `9` -> `Mia: apprentice`; hidden `Arun`, `15` -> `Arun: scout`, `Sol`, `18` -> `Sol: explorer`, and boundary age `13` -> `scout`.
- **Hints:** "Handle the youngest range first."; "The middle branch begins only after under-13 has failed."; "Assign one of the three words to `rank`; keep the final print."
- **Common mistakes:** Age 13 labeled apprentice -> "Check the exact boundary: apprentice means under 13."; Printing in every branch plus final print -> "Assign `rank` in the branches and print once."
- **Success:** "The gatekeeper recognizes every traveler."

## Unit 3 - Looping Trail: Repetition and accumulation

### Level 11 - While the Torch Burns

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Repeat while a condition stays true and update the loop variable.
- **Permitted concepts:** L1-L10 plus `while` and augmented assignment.
- **Teaching copy - What:** "A `while` loop repeats while its condition is `True`. Something inside must eventually change that condition."
- **Teaching copy - Why:** "While loops fit repetition whose length depends on changing state."
- **Example:** `fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1` produces `2\n1`.
- **Starter code:**

```python
count = int(input())

# Count down to 1 with while, then print Go!
```

- **Challenge:** For a positive starting number, print every number down to 1 and then `Go!`.
- **Validation:** Require `While`, a comparison on `count`, and a decrement in the loop. Visible `3` -> `3\n2\n1\nGo!`; hidden `1` and `5` sequences. Hard timeout catches a missing update.
- **Hints:** "Repeat while `count` is greater than zero."; "Print before subtracting one."; "Inside the loop, use `count -= 1`."
- **Common mistakes:** Infinite loop -> "The count must change inside the loop."; Missing 1 -> "Print the current value before decreasing it."
- **Success:** "The countdown landed cleanly."

### Level 12 - For Every Step

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Use `for` with `range(stop)` to visit a known sequence.
- **Permitted concepts:** L1-L11 plus `for` and one-argument `range()`.
- **Teaching copy - What:** "A `for` loop gives a name to each value in a sequence. `range(stop)` produces whole numbers from 0 up to, but not including, stop."
- **Teaching copy - Why:** "For loops make fixed repetition concise and safe."
- **Example:** `for step in range(3):\n    print(step)` produces `0\n1\n2`.
- **Starter code:**

```python
stop = int(input())

# Print each number supplied by range(stop).
```

- **Challenge:** Print 0 through `stop - 1`, one value per line.
- **Validation:** Require `For` iterating over `range(stop)`. Visible `3` -> `0\n1\n2`; hidden `1` -> `0` and `4` -> `0\n1\n2\n3`.
- **Hints:** "`range(stop)` already creates the needed numbers."; "The loop variable changes automatically."; "Use `for number in range(stop):`."
- **Common mistakes:** Printing stop too -> "A range stops before its stop value."; Manually updating loop variable -> "A for loop moves to the next range value for you."
- **Success:** "Every step in the range was visited."

### Level 13 - Shape a Range

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Control a range with start, stop, and step.
- **Permitted concepts:** L1-L12 plus three-argument `range()`.
- **Teaching copy - What:** "`range(start, stop, step)` begins at start and changes by step until just before stop."
- **Teaching copy - Why:** "A shaped range can skip directly to the values a task needs."
- **Example:** `for n in range(1, 7, 2):\n    print(n)` produces `1\n3\n5`.
- **Starter code:**

```python
# Choose start, stop, and step.
for number in range(0, 1, 1):
    print(number)
```

- **Challenge:** Print `2`, `5`, `8`, and `11`, one per line, using one three-argument range.
- **Validation:** Require one `For`, one three-positional-argument `range`, and exact stdout. Reject separate print statements.
- **Hints:** "The first value tells you start."; "The values increase by 3."; "The stop must be greater than 11 because range excludes it."
- **Common mistakes:** Missing 11 -> "Raise the stop value; range stops before it."; Extra 14 -> "Choose a stop that excludes the next step."
- **Success:** "You shaped the trail instead of walking every number."

### Level 14 - Keep a Running Total

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Accumulate a sum inside a loop.
- **Permitted concepts:** L1-L13 plus accumulator pattern.
- **Teaching copy - What:** "An accumulator starts with a neutral value, such as zero, and updates once per loop. After the loop it holds the combined result."
- **Teaching copy - Why:** "Totals, counts, and scores all use this pattern."
- **Example:** `total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)` produces `6`.
- **Starter code:**

```python
stop = int(input())
total = 0

# Add every number from 1 through stop.
# Print total after the loop.
```

- **Challenge:** Print the sum of every whole number from 1 through the supplied stop value.
- **Validation:** Require zero initialization, a `For`, `range`, `total += ...`, and print after the loop. Visible `4` -> `10`; hidden `1` -> `1` and `6` -> `21`.
- **Hints:** "Start total at zero before the loop."; "Use a range that includes stop."; "Inside the loop, add the current number with `total += number`."
- **Common mistakes:** Printing each partial total -> "The mission asks for only the final total, after the loop."; Range excludes stop -> "Use `stop + 1` as the range stop."
- **Success:** "The running total reached the right camp."

### Level 15 - Checkpoint: Countdown Cache

- **Type / reward:** Checkpoint, 30 XP, Loop Ranger badge.
- **Objective:** Use both while and for loops, a shaped range, and an accumulator in one script.
- **Permitted concepts:** L1-L14 only.
- **Teaching copy - What:** "Different loops solve different kinds of repetition. A while loop can change state toward a stop condition, while a for loop can visit a planned numeric sequence."
- **Teaching copy - Why:** "Choosing and combining loop patterns is a core programming skill."
- **Example:** `fuel = 2\nwhile fuel > 0:\n    print(fuel)\n    fuel -= 1\nchecked = 0\nfor item in range(3):\n    checked += 1\nprint(f"Checked: {checked}")` produces `2\n1\nChecked: 3`. It shows two loop roles without solving the checkpoint's sum.
- **Starter code:**

```python
start = int(input())
count = start
total = 0

# First count down from start to 1 with while.
# Then sum 1 through start with for.
# Finally print Total: VALUE
```

- **Challenge:** Print the countdown, then one line formatted `Total: SUM`.
- **Validation:** Require `While`, decrement, `For`, `range`, and an additive accumulator. Visible `4` -> `4\n3\n2\n1\nTotal: 10`; hidden `2` -> `2\n1\nTotal: 3` and `5` -> `5\n4\n3\n2\n1\nTotal: 15`.
- **Hints:** "Keep `start` unchanged and use `count` for the countdown."; "After the while loop, use a range from 1 through start."; "The last line is an f-string using `total`."
- **Common mistakes:** Sum is zero -> "The for loop must add each range value to total."; Sum uses changed count -> "Preserve the original input in `start`."
- **Success:** "Two loop styles, one complete expedition."

## Unit 4 - Supply Pack: Lists

### Level 16 - Make a List

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Create a list and inspect its length.
- **Permitted concepts:** L1-L15 plus list literals and `len()`.
- **Teaching copy - What:** "A list stores an ordered group of values between square brackets. `len(list_name)` reports how many values it contains."
- **Teaching copy - Why:** "Lists let one name represent a changing collection."
- **Example:** `tools = ["map", "lamp"]\nprint(len(tools))` produces `2`.
- **Starter code:**

```python
# Create supplies with rope, water, and map in that order.
supplies = []
print(len(supplies))
print(supplies)
```

- **Challenge:** Make the three-item list, then print its length and the list.
- **Validation:** Require a list literal assigned to `supplies` with exact string values/order and a `len` call. Stdout is `3\n['rope', 'water', 'map']`.
- **Hints:** "List items are separated by commas inside square brackets."; "Each supply is text, so each needs quotes."; "The assignment begins `supplies = [\"rope\",`."
- **Common mistakes:** Parentheses -> "Lists use square brackets."; One combined string -> "Each supply must be a separate list item."
- **Success:** "Your first supply list is packed."

### Level 17 - Pick by Position

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Read the first and last list items with indexes.
- **Permitted concepts:** L1-L16 plus positive and negative list indexing.
- **Teaching copy - What:** "A list index selects one position. The first index is 0, and -1 selects the last item."
- **Teaching copy - Why:** "Indexing retrieves a specific value without visiting the whole list."
- **Example:** `colors = ["red", "blue"]\nprint(colors[0])\nprint(colors[-1])` produces `red\nblue`.
- **Starter code:**

```python
stops = ["gate", "river", "summit"]

# Print the first stop, then the last stop.
```

- **Challenge:** Use indexes `0` and `-1`; do not repeat the string literals in print calls.
- **Validation:** Require subscripts on `stops` with 0 and unary -1. Stdout is `gate\nsummit`.
- **Hints:** "The first list position is 0."; "Negative one means the final item."; "Use `print(stops[...])` twice."
- **Common mistakes:** Index 1 for first -> "Python starts counting list positions at 0."; Index 3 -> "A three-item list has indexes 0, 1, and 2."
- **Success:** "You found both ends of the trail."

### Level 18 - Grow a List

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Add one item with `.append()`.
- **Permitted concepts:** L1-L17 plus `list.append`.
- **Teaching copy - What:** "The `append(value)` method adds one value to the end of a list. The list itself changes."
- **Teaching copy - Why:** "Programs often collect data one item at a time."
- **Example:** `badges = ["start"]\nbadges.append("loop")\nprint(badges)` produces `['start', 'loop']`.
- **Starter code:**

```python
supplies = ["rope", "water"]
new_item = input()

# Add new_item, then print the new length and last item.
```

- **Challenge:** Append the supplied item and print the new length, then the last item.
- **Validation:** Require one `append(new_item)` call, `len`, and last-item subscript. Visible `torch` -> `3\ntorch`; hidden `compass` and `map`.
- **Hints:** "Call the method on the list: `supplies.append(...)`."; "Length changes after append."; "The appended item becomes `supplies[-1]`."
- **Common mistakes:** Assigning the result of append -> "`append()` changes the list and returns no useful list value."; Appending quoted `new_item` -> "Pass the variable, not the text of its name."
- **Success:** "The pack grew by one useful item."

### Level 19 - Visit Every Item

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Iterate directly over list values.
- **Permitted concepts:** L1-L18 plus list iteration.
- **Teaching copy - What:** "A `for` loop can visit list values directly. The loop variable becomes each item in order."
- **Teaching copy - Why:** "Most collection work applies the same action to every item."
- **Example:** `pets = ["fox", "owl"]\nfor pet in pets:\n    print(pet)` produces `fox\nowl`.
- **Starter code:**

```python
stops = ["north", "east", "camp"]

# Print each stop with one for loop.
```

- **Challenge:** Print each list item on its own line in list order.
- **Validation:** Require a `For` whose iterable is `stops` and a print of the loop variable. Stdout is `north\neast\ncamp`. Reject three manual print calls.
- **Hints:** "Loop over the list itself, not a range."; "The loop variable represents one stop."; "Use the shape `for stop in stops:`."
- **Common mistakes:** Printing the full list each time -> "Print the loop variable, which is one item."; Missing indentation -> "The print belongs inside the loop."
- **Success:** "Every item received a visit."

### Level 20 - Checkpoint: Supply Manifest

- **Type / reward:** Checkpoint, 30 XP, List Keeper badge.
- **Objective:** Create, grow, index, count, and iterate a list.
- **Permitted concepts:** L1-L19 only.
- **Teaching copy - What:** "A useful list workflow creates a collection, changes it, inspects key positions, and loops over the result."
- **Teaching copy - Why:** "This pattern appears in inventories, queues, and task lists."
- **Example:** `animals = ["fox"]\nanimals.append("owl")\nprint(f"Count: {len(animals)}")\nfor animal in animals:\n    print(f"* {animal}")` produces `Count: 2\n* fox\n* owl`. It demonstrates the same list workflow with different data and formatting.
- **Starter code:**

```python
supplies = ["rope", "water"]
new_item = input()

# Append new_item.
# Print First, Last, and Count lines.
# Then print every item with "- " before it.
```

- **Challenge:** Produce `First: VALUE`, `Last: VALUE`, `Count: VALUE`, then one `- ITEM` line per item.
- **Validation:** Require list, append, indexes 0/-1, `len`, a `For` over the list, and f-strings. Visible `map` -> `First: rope\nLast: map\nCount: 3\n- rope\n- water\n- map`; hidden `torch` and `compass`.
- **Hints:** "Append before calculating first, last, and count."; "The three summary lines come before the loop."; "Inside the loop, print `f\"- {item}\"`."
- **Common mistakes:** Loop before summary -> "Follow the requested output order."; Missing original items -> "Append to the existing list instead of replacing it."
- **Success:** "The full manifest is checked and legible."

## Unit 5 - Map Room: Dictionaries, tuples, and sets

### Level 21 - Label Data with Dictionaries

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Create a dictionary and retrieve values by key.
- **Permitted concepts:** L1-L20 plus dictionary literals and key lookup.
- **Teaching copy - What:** "A dictionary stores key-value pairs. A key is a label used in square brackets to retrieve its value."
- **Teaching copy - Why:** "Dictionaries make related labeled data easy to understand."
- **Example:** `camp = {"name": "Pine", "beds": 4}\nprint(camp["beds"])` produces `4`.
- **Starter code:**

```python
# Create hero with name Mira and coins 4.
hero = {}

print(hero["name"])
print(hero["coins"])
```

- **Challenge:** Fill the dictionary so the two lookups print `Mira` and `4`.
- **Validation:** Require a dictionary literal assigned to `hero` with exact keys/values and two subscript lookups. Exact stdout.
- **Hints:** "Each dictionary entry has `key: value`."; "Both keys are strings."; "The literal begins `{\"name\": \"Mira\",`."
- **Common mistakes:** Equals inside dictionary -> "Separate each key from its value with a colon."; Missing quotes around key -> "These keys are text labels."
- **Success:** "Your data now has useful labels."

### Level 22 - Update and Walk a Dictionary

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Update a dictionary value and iterate over its keys.
- **Permitted concepts:** L1-L21 plus dictionary update and direct key iteration.
- **Teaching copy - What:** "Assigning through a dictionary key updates that value. Looping over a dictionary directly supplies each key, which can be used for a lookup."
- **Teaching copy - Why:** "Programs often change records and then report every field."
- **Example:** `stock = {"maps": 2}\nstock["maps"] += 1\nfor key in stock:\n    print(f"{key} {stock[key]}")` produces `maps 3`.
- **Starter code:**

```python
hero = {"name": "Mira", "coins": 4}
bonus = int(input())

# Add bonus to coins.
# Print each entry as key=value by looping over hero.
```

- **Challenge:** Update coins, then print `name=Mira` and `coins=TOTAL` in dictionary order.
- **Validation:** Require augmented assignment to `hero["coins"]`, a `For` directly over `hero`, lookup `hero[key]`, and an f-string. Visible bonus `3` -> `name=Mira\ncoins=7`; hidden `0` -> 4 and `6` -> 10.
- **Hints:** "Update the coins key before the loop."; "The loop variable is one key."; "Print the value with `hero[key]` inside the f-string."
- **Common mistakes:** Replacing coins with bonus -> "Add the bonus to the existing value."; Printing only keys -> "Use each key to look up and print its value."
- **Success:** "The record was updated and fully reported."

### Level 23 - Fixed Pairs with Tuples

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Create and unpack a two-value tuple.
- **Permitted concepts:** L1-L22 plus tuple literals and unpacking.
- **Teaching copy - What:** "A tuple is an ordered collection usually used for a fixed group. Unpacking assigns its positions to multiple names at once; dictionary `.items()` supplies key-value tuples that can be unpacked the same way."
- **Teaching copy - Why:** "Tuples are convenient for coordinates and paired return values."
- **Example:** `record = {"maps": 2}\nfor key, value in record.items():\n    print(f"{key}: {value}")` produces `maps: 2`. It shows dictionary item pairs being unpacked; the challenge practices the same unpacking with a coordinate tuple.
- **Starter code:**

```python
first = int(input())
second = int(input())

# Put the values in point, unpack x and y, then print their sum.
```

- **Challenge:** Build a tuple from both inputs, unpack it, and print `x + y`.
- **Validation:** Require a two-element `Tuple`, unpack assignment, and sum of unpacked names. Visible `3`, `8` -> `11`; hidden `0`, `5` -> `5` and `-2`, `7` -> `5`.
- **Hints:** "A tuple uses parentheses and a comma."; "Unpack with `x, y = point`."; "Print the sum only after unpacking."
- **Common mistakes:** List instead of tuple -> "This mission asks for a fixed tuple with parentheses."; Printing tuple -> "Unpack and add its two numeric values."
- **Success:** "The coordinate pair unpacked cleanly."

### Level 24 - Unique Values with Sets

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Use a set to remove duplicates and test membership.
- **Permitted concepts:** L1-L23 plus set literals, `len(set)`, and `in`.
- **Teaching copy - What:** "A set keeps only unique values. The `in` operator asks whether a value belongs to a collection."
- **Teaching copy - Why:** "Sets make duplicate removal and membership questions simple."
- **Example:** `tags = {"map", "map", "lamp"}\nprint(len(tags))\nprint("map" in tags)` produces `2\nTrue`.
- **Starter code:**

```python
first = input()
second = input()
third = input()

# Create colors as a set from all three answers.
# Print its size, then whether "blue" is present.
```

- **Challenge:** Print the number of unique colors and the boolean membership result.
- **Validation:** Require a `Set` containing all three variables, `len`, and an `In` comparison. Visible `blue`, `red`, `blue` -> `2\nTrue`; hidden `red`, `green`, `red` -> `2\nFalse` and `blue`, `blue`, `blue` -> `1\nTrue`.
- **Hints:** "Put the three variables between curly braces."; "A set discards repeated values automatically."; "Membership is written `\"blue\" in colors`."
- **Common mistakes:** Dictionary syntax -> "A set has values but no colons."; Text True/False -> "Print the membership comparison itself."
- **Success:** "Duplicates cleared; membership confirmed."

### Level 25 - Checkpoint: Explorer Profile

- **Type / reward:** Checkpoint, 30 XP, Collection Cartographer badge.
- **Objective:** Combine dictionary update/iteration, tuple unpacking, and set uniqueness.
- **Permitted concepts:** L1-L24 only.
- **Teaching copy - What:** "Different collections express different shapes: dictionaries label fields, tuples hold fixed positions, and sets keep unique values."
- **Teaching copy - Why:** "Choosing the right collection makes a program clearer."
- **Example:** `camp = {"name": "Pine"}\npoint = (2, 3)\nx, y = point\ntools = {"map", "map", "lamp"}\nfor key, value in camp.items():\n    print(f"{key}: {value}")\nprint(x + y)\nprint(len(tools))` produces `name: Pine\n5\n2`. It combines the three collection shapes with different data.
- **Starter code:**

```python
name = input()
first_role = input()
second_role = input()

profile = {"name": name, "visits": 1}
position = (3, 4)
roles = {"guide", first_role, second_role}

# Increase visits once.
# Print profile entries as key: value.
# Unpack position and print Coordinate total: VALUE.
# Print Unique roles: VALUE.
```

- **Challenge:** Produce the four requested lines in that order.
- **Validation:** Require dictionary key update, `.items()` loop, tuple unpack, set, and length. Visible `Mira`, `guide`, `scout` -> `name: Mira\nvisits: 2\nCoordinate total: 7\nUnique roles: 2`; hidden `Ari`, `cook`, `cook` -> unique 2 and `Bo`, `guide`, `guide` -> unique 1.
- **Hints:** "Update `profile[\"visits\"]` before iterating."; "The profile loop prints the first two lines in insertion order."; "Unpack `position`, then use `len(roles)` for the final line."
- **Common mistakes:** Three unique roles in visible case -> "Sets merge duplicate `guide` values."; Dictionary printed as one value -> "Use `.items()` and one formatted line per entry."
- **Success:** "Every collection is doing the job it fits best."

## Unit 6 - Function Forge: Reusable behavior

### Level 26 - Name a Reusable Action

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Define and call a no-argument function.
- **Permitted concepts:** L1-L25 plus `def` and function calls.
- **Teaching copy - What:** "A function gives a name to a reusable block of code. Defining it stores the steps; calling it runs them."
- **Teaching copy - Why:** "Functions prevent repeated code and divide work into understandable pieces."
- **Example:** `def wave():\n    print("hello")\n\nwave()` produces `hello`.
- **Starter code:**

```python
def signal():
    # Replace this line with the mission output.
    pass

# Call signal once.
```

- **Challenge:** Make `signal()` print `Trail clear`, then call it once.
- **Validation:** Require `FunctionDef` named `signal`, print inside its body, and one top-level call. Visible stdout exact. `pass` may remain only if another statement performs the work.
- **Hints:** "Indented lines belong to the function."; "Replace `pass` with a print call."; "After the definition, call `signal()` without arguments."
- **Common mistakes:** Never calling function -> "Defining stores the steps; call the function to run them."; Unindented body -> "Indent the function body by four spaces."
- **Success:** "Your first reusable action answered the call."

### Level 27 - Give It Parameters

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Accept a parameter and use the argument supplied by each call.
- **Permitted concepts:** L1-L26 plus function parameters and arguments.
- **Teaching copy - What:** "A parameter is a function's local name for an incoming value. A call supplies an argument for that parameter."
- **Teaching copy - Why:** "Parameters let one function handle many values."
- **Example:** `def show(item):\n    print(f"Item: {item}")\n\nshow("map")` produces `Item: map`.
- **Starter code:**

```python
def greet(name):
    # Print Welcome, NAME!
    pass

greet("Mira")
```

- **Challenge:** Use the parameter so any name receives the correct greeting.
- **Validation:** Require function `greet` with one parameter and an f-string using it. Visible call output `Welcome, Mira!`; hidden harness calls `greet("Ada")` and `greet("Bo")`, capturing stdout.
- **Hints:** "The parameter `name` changes for each call."; "Use that name inside an f-string in the function."; "The key line can start `print(f\"Welcome, {name}`."
- **Common mistakes:** Hard-coded Mira -> "Hidden calls use other names; use the parameter."; Returning text without printing -> "This mission asks the function to print."
- **Success:** "One function now welcomes every traveler."

### Level 28 - Send a Value Back

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Return a computed value and use it outside the function.
- **Permitted concepts:** L1-L27 plus `return`.
- **Teaching copy - What:** "`return` ends a function call and sends one value back to the caller. The caller can print, store, or combine that value."
- **Teaching copy - Why:** "Returned results make functions composable."
- **Example:** `def triple(n):\n    return n * 3\n\nprint(triple(4))` produces `12`.
- **Starter code:**

```python
def double(number):
    # Return twice the number.
    pass

print(double(6))
```

- **Challenge:** Implement `double` with a return value.
- **Validation:** Require `Return` whose expression uses the parameter and multiplication. Visible output `12`; hidden direct calls `double(0) == 0`, `double(9) == 18`, and `double(-3) == -6`.
- **Hints:** "Do not print inside `double`; send a value back."; "Use the parameter in a multiplication expression."; "The function line you need begins `return number *`."
- **Common mistakes:** Printing inside function -> "The hidden checks inspect the returned value."; Returning literal 12 -> "Use the parameter so other numbers work."
- **Success:** "Your function returned a reusable result."

### Level 29 - Helpful Defaults

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Give a function parameter a default value.
- **Permitted concepts:** L1-L28 plus default parameters.
- **Teaching copy - What:** "A default parameter supplies a value when the caller leaves that argument out. A caller can still provide a replacement."
- **Teaching copy - Why:** "Defaults make common calls short while preserving flexibility."
- **Example:** `def label(name, mark="+"):\n    return f"{mark}{name}"\n\nprint(label("camp"))` produces `+camp`.
- **Starter code:**

```python
def badge(name, symbol="*"):
    # Return: SYMBOL NAME SYMBOL
    pass

print(badge("Mira"))
```

- **Challenge:** Return a badge string that uses the default symbol or a supplied replacement.
- **Validation:** Require two parameters with one default, a return f-string using both. Visible `* Mira *`; hidden `badge("Sol", "#") == "# Sol #"` and `badge("Ada") == "* Ada *"`.
- **Hints:** "The default is already in the function heading."; "Build the returned text from both parameters."; "Return `f\"{symbol} {name} {symbol}\"`."
- **Common mistakes:** Always using `*` literal -> "Use `symbol` so a caller can replace the default."; Printing instead of returning -> "The challenge checks the returned string."
- **Success:** "The function is simple by default and flexible on demand."

### Level 30 - Checkpoint: Route Analyzer

- **Type / reward:** Checkpoint, 30 XP, Function Smith badge.
- **Objective:** Define a function with parameters/default, loop over a list, use a conditional, and return a tuple.
- **Permitted concepts:** L1-L29 only.
- **Teaching copy - What:** "A well-shaped function accepts data, performs its own calculation, and returns a result without depending on fixed outside values."
- **Teaching copy - Why:** "This makes logic testable and reusable."
- **Example:** `def count_large(values, limit=10):\n    count = 0\n    for value in values:\n        if value >= limit:\n            count += 1\n    return count\nprint(count_large([4, 12, 15]))` produces `2`. It demonstrates a parameterized accumulator returning one value rather than the checkpoint's tuple.
- **Starter code:**

```python
def analyze(steps, target=5):
    total = 0
    reached = 0

    # Add every step to total.
    # Count values greater than or equal to target.
    # Return (total, reached).
    pass

result = analyze([3, 7, 5])
print(result[0])
print(result[1])
```

- **Challenge:** Complete `analyze`.
- **Validation:** Require named function, two parameters with one default, one loop, one conditional, accumulators, and tuple return. Visible -> `15\n2`; hidden `analyze([], 5) == (0, 0)`, `analyze([10, 1, 10]) == (21, 2)`, and `analyze([2, 3], 3) == (5, 1)`.
- **Hints:** "One loop can update both accumulators."; "Increase `reached` only when a value meets the target."; "After the loop, `return (total, reached)`."
- **Common mistakes:** Return inside loop -> "Return after every list item has been visited."; Using fixed target 5 -> "Compare against the `target` parameter."
- **Success:** "The route analyzer works beyond its example."

## Unit 7 - Safety Cabin: Errors and files

### Level 31 - Catch an Error

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Catch `ZeroDivisionError` with a targeted `try`/`except`.
- **Permitted concepts:** L1-L30 plus `try`, `except`, and `ZeroDivisionError`.
- **Teaching copy - What:** "Code in `try` runs normally. If the named error happens, its `except` block runs instead of ending the program."
- **Teaching copy - Why:** "Targeted handling lets a program recover from expected problems."
- **Example:** `try:\n    print(8 / 0)\nexcept ZeroDivisionError:\n    print("blocked")` produces `blocked`.
- **Starter code:**

```python
number = int(input())

# Try to print 10 / number.
# Catch only ZeroDivisionError and print Cannot divide.
```

- **Challenge:** Handle division by zero while preserving normal division.
- **Validation:** Require a `Try` with an except handler specifically for `ZeroDivisionError`. Visible `0` -> `Cannot divide`; hidden `2` -> `5.0` and `5` -> `2.0`.
- **Hints:** "Put the risky division inside `try`."; "Name the exact error after `except`."; "The handler heading is `except ZeroDivisionError:`."
- **Common mistakes:** Bare except -> "Catch only the error this mission expects."; Division outside try -> "The risky line must be inside the protected block."
- **Success:** "The error was caught without losing the normal path."

### Level 32 - Validate Text

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Convert text safely and return a fallback on `ValueError`.
- **Permitted concepts:** L1-L31 plus `ValueError` validation pattern.
- **Teaching copy - What:** "`int()` raises `ValueError` when text is not a whole number. A small conversion function can return a clear fallback."
- **Teaching copy - Why:** "User-supplied text is not always valid, so robust programs check it."
- **Example:** `def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\nprint(parse("bad"))` produces `0`. It shows the invalid conversion taking the targeted fallback path.
- **Starter code:**

```python
def to_number(text):
    # Return int(text), or -1 when conversion fails.
    pass

print(to_number("12"))
print(to_number("bad"))
```

- **Challenge:** Implement the targeted conversion function.
- **Validation:** Require `Try`, `int(text)`, handler for `ValueError`, and returns on both paths. Visible `12\n-1`; hidden calls `"7" -> 7`, `"oops" -> -1`, and `"-3" -> -3`.
- **Hints:** "Try returning the conversion directly."; "Only failed conversion should reach except."; "The except branch returns `-1`."
- **Common mistakes:** Treating negative text as invalid -> "`int(\"-3\")` is valid and should return -3."; Bare except -> "Catch `ValueError` specifically."
- **Success:** "Unexpected text now has a safe path."

### Level 33 - Write a File

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Write text to a virtual file with `with open(..., "w")`.
- **Permitted concepts:** L1-L32 plus `with`, constrained `open`, and `write`.
- **Teaching copy - What:** "`open(name, \"w\")` creates or replaces a text file in this mission's virtual folder. A `with` block closes it automatically."
- **Teaching copy - Why:** "Files let a program produce data that can be read later."
- **Example:** `with open("note.txt", "w") as file:\n    file.write("ready\\n")\nprint("saved")` creates the virtual file and prints `saved`.
- **Starter code:**

```python
# Write north, east, and camp on separate lines in route.txt.
# Then print saved.
```

- **Challenge:** Create `route.txt` with exact content `north\neast\ncamp\n`, then print `saved`.
- **Validation:** Require `With`, allowed `open("route.txt", "w")`, and at least one write. Visible stdout `saved`; file exists with exact bytes. Absolute paths and traversal fail before execution.
- **Hints:** "Open the exact relative filename in write mode."; "Newlines inside text are written as `\\n`."; "One valid write is `file.write(\"north\\neast\\ncamp\\n\")`."
- **Common mistakes:** Missing final newline -> "The file needs a newline after camp."; Printing content instead of writing -> "The grader checks the virtual file itself."
- **Success:** "The route is saved inside the mission workspace."

### Level 34 - Read a File

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Read lines from a seeded virtual file, strip newlines, convert, and accumulate.
- **Permitted concepts:** L1-L33 plus read mode and `str.strip()`.
- **Teaching copy - What:** "A file opened for reading can be looped over one line at a time. `strip()` removes the line ending before conversion."
- **Teaching copy - Why:** "Reading turns saved text back into data a program can use."
- **Example:** With `names.txt` seeded as `Mira\nSol\n`, `with open("names.txt") as file:\n    for line in file:\n        print(line.strip())` produces `Mira\nSol`. It shows line endings being removed before output.
- **Starter code:**

```python
total = 0

# Open scores.txt for reading.
# Add each stripped integer line to total.
# Print total after reading.
```

- **Challenge:** Sum every number in the provided file.
- **Validation:** Require read-mode `With`, loop over file, `strip`, `int`, and accumulator. Visible file `4\n7\n` -> `11`; hidden `1\n2\n3\n` -> `6` and `10\n` -> `10`.
- **Hints:** "The test harness creates `scores.txt` before your code runs."; "Convert `line.strip()` with `int()`."; "Add inside the loop, print after the with block."
- **Common mistakes:** Trying to create scores.txt -> "This mission already provides the input file; open it for reading."; Printing each number -> "Accumulate and print one final total."
- **Success:** "The saved numbers returned as one useful total."

### Level 35 - Checkpoint: Safe Score Log

- **Type / reward:** Checkpoint, 30 XP, Safe Scripter badge.
- **Objective:** Validate text, write valid data, read it back, and return a result from one function.
- **Permitted concepts:** L1-L34 only.
- **Teaching copy - What:** "Reliable file workflows validate before writing and verify by reading the saved value."
- **Teaching copy - Why:** "Bad data should not create misleading files."
- **Example:** `def save_note(text):\n    with open("note.txt", "w") as file:\n        file.write(text)\n    with open("note.txt") as file:\n        return file.read()\nprint(save_note("ready"))` produces `ready`. It demonstrates write-then-read without the checkpoint's validation rule.
- **Starter code:**

```python
def store_score(text, filename="score.txt"):
    # Convert text safely.
    # Return "invalid" for conversion failure or a negative score.
    # Write a valid score, read it back, and return "saved: VALUE".
    pass

print(store_score("12"))
```

- **Challenge:** Complete `store_score` exactly as described.
- **Validation:** Require function/default, targeted `ValueError`, negative check, write and read `With` blocks, and return values. Visible -> `saved: 12` with `score.txt` content `12`. Hidden: `"7"` saves `7`; `"oops"` returns `invalid` and creates no file; `"-1"` returns `invalid` and creates no file; custom safe filename works.
- **Hints:** "Convert first inside try/except."; "Return early before opening a file when the value is invalid."; "Write with `file.write(f\"{score}\")`, then open the same filename and build `f\"saved: {file.read()}\"`."
- **Common mistakes:** Invalid input creates a file -> "Validate and return before opening write mode."; Catching all errors -> "Only conversion failure is expected here."
- **Success:** "The score log accepts good data and refuses bad data."

## Unit 8 - Module Observatory: Standard-library tools

### Level 36 - Import a Module

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Import `math` and call a function through its module namespace.
- **Permitted concepts:** L1-L35 plus allowlisted `import math`.
- **Teaching copy - What:** "A module groups reusable tools under a name. `import math` makes its functions available as `math.function()`."
- **Teaching copy - Why:** "Imports let programs reuse trusted library code."
- **Example:** `import math\nprint(math.sqrt(49))` produces `7.0`. It shows a module-qualified call with data different from the mission.
- **Starter code:**

```python
# Import math, then print the square root of 81.
```

- **Challenge:** Use `math.sqrt`, not arithmetic or a literal answer.
- **Validation:** Require `Import` of `math` and `math.sqrt(81)`. Stdout is `9.0`. Other modules remain disallowed.
- **Hints:** "The import line comes first."; "Call the function through the module name."; "Use `print(math.sqrt(81))` after importing."
- **Common mistakes:** Calling `sqrt` alone -> "A normal module import keeps the `math.` prefix."; Hard-coded 9.0 -> "Use the module function requested."
- **Success:** "The first library tool is online."

### Level 37 - Math Toolkit

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Use `math.ceil` inside a reusable function.
- **Permitted concepts:** L1-L36 plus `math.ceil`.
- **Teaching copy - What:** "`math.ceil(number)` rounds upward to the next whole number, unless the number is already whole."
- **Teaching copy - Why:** "Rounding up is useful when partial boxes, trips, or days still require a whole unit."
- **Example:** `import math\nprint(math.ceil(7 / 3))` produces `3`.
- **Starter code:**

```python
import math

def tiles_needed(area, per_box):
    # Return the number of whole boxes needed.
    pass

print(tiles_needed(10, 4))
```

- **Challenge:** Divide area by per-box capacity and round up.
- **Validation:** Require call to `math.ceil` using both parameters. Visible `3`; hidden `(8,4) -> 2`, `(1,6) -> 1`, and `(13,5) -> 3`.
- **Hints:** "First calculate `area / per_box`."; "Pass that result to `math.ceil`."; "Return the call rather than printing inside the function."
- **Common mistakes:** Normal rounding -> "A partly filled box still counts, so always round upward."; Hard-coded divisor -> "Use the `per_box` parameter."
- **Success:** "The math toolkit packed exactly enough boxes."

### Level 38 - Predictable Randomness

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Seed `random` and generate a reproducible integer.
- **Permitted concepts:** L1-L37 plus allowlisted `random.seed` and `random.randint`.
- **Teaching copy - What:** "The `random` module produces pseudo-random values. Setting the same seed resets it to the same sequence, which makes behavior testable."
- **Teaching copy - Why:** "Games use randomness, while tests need repeatable results."
- **Example:** `import random\nrandom.seed(2)\nprint(random.randint(1, 3))` produces `1` for the pinned Python runtime. It shows that the same seed and bounds reproduce the same roll.
- **Starter code:**

```python
import random

def roll(seed_value):
    # Seed random, then return an integer from 1 through 6.
    pass

print(roll(4))
```

- **Challenge:** Implement the deterministic six-sided roll.
- **Validation:** Require `random.seed(seed_value)` before `random.randint(1, 6)` and return the generated value. Visible seed 4 -> `2`. Hidden seeds 1 and 9 compare against trusted `random.Random(seed).randint(1, 6)` references.
- **Hints:** "Set the seed inside the function."; "`randint` includes both endpoints."; "Return `random.randint(1, 6)` after seeding."
- **Common mistakes:** Seeding once outside function -> "Each call must be reproducible from its argument."; Returning the seed -> "Return the generated integer."
- **Success:** "The die is random enough to play and stable enough to test."

### Level 39 - Selective Imports and Aliases

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Import `statistics.mean` with an alias and use it in a function.
- **Permitted concepts:** L1-L38 plus `from ... import ... as ...`.
- **Teaching copy - What:** "`from module import name as alias` brings in one tool under a chosen local name. The module prefix is no longer used for that tool."
- **Teaching copy - Why:** "Selective imports can make focused code concise and readable."
- **Example:** `from statistics import mean as center\nprint(center([2, 4]))` produces `3`. It shows that the alias, rather than the module prefix, is used at the call site.
- **Starter code:**

```python
# Import mean from statistics as average.

def average_score(values):
    # Return average(values).
    pass

print(average_score([3, 6, 9]))
```

- **Challenge:** Use the exact alias `average` and return the mean of any numeric list.
- **Validation:** Require `ImportFrom statistics`, alias `mean -> average`, and `average(values)` in the return path. Visible `6`; hidden `[2, 4] -> 3`, `[10] -> 10`, and `[1, 2, 6] -> 3`.
- **Hints:** "The import line includes both `from` and `as`."; "Call `average`, not `statistics.mean`."; "Return `average(values)` from the function."
- **Common mistakes:** Missing alias -> "The mission requires the local name `average`."; Hard-coded 6 -> "Hidden lists differ; use the parameter."
- **Success:** "The imported tool now has a clear local name."

### Level 40 - Checkpoint: Mission Forecast

- **Type / reward:** Checkpoint, 30 XP, Module Scout badge.
- **Objective:** Combine full module imports, a selective import, math, deterministic random, and a returned tuple.
- **Permitted concepts:** L1-L39 only; allowlisted modules are `math`, `random`, and `statistics`.
- **Teaching copy - What:** "Modules can work together inside your own function: one summarizes data, one rounds it, and one makes a reproducible choice."
- **Teaching copy - Why:** "Library composition solves larger tasks without reinventing every tool."
- **Example:** `import math\nimport random\nfrom statistics import mean\nrandom.seed(2)\naverage = math.ceil(mean([1, 4]))\nindex = random.randint(0, 1)\nprint(average)\nprint(index)` produces `3\n0`. It composes the three known module tools with data different from the checkpoint.
- **Starter code:**

```python
import math
import random
from statistics import mean

def forecast(values, seed):
    # Seed random.
    # Round mean(values) upward.
    # Use randint to choose a valid index, then read that value.
    # Return (rounded_average, chosen_value).
    pass

result = forecast([2, 5, 9], 4)
print(result[0])
print(result[1])
```

- **Challenge:** Complete the mission forecast.
- **Validation:** Require all three declared imports, `random.seed(seed)`, `math.ceil(mean(values))`, `random.randint(0, len(values) - 1)`, indexed value lookup, and tuple return. Visible -> `6\n2`. Hidden cases compare both tuple parts to the trusted `ceilMeanAndSeededIndex` reference for `([1,1,8],2)` and `([4,6],9)`.
- **Hints:** "Calculate the average and index after seeding."; "The rounded average uses `math.ceil(mean(values))`."; "Generate an index from 0 through `len(values) - 1`, then return that list value with the average."
- **Common mistakes:** Returning raw mean -> "The first result must be rounded upward."; Random result changes -> "Seed with the function parameter before choosing."
- **Success:** "Three modules now cooperate inside one reliable forecast."

## Unit 9 - Workshop: Classes and objects

### Level 41 - Make a Class

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Define a class and create an instance.
- **Permitted concepts:** L1-L40 plus `class`, `pass`, and instantiation.
- **Teaching copy - What:** "A class describes a kind of object. Calling the class creates an instance that follows that description."
- **Teaching copy - Why:** "Classes group related data and behavior under one model."
- **Example:** `class Camp:\n    pass\n\ncamp = Camp()\nprint("created")` produces `created`. It shows that defining a class and instantiating it are separate actions.
- **Starter code:**

```python
# Define an empty Beacon class.

# Create one Beacon and store it in beacon.
print("Beacon ready")
```

- **Challenge:** Define `Beacon`, instantiate it into `beacon`, and keep the exact output.
- **Validation:** Require `ClassDef Beacon`, a call `Beacon()`, and namespace assertion `isinstance(beacon, Beacon)`. Visible stdout `Beacon ready`.
- **Hints:** "An empty class body can contain `pass`."; "Create an object by calling the class name."; "Store the instance with `beacon = Beacon()`."
- **Common mistakes:** Class name lowercase mismatch -> "Class names are case-sensitive; use `Beacon` exactly."; Assigning the class without parentheses -> "Call the class to create an instance."
- **Success:** "The workshop produced its first object."

### Level 42 - Initialize Attributes

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Store constructor data on `self` in `__init__`.
- **Permitted concepts:** L1-L41 plus `__init__`, `self`, and public attributes.
- **Teaching copy - What:** "`__init__` runs when an instance is created. Assigning `self.name = name` stores data on that particular object."
- **Teaching copy - Why:** "Attributes let different instances carry different state."
- **Example:** `class Camp:\n    def __init__(self, name):\n        self.name = name\n\ncamp = Camp("Pine")\nprint(camp.name)` produces `Pine`. It shows constructor input surviving as instance state.
- **Starter code:**

```python
class Explorer:
    def __init__(self, name):
        # Store name on this object.
        pass

explorer = Explorer("Mira")
print(explorer.name)
```

- **Challenge:** Initialize the `name` attribute.
- **Validation:** Require `__init__(self, name)`, assignment to `self.name` from parameter. Visible `Mira`; hidden instances with `Ada` and `Sol` expose matching names.
- **Hints:** "`self` is the instance being initialized."; "Create an attribute with a dot."; "The assignment is `self.name = name`."
- **Common mistakes:** `name = name` -> "Store the value on `self` so it remains after initialization."; Missing self parameter -> "Instance methods receive `self` first."
- **Success:** "Each explorer can now carry a different name."

### Level 43 - Add Methods

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Define an instance method that reads object state and returns a value.
- **Permitted concepts:** L1-L42 plus instance methods.
- **Teaching copy - What:** "A method is a function defined inside a class. It receives `self`, so it can use that instance's attributes."
- **Teaching copy - Why:** "Methods keep behavior next to the data it uses."
- **Example:** `class Lamp:\n    def __init__(self, color):\n        self.color = color\n    def label(self):\n        return f"Lamp: {self.color}"\nprint(Lamp("blue").label())` produces `Lamp: blue`. It shows a method reading its own instance.
- **Starter code:**

```python
class Explorer:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        # Return I am NAME
        pass

explorer = Explorer("Mira")
print(explorer.introduce())
```

- **Challenge:** Return the introduction from the method.
- **Validation:** Require method `introduce(self)`, attribute read `self.name`, and return f-string. Visible `I am Mira`; hidden objects `Explorer("Ada").introduce()` and `Explorer("Bo").introduce()`.
- **Hints:** "Read the existing attribute through `self`."; "This method returns text instead of printing."; "Return `f\"I am {self.name}\"`."
- **Common mistakes:** Using bare `name` -> "The name belongs to the object; read `self.name`."; Calling method on class -> "Call it on an instance such as `explorer`."
- **Success:** "The object can now speak from its own state."

### Level 44 - Change Object State

- **Type / reward:** Lesson, 10 XP.
- **Objective:** Update an attribute in one method and read it through another.
- **Permitted concepts:** L1-L43 plus mutable object state.
- **Teaching copy - What:** "Methods can change attributes on `self`. Later method calls see the updated state on that same instance."
- **Teaching copy - Why:** "Stateful objects model counters, players, inventories, and other things that change."
- **Example:** `class Lamp:\n    def __init__(self):\n        self.fuel = 0\n    def refill(self, amount):\n        self.fuel += amount\nlamp = Lamp()\nlamp.refill(4)\nprint(lamp.fuel)` produces `4`. It shows a method changing state that a later read can observe.
- **Starter code:**

```python
class Counter:
    def __init__(self):
        self.count = 0

    def add(self, amount):
        # Increase count by amount.
        pass

    def total(self):
        # Return count.
        pass

counter = Counter()
counter.add(2)
counter.add(3)
print(counter.total())
```

- **Challenge:** Make the methods update and return state.
- **Validation:** Require augmented assignment to `self.count` using `amount` and return of `self.count`. Visible `5`; hidden fresh counters with additions `[1] -> 1`, `[4,6] -> 10`, and independent instances remain independent.
- **Hints:** "Change the attribute, not a local variable."; "The add method uses the incoming amount."; "Use `self.count += amount`, then return `self.count` in `total`."
- **Common mistakes:** All instances share a global count -> "Initialize and update state on `self`."; `total` prints -> "Return the value so callers can use it."
- **Success:** "The counter remembers every update."

### Level 45 - Checkpoint: Quest Pack Class

- **Type / reward:** Checkpoint, 30 XP, Object Builder badge.
- **Objective:** Build a class backed by a dictionary, with methods that update and summarize state.
- **Permitted concepts:** L1-L44 only.
- **Teaching copy - What:** "A practical class owns its data, exposes clear methods, and keeps repeated update logic in one place."
- **Teaching copy - Why:** "This is the core model for the final project."
- **Example:** `class Scoreboard:\n    def __init__(self):\n        self.scores = {}\n    def add(self, name, score):\n        self.scores[name] = score\nboard = Scoreboard()\nboard.add("Ada", 4)\nprint(board.scores["Ada"])` produces `4`. It models dictionary state without solving duplicate accumulation or total.
- **Starter code:**

```python
class QuestPack:
    def __init__(self):
        # Start an empty inventory dictionary.
        pass

    def add(self, item, quantity):
        # Add a new item or increase its existing quantity.
        pass

    def total(self):
        # Return the sum of all quantities by looping over item keys.
        pass

pack = QuestPack()
pack.add("water", 2)
pack.add("rope", 1)
pack.add("water", 3)
print(pack.inventory["water"])
print(pack.total())
```

- **Challenge:** Complete all three methods.
- **Validation:** Require class/initializer, `self.inventory` dictionary, conditional membership update, loop over inventory keys plus key lookup for total, and returns. Visible `5\n6`. Hidden: empty total 0; duplicate item accumulates; two instances have independent dictionaries; arbitrary item names and positive quantities work.
- **Hints:** "Create `{}` in `__init__`."; "In `add`, check whether item is already a key before assigning or increasing."; "In `total`, start at zero, loop over `self.inventory`, and add `self.inventory[item]`."
- **Common mistakes:** Duplicate replaces quantity -> "Existing items must increase, not restart."; Inventory defined on class -> "Create a new dictionary on each `self` inside `__init__`."
- **Success:** "The QuestPack model is ready for the final expedition."

## Unit 10 - Final Expedition: Quest Pack Tracker

Levels 46-50 are one cumulative project. On first entry to levels 47-50, the editor starts from the previous project's passing snapshot and appends the new stage scaffold. Reset restores that snapshot plus the current scaffold. A passing replay updates its own snapshot but never silently overwrites a later draft.

### Level 46 - Project: Parse Quantities

- **Type / reward:** Project lesson, 10 XP.
- **Objective:** Build a reusable parser that accepts positive whole-number text and rejects other values.
- **Permitted concepts:** L1-L45; no new syntax.
- **Teaching copy - What:** "A project starts with one small boundary function. Parsing in one place keeps invalid external data away from the rest of the program."
- **Teaching copy - Why:** "Reliable projects separate input cleanup from core behavior."
- **Example:** `def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return 0\n    if age < 0:\n        return 0\n    return age\nprint(parse_age("9"))` produces `9`. It demonstrates boundary parsing with a different rule and name.
- **Starter code:**

```python
def parse_quantity(text):
    # Return a positive int.
    # Return 0 for conversion failure, zero, or a negative value.
    pass

```

- **Challenge:** Complete the project parser.
- **Validation:** Require function, targeted `ValueError`, `int`, positive comparison, and returns. The visible call assertion is `parse_quantity("3") == 3` and `parse_quantity("bad") == 0`; hidden `"1" -> 1`, `"12" -> 12`, `"0" -> 0`, `"-4" -> 0`, and `"two" -> 0`. Top-level stdout must be empty.
- **Hints:** "Convert inside try/except first."; "After conversion, reject values below 1."; "Return 0 on both invalid paths and the quantity otherwise."
- **Common mistakes:** Negative value returned -> "Only positive quantities enter the pack."; Bare except -> "Catch conversion failure with `ValueError`."
- **Success:** "Project stage one complete: quantities are trustworthy."

### Level 47 - Project: Build QuestPack

- **Type / reward:** Project lesson, 10 XP.
- **Objective:** Add the `QuestPack` data model to the cumulative project.
- **Permitted concepts:** L1-L46; no new syntax.
- **Teaching copy - What:** "The model owns the project's inventory and all rules for changing it. Other functions should ask the model to add or total items."
- **Teaching copy - Why:** "One owner for state prevents update rules from being duplicated."
- **Example:** `class Basket:\n    def __init__(self):\n        self.food = {}\n    def add(self, name, amount):\n        self.food[name] = amount\nbasket = Basket()\nbasket.add("apple", 2)\nprint(basket.food["apple"])` produces `2`. It shows a smaller model with different data and no duplicate rule.
- **Starter append:**

```python

class QuestPack:
    def __init__(self):
        # Create an empty inventory dictionary.
        pass

    def add(self, item, quantity):
        # Add or accumulate quantity.
        pass

    def total(self):
        # Sum and return all quantities.
        pass
```

- **Challenge:** Preserve the level 46 parser and complete the class.
- **Validation:** Re-run all level 46 tests, then all level 45 class behavior tests. `QuestPack.add` accepts the positive quantities supplied to it; rejecting invalid parsed rows is solely the loader's responsibility in level 48. Top-level stdout must be empty.
- **Hints:** "Reuse the class pattern from the checkpoint."; "Each instance needs `self.inventory = {}`."; "Update existing keys in `add`; loop over values in `total`."
- **Common mistakes:** Deleting parser -> "Final-project stages accumulate; keep the earlier function."; Storing one total only -> "The report needs item names and quantities, so retain the dictionary."
- **Success:** "Project stage two complete: the pack owns its inventory."

### Level 48 - Project: Load Entries

- **Type / reward:** Project lesson, 10 XP.
- **Objective:** Process a list of `(name, quantity_text)` tuples through the parser and model.
- **Permitted concepts:** L1-L47; no new syntax.
- **Teaching copy - What:** "An orchestration helper connects existing pieces. It loops over entries, parses each quantity, ignores invalid rows, and delegates valid updates to the model."
- **Teaching copy - Why:** "Small connectors keep parsing and storage responsibilities separate."
- **Example:** `def parse_age(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\ndef load_people(rows):\n    kept = []\n    for name, age_text in rows:\n        age = parse_age(age_text)\n        if age > 0:\n            kept.append((name, age))\n    return kept\nprint(load_people([("Ada", "9"), ("Bo", "bad")]))` produces `[('Ada', 9)]`. It demonstrates a complete connector delegating validation and collection updates with different domain names.
- **Starter append:**

```python

def load_entries(pack, entries):
    # Unpack each (name, quantity_text) tuple.
    # Parse the quantity.
    # Add only positive quantities.
    # Return pack.
    pass
```

- **Challenge:** Preserve prior code and complete the loader.
- **Validation:** Re-run levels 46-47 contracts. Visible setup binds `[("water","2"),("rope","1"),("water","3")]`, snapshots it, constructs `QuestPack` as `pack`, calls `load_entries` as `result`, then calls `pack.total()` as `total`. `bindingValue`, `sameIdentity`, and `notMutated` assertions require inventory `{"water":5,"rope":1}`, total 6, `result is pack`, and unchanged entries. Hidden invalid `"bad"`, `"0"`, and negative entries are ignored; top-level stdout must be empty.
- **Hints:** "A for loop can unpack `name, quantity_text` directly."; "Call `parse_quantity` for every row."; "Only call `pack.add` when quantity is greater than zero."
- **Common mistakes:** Adding invalid rows with zero -> "Invalid entries should not become inventory keys."; Reimplementing parser -> "Call the helper from level 46 instead of duplicating it."
- **Success:** "Project stage three complete: raw entries become clean inventory."

### Level 49 - Project: Save a Report

- **Type / reward:** Project lesson, 10 XP.
- **Objective:** Write a deterministic report using the model, dictionary iteration, and `math.ceil`.
- **Permitted concepts:** L1-L48; no new syntax.
- **Teaching copy - What:** "A report function reads model state without changing it, formats each item, calculates a derived value, and writes one predictable file."
- **Teaching copy - Why:** "Separating output keeps the model reusable and makes reports easy to test."
- **Example:** `import math\nscores = {"Ada": 4, "Sol": 7}\nwith open("scores.txt", "w") as file:\n    file.write("Scores\\n")\n    for name, score in scores.items():\n        file.write(f"{name}: {score}\\n")\n    file.write(f"Groups: {math.ceil(11 / 5)}\\n")` produces no stdout and writes `Scores\nAda: 4\nSol: 7\nGroups: 3\n`. It demonstrates reporting with different data and labels.
- **Starter append:**

```python

import math

def save_report(pack, filename="pack_report.txt"):
    # Write:
    # Quest Pack
    # one "name: quantity" line per inventory entry
    # Total: VALUE
    # Days: ceil(total / 3)
    pass
```

- **Challenge:** Preserve prior code and write the exact report with a final newline.
- **Validation:** Re-run levels 46-48. Require allowlisted `math`, `math.ceil`, constrained write file, dictionary `.items()` iteration, f-strings, and `notMutated` on the pack inventory. The visible `fileExact` assertion for water 5 then rope 1 is `Quest Pack\nwater: 5\nrope: 1\nTotal: 6\nDays: 2\n`. Hidden empty pack -> heading, total 0, days 0; total 7 -> days 3; custom safe filename works. Top-level stdout must be empty.
- **Hints:** "Open the provided filename in write mode."; "Write the heading, loop lines, total, then days."; "Calculate days with `math.ceil(pack.total() / 3)`."
- **Common mistakes:** Missing final newline -> "Every report line, including Days, ends with `\\n`."; Sorting items -> "Keep dictionary insertion order; no sorting concept is required."
- **Success:** "Project stage four complete: the pack can publish a report."

### Level 50 - Final Checkpoint: Quest Pack Tracker

- **Type / reward:** Final checkpoint, 50 XP, Python Trailblazer badge.
- **Objective:** Orchestrate the complete project and demonstrate it with mixed valid, invalid, and duplicate entries.
- **Permitted concepts:** L1-L49; no new syntax.
- **Teaching copy - What:** "A complete small project is a group of focused parts with a clear flow: parse input, update a model, create a report, and return the result."
- **Teaching copy - Why:** "You now have the tools to build and test beginner Python projects independently."
- **Example:** `def save_lines(lines, filename):\n    with open(filename, "w") as file:\n        for line in lines:\n            file.write(f"{line}\\n")\ndef run(lines):\n    save_lines(lines, "people.txt")\n    with open("people.txt") as file:\n        return file.read().strip()\nprint(run(["Ada: 9"]))` produces `Ada: 9`. It shows a complete create-call-read-return orchestration with different data.
- **Starter append:**

```python

def main(entries, filename="pack_report.txt"):
    # Create a QuestPack.
    # Load entries.
    # Save the report.
    # Read, strip the final newline, and return the report text.
    pass

demo_entries = [
    ("water", "2"),
    ("berries", "bad"),
    ("rope", "1"),
    ("water", "3"),
]
print(main(demo_entries))
```

- **Challenge:** Complete `main` without rewriting the helpers. The visible output must be:

```text
Quest Pack
water: 5
rope: 1
Total: 6
Days: 2
```

- **Validation:** Re-run every project-stage contract. Require `main(entries, filename=...)`, one `QuestPack`, exact `callOrder` of `load_entries` then `save_report`, constrained read-back, `.strip()`, and returned text. Hidden end-to-end cases cover empty entries, all-invalid entries, duplicate items, custom filename, total not divisible by 3, `sameIdentity` where relevant, and independent repeated calls. Verify no network, JS bridge, absolute path, traversal, or unexpected file. Visible stdout exact. Passing code is saved as the capstone snapshot.
- **Hints:** "The helpers already do the difficult work; main only connects them."; "Create, load, save, then open the same filename for reading."; "Inside the read-mode with block, return `file.read().strip()`."
- **Common mistakes:** Printing inside main and returning nothing -> "The function must return report text so callers decide how to display it."; Rebuilding logic -> "Call the tested helpers instead of duplicating parsing, adding, or reporting."
- **Success:** "Expedition complete. You built and tested a real Python project."

## 6. Progression, navigation, and state

### 6.1 Gating invariants

- Initial state unlocks only level 1.
- Passing level N unlocks N+1; passing level 50 unlocks nothing further.
- `highestUnlockedLevelId` may increase by at most one and only from a verified pass.
- Replaying an earlier level never relocks later content.
- A selected level must be at most `highestUnlockedLevelId`.
- Invalid persisted state is repaired to the nearest valid prefix; it never unlocks gaps.
- The Next action is disabled until the current level is completed.
- Completed levels remain selectable and runnable.

These are application invariants, not tamper resistance. A learner who deliberately fabricates a structurally valid contiguous completion history in developer tools can bypass local progression; no server or secret exists to distinguish that from genuine local state.

### 6.2 Navigation

- Desktop: persistent trail map grouped into ten unit segments.
- Mobile: a compact current-unit strip plus a "All levels" drawer.
- Level nodes always show number and state text/icon: current, completed, available, or locked. Color is supplemental.
- Locked nodes expose their unit and level number but not challenge details.
- Previous/Next buttons follow sequential order; Previous is always available after level 1.
- Browser Back does not discard code. The selected level is reflected in a hash such as `#level=12`; illegal hashes are normalized to the highest unlocked level.
- Unit-complete overlay offers "Rest here" and "Continue to level N".

### 6.3 Draft and retry behavior

- Editor changes auto-save after 400 ms of inactivity and on level navigation.
- Run also saves immediately and increments attempts once.
- Failed runs preserve code and scroll/focus feedback, not the editor.
- "Reset starter" opens a confirmation only when the current draft differs from its resolved starter.
- A reset changes the draft only; it does not change attempts, hints, XP, completion, or unlocks.
- A completed level may be edited and failed without losing completion; its immutable `passingCode` remains the last code that passed.
- Re-passing a project stage increments that stage snapshot's integer revision and stores the new passing code. Existing downstream drafts are never overwritten automatically.
- A project draft records the upstream snapshot level and revision from which it was created. "Use latest previous stage" appears only when the immediately previous stage's current revision is greater than the draft's recorded base revision.
- "Use latest previous stage" opens a confirmation explaining that the current draft will be replaced. Confirming replaces the entire draft with the latest upstream snapshot plus the current level's authored append scaffold and updates its lineage. Cancel leaves every byte unchanged.

### 6.4 Persisted schema

Storage key: `teaching-myself:python-quest:v1`.

```js
{
  schemaVersion: 1,
  onboardingComplete: true,
  currentLevelId: 2,
  highestUnlockedLevelId: 2,
  completed: {
    "1": {
      passedAt: "2026-07-28T10:00:00.000Z",
      attemptsAtPass: 1,
      hintsUsed: 0,
      xpAwarded: 10,
      passingCode: "print(\"Hello, Python!\")\n",
      projectRevision: null
    }
  },
  drafts: {
    "1": {
      code: "current editable code",
      updatedAt: "2026-07-28T10:01:00.000Z",
      baseSnapshot: null
    },
    "2": {
      code: "current level 2 code",
      updatedAt: "2026-07-28T10:02:00.000Z",
      baseSnapshot: null
    }
  },
  attempts: { "1": 1 },
  revealedHints: { "1": 0 },
  projectSnapshots: {},
  xp: 10,
  badges: [],
  settings: {
    motion: "system",
    fontScale: "normal"
  }
}
```

Load rules:

- Parse in a try/catch and validate every field.
- Unknown fields are ignored.
- Missing fields use defaults.
- Completion IDs outside 1-50 are dropped.
- A valid completion record requires a bounded string `passingCode`; records without one are discarded rather than treated as proof of completion.
- `projectRevision` is null for levels 1-45 and a positive integer for completed levels 46-50. A project completion with a missing/invalid revision is discarded, and the contiguous completion prefix is truncated before that level.
- XP and badges are recomputed from valid completion records, not trusted from storage.
- Draft `code` and project snapshot `code` are capped at 20 KiB each. Timestamps must parse as ISO-8601 strings or are replaced at the next save.
- A project snapshot has exact shape `{ code, revision, savedAt }`, where revision is a positive integer.
- A project draft `baseSnapshot` is either null or `{ levelId, revision }`; only the immediately prior project stage is valid.
- Allowed setting values are `motion: "system" | "full" | "reduced"` and `fontScale: "normal" | "large"`. Invalid values use `system` and `normal`; large means 115% root UI type size while code remains user-zoom controlled.
- On storage exception or quota error, continue in memory and show a persistent, non-blocking "Progress cannot be saved in this browser session" notice.

Project snapshot repair uses the completion record as authority:

- For every valid completed project level, compare `projectSnapshots[levelId]` with `completed[levelId].passingCode` and `.projectRevision`.
- If the snapshot is missing, malformed, has different code, or has a different revision, reconstruct it as `{ code: passingCode, revision: projectRevision, savedAt: passedAt }`.
- A draft whose `baseSnapshot` references an impossible level/revision keeps its code but is repaired to `{ levelId: immediatelyPriorStage, revision: 0 }`, which makes "Use latest previous stage" available without silently replacing work.
- Because project completions require valid passing code and revision, levels 47-50 always have a reconstructable prior source after completion-prefix repair.

Project snapshot rules:

- On the first open of level 46, resolve its inline starter and set `baseSnapshot: null`.
- On the first open of levels 47-50, create the draft from the immediately prior project's passing snapshot plus the current `starter.append`; record that prior `{ levelId, revision }`.
- Reset on levels 47-50 uses the immediately prior snapshot's current revision plus the authored append and requires the same destructive-draft confirmation.
- A successful project run computes the next revision once, then stores `completed[levelId].passingCode`, `completed[levelId].projectRevision`, and the matching `projectSnapshots[levelId]` in one reducer transition and one storage write.
- Snapshot revision starts at 1 and increments on every later pass of that level.

### 6.5 Full reset

Settings contains "Reset all progress". An accessible confirmation dialog states exactly what will be removed. Confirming clears the one app storage key, in-memory state, drafts, snapshots, hints, attempts, XP, and badges, then returns to onboarding. It does not clear unrelated origin storage. Cancel is the initial focus and Escape cancels.

## 7. Onboarding and interaction model

### 7.1 First visit

The app shell loads immediately. The opening card says:

> Learn Python by writing it. Fifty short missions lead from your first print to a complete Quest Pack Tracker. Your code runs on this device, and progress stays in this browser.

It shows three steps:

1. Read one tiny lesson.
2. Change the starter code and press Run.
3. Pass the checks to unlock the next mission.

Primary action: `Start level 1`. Secondary disclosure: `How code running works`. Starting marks onboarding complete and begins runtime initialization. The first lesson remains readable while Pyodide loads.

### 7.2 Runtime states

- **Not started:** "Python engine starts when your quest begins."
- **Loading:** Determinate asset progress if available; otherwise a calm spinner and "Loading Python on this device..."
- **Ready:** Run enabled; badge "Python ready".
- **Running:** Run becomes Stop; editor remains visible but read-only for that request.
- **Stopping:** "Stopping this run..."
- **Restarting after Stop or timeout:** "That run was stopped. Rebuilding the Python workspace..."
- **Failed:** Run disabled, editor/drafts available, Retry runtime button, technical diagnostic disclosure.

The UI never says "sandboxed securely" without qualification. The disclosure says execution is isolated from the page in a Worker and virtual filesystem, but the app is intended for the learner's own code, not hostile code from strangers.

### 7.3 Run and output

- Primary button label is Run; keyboard shortcut is Cmd/Ctrl+Enter.
- While running, the same control becomes Stop.
- Simulated input appears in a separate transcript block as `Prompt` and `Answer` rows; supplied answers are not counted as stdout.
- Stdout and stderr are visually and semantically separate.
- Empty output displays `(no output)`.
- A successful visible run followed by hidden checking says "Example passed. Checking another input..." before final feedback.
- Output is plain text rendered with `textContent`; learner output is never inserted as HTML.

### 7.4 Feedback

- Success card states exactly what passed, XP awarded only on first completion, and the next action.
- Failure card starts with one direct sentence, highlights expected versus actual visible output when safe, and offers Run again and Show hint.
- No message uses shame, sarcasm, "easy", or "obvious".
- Confetti is a small CSS-only burst contained within the success card, at most 700 ms, and disabled under reduced motion.
- Checkpoint completion adds the badge to the map and shows a short unit recap.

### 7.5 Settings

The Settings dialog contains two immediate, persisted radio groups and one destructive action:

- Motion: `Follow system`, `Full motion`, `Reduced motion`.
- Text size: `Normal`, `Large (115%)`.
- `Reset all progress`, which opens the separate confirmation flow from section 6.5.

Changing a radio dispatches `SETTINGS_CHANGED` with validated `motion` and/or `fontScale`, updates root data attributes, and saves immediately. There is no Save button, and closing the dialog does not roll back a selected setting. The dialog also states that browser zoom remains available.

## 8. Visual and responsive design

### 8.1 Visual direction

The interface is a bright expedition field journal, not a dark terminal dashboard.

- **Background:** warm sand with a subtle topographic contour pattern generated in CSS.
- **Ink:** deep navy for body text and outlines.
- **Primary:** Python blue for current actions and map trail.
- **Reward:** sun yellow for XP and checkpoint markers.
- **Success:** forest green.
- **Error:** brick red.
- **Accent:** coral for selected hints and project-stage markers.
- **Cards:** warm paper with a crisp 2 px ink edge and an offset shadow, like field notes placed on a map.
- **Shape language:** clipped corner on mission cards, circular map nodes, rectangular controls with modest 10 px corners. Avoid a screen full of interchangeable pills.
- **Illustration:** CSS line-art compass and trail markers only; no downloaded decorative image dependency.

Token values:

```css
--sand-0: #fffaf0;
--sand-1: #f4e7c8;
--paper: #fffdf7;
--ink: #14213d;
--ink-muted: #516079;
--python-blue: #2867b2;
--sun: #f2bf3b;
--forest: #24765a;
--brick: #b64132;
--coral: #e56b55;
--focus: #0b74de;
--shadow-ink: rgba(20, 33, 61, 0.18);
```

Typography is bundled and works offline:

- Display headings: `@fontsource/fraunces@5.3.0`, weight 700, Latin subset.
- Body/UI: `@fontsource/atkinson-hyperlegible@5.3.0`, weights 400 and 700, Latin subset.
- Code/output: `@fontsource/ibm-plex-mono@5.3.0`, weights 400 and 600, Latin subset.

### 8.2 Desktop layout, 1180 px and above

- Top bar: product mark, unit name, XP, 50-level progress, Settings.
- Left column, 250 px: sticky trail map and unit selector.
- Center column, minmax 440-650 px: mission lesson and challenge.
- Right column, minmax 380-520 px: sticky editor, controls, console, and feedback.
- Lesson and editor start at the same vertical baseline.
- The console expands to 40vh before internal scrolling.

### 8.3 Tablet layout, 768-1179 px

- Top map becomes a horizontal unit strip.
- Two columns: mission 42%, editor/results 58%.
- Map drawer contains all 50 nodes.
- Sticky Run controls remain at the bottom of the editor card, not the viewport.

### 8.4 Mobile layout, 360-767 px

Order is:

1. top progress and current level;
2. mission/lesson;
3. example;
4. challenge criteria;
5. editor;
6. Run/Reset controls;
7. console;
8. feedback/hints;
9. Previous/Next.

The code editor is at least 260 px high, controls are at least 44 by 44 px, and no horizontal page scrolling occurs. Code and output may scroll horizontally inside their own containers. The all-level map opens as a full-height dialog.

### 8.5 Motion

- Initial load: map trail draws once over 450 ms and cards reveal with a 60 ms stagger.
- Pass: success card lifts 4 px and reward marks appear over 500-700 ms.
- Navigation: 160 ms opacity/translate transition.
- `prefers-reduced-motion: reduce` or setting `motion: "reduced"` removes transforms, confetti, stagger, and animated scrolling; state changes remain immediate.

## 9. Execution isolation and capability policy

### 9.1 Threat model

Protected:

- main-thread responsiveness;
- application DOM and direct window access;
- host filesystem;
- accidental browser-network access;
- accidental package installation and JavaScript bridge use;
- runaway output, input requests, file writes, and common infinite loops;
- cross-attempt namespace and virtual-file contamination.

Not promised:

- safety against a determined adversary exploiting Python introspection or a browser/Pyodide vulnerability;
- multi-user isolation;
- secrecy of client-shipped tests;
- native process-level resource accounting.

The app executes only code typed by the local learner. No secrets, credentials, or privileged APIs exist in the worker origin.

### 9.2 Worker lifecycle

- Create with `new Worker(new URL("./runner.worker.js", import.meta.url), { type: "module" })`.
- Load pinned, same-origin Pyodide assets once.
- Initialize the Python harness once.
- Execute each case in a new globals dictionary and a newly created virtual directory.
- Remove the directory after the case, even on failure.
- Destroy all `PyProxy` values in `finally`.
- After every learner Stop, soft timeout, hard timeout, or Worker error, terminate the Worker, reject or settle the pending request with its exact status, create a fresh Worker, and reload runtime before enabling Run. Normal syntax/runtime failures do not rebuild the Worker because every case already receives fresh globals and files.

### 9.3 Timeout and stopping

- Dev and preview servers send `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`.
- When `crossOriginIsolated` and `SharedArrayBuffer` are available, provide an interrupt buffer and write signal value `2` for Stop or soft timeout.
- Regular attempt soft budget: 3 seconds across visible and hidden cases.
- Checkpoint/project soft budget: 5 seconds.
- Hard deadline: soft budget plus 1 second. At the hard deadline, terminate the Worker unconditionally.
- With an interrupt buffer, Stop or soft timeout first signals `2`; whether the Worker responds with `KeyboardInterrupt` or reaches the hard deadline, the client then terminates and rebuilds it.
- If `SharedArrayBuffer` is unavailable, Stop terminates immediately and timeout terminates at the soft budget.
- Loading Pyodide has a separate 30-second startup deadline with Retry.

Runtime client states are exactly `idle -> loading -> ready -> running`. A normal result returns `running -> ready`. Stop or any timeout follows `running -> stopping -> restarting -> loading -> ready` (or `failed` if reload fails). A Worker crash follows `running -> restarting -> loading -> ready|failed`. Run is disabled in every state except `ready`.

### 9.4 Resource limits

- Learner source: 20 KiB maximum.
- Captured stdout: 16 KiB per case and 64 KiB per attempt.
- Captured stderr/traceback: 16 KiB per case.
- Input calls: at most 8 per case; further calls raise `EOFError`.
- Files: at most 8 learner files per case, 64 KiB combined, 32 KiB per file.
- Safe filenames: relative POSIX paths under the assigned workspace; no absolute paths, `..`, NUL, device paths, or symlinks.
- Cases per level: maximum 6.
- Run queue: one active request; a new click cannot enqueue another.

### 9.5 Python environment

The harness:

- uses `ast.parse` before compilation;
- supplies a restricted builtins mapping appropriate to the current level;
- replaces `input` with a deterministic queue recorder;
- replaces `open` with a path- and quota-checking wrapper only on file-enabled levels;
- replaces `__import__` with an allowlist wrapper only on module-enabled levels;
- captures stdout and stderr separately;
- compiles with filename `<level-N>`;
- sets `__name__` to `"__main__"`;
- restores working directory and runtime hooks after each case.

Allowed imports by the end of the course are only `math`, `random`, and `statistics`. Imports of `js`, `pyodide`, `micropip`, `os`, `sys`, `pathlib`, `subprocess`, `socket`, `urllib`, `requests`, `webbrowser`, and every unlisted module fail policy validation. Dynamic import spellings and access to `__import__` fail AST/name validation.

Always-disallowed calls/names include `eval`, `exec`, `compile`, `globals`, `locals`, `vars`, `getattr`, `setattr`, `delattr`, `breakpoint`, `help`, and dunder-introspection attributes other than the exact class methods `__init__` and harness-provided `__name__`.

After Pyodide startup, worker-global `fetch`, `WebSocket`, `EventSource`, `XMLHttpRequest`, and `indexedDB` references are removed where configurable. The worker message sender is retained only in module closure, not exposed in learner globals. These are defense-in-depth controls; the restricted import and AST policy is the primary accidental-use guard.

### 9.6 Virtual files

- Each case receives `/tmp/python-quest/<request-id>/<case-id>`.
- Seed files are written by the trusted harness before learner execution.
- Learner `open` resolves relative paths against that directory.
- The Emscripten filesystem is memory-only and is never mounted to the host or IDBFS.
- Files disappear after each case. File lessons explicitly explain this mission-scoped behavior.
- Hidden file assertions run before cleanup.

### 9.7 Streams and input

The implementation uses Pyodide's stream hooks or equivalent Python `io.StringIO` wrappers, but the public runner result is always:

```js
{
  requestId,
  status: "passed" | "failed" | "error" | "timeout" | "stopped",
  visible: {
    stdout,
    stderr,
    inputs: [{ prompt, answer }],
    error: { type, message, traceback } | null,
    durationMs,
    truncated
  },
  grading: {
    sourcePassed,
    visiblePassed,
    hiddenPassed,
    failureCode,
    feedbackKey
  }
}
```

Input prompts and supplied answers are recorded separately from stdout so grading is not distorted by browser prompt behavior. Each hidden case receives its own queue.

Before the final result, the Worker emits this message only when a visible case passed and at least one hidden case will run:

```js
{
  type: "progress",
  requestId,
  stage: "hidden-checking",
  completedCases: 1,
  totalCases: 3
}
```

The client ignores stale progress IDs. The UI renders exactly `Example passed. Checking another input...` for this stage. Levels with no hidden case emit no progress message.

### 9.8 CSP and headers

Development, preview, and documented static hosting use:

```text
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'wasm-unsafe-eval';
  worker-src 'self';
  connect-src 'self';
  style-src 'self' 'nonce-python-quest-codemirror';
  font-src 'self';
  img-src 'self' data:;
  object-src 'none';
  base-uri 'none';
  frame-ancestors 'none';
  form-action 'none'
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
```

No inline application script or authored style is required. CodeMirror's `style-mod` dependency is the sole generated-style exception. `src/app/security.js` exports the fixed local-app nonce `python-quest-codemirror`; `vite.config.js` imports it for the CSP header, and the editor supplies it through `EditorView.cspNonce.of(...)`. Browser tests assert that every generated CodeMirror style element has that nonce and that no CSP violation is logged.

## 10. Offline, degraded behavior, and compatibility

### 10.1 Offline behavior

- After `npm ci` and `npm run build`, all app, font, CodeMirror, Pyodide core, and standard-library assets are local.
- With the local server running, the app requires no internet connection.
- No service worker is required for version one because the product is explicitly local and self-hosted; omitting it avoids stale curriculum/runtime caches.
- The README explains that a server is required even though internet access is not.

### 10.2 Runtime failure

If WebAssembly, Worker, or Pyodide initialization fails:

- onboarding, map, lesson copy, examples, editor, drafts, hints, and settings remain available;
- Run is disabled with a Retry Python button;
- no level can pass without real execution;
- a diagnostic lists browser, feature checks, and asset error without exposing local data;
- reloading does not erase work.

### 10.3 Browser support

Target:

- latest two stable desktop releases of Chrome/Edge, Firefox, and Safari;
- latest stable iOS Safari and Chrome Android for the mobile layout;
- official Pyodide minimum floor is not lower than Chrome/Firefox 112 and Safari 16.4, but the project tests current Playwright engines rather than promising indefinite old-browser support.

Required features:

- WebAssembly;
- ES modules and module Workers;
- Promises, `structuredClone`, and `localStorage`.

`SharedArrayBuffer` is an enhancement. Hard Worker termination keeps Stop/timeout functional without it. Internet Explorer and embedded legacy webviews are unsupported.

## 11. Accessibility

Target WCAG 2.2 AA for authored UI.

- Semantic landmarks: header, nav, main, complementary, and footer.
- One visible `h1`; level title is `h2`; lesson sections use ordered heading levels.
- Every icon has text or an accessible name.
- Current/complete/locked states use text and shape, never color alone.
- Minimum 4.5:1 normal-text contrast and 3:1 large text/UI component contrast.
- Visible 2 px focus indicator with 2 px offset.
- All controls keyboard-operable; logical tab order follows visual order.
- Cmd/Ctrl+Enter runs; Escape closes dialogs; editor Tab inserts four spaces and Shift+Tab unindents without trapping focus because Ctrl+M toggles tab-focus mode and an instruction is announced.
- Runtime and pass status use `aria-live="polite"`; execution errors use `role="alert"` only after a user-triggered run.
- Output uses a labeled `pre` region and remains selectable.
- Expected and actual output labels precede their text.
- 200% zoom preserves functionality without two-dimensional page scrolling.
- Touch targets are at least 44 px.
- System reduced-motion and app override are honored.
- CodeMirror's accessible content DOM is retained; syntax color is not the only indicator.
- Automated axe checks are supplemented by keyboard and VoiceOver spot checks.

## 12. Content and source schemas

### 12.1 Concept record

```js
{
  id: "C_PRINT",
  unlockLevel: 1,
  label: "print()",
  astMatchers: [{ node: "Call", callee: "print" }],
  coachingMessage: "..."
}
```

### 12.2 Level record

```js
{
  id: 1,
  slug: "first-message",
  unitId: 1,
  kind: "lesson", // lesson | checkpoint | project | final
  title: "First Message",
  objective: "...",
  permittedThroughLevel: 1,
  introducedConcepts: ["C_PRINT", "C_STRING_LITERAL"],
  lesson: {
    what: "...",
    why: "...",
    example: {
      code: "...",
      stdout: "...",
      explanation: "The example uses the new idea with different data from your mission."
    }
  },
  challenge: {
    brief: "...",
    constraints: ["..."],
    starter: {
      kind: "inline", // inline | carry-forward
      code: "...",
      fromLevelId: null,
      append: ""
    },
    visibleCaseId: "visible",
    validationId: "level-01",
    hints: ["...", "...", "..."],
    feedback: {
      mistakeCode: "Authored message"
    },
    success: "..."
  },
  reward: { xp: 10, badgeId: null },
  estimatedMinutes: 6 // assigned from the exact kind defaults in section 3.3
}
```

`example.explanation` is required in normalized records. Unless a level entry in section 5 supplies a different final sentence after its stated output, the level constructor uses exactly: `The example uses the new idea with different data from your mission.` This prevents content authors from inventing copy while avoiding fifty repetitive source literals.

### 12.3 Validation record

```js
{
  id: "level-01",
  policy: {
    permittedThroughLevel: 1,
    allowedImports: [],
    fileAccess: false
  },
  source: {
    require: [{ kind: "call", name: "print", min: 1, argCount: 1 }],
    forbid: []
  },
  cases: [
    {
      id: "visible",
      visibility: "visible",
      inputs: [],
      seedFiles: {},
      setup: [],
      assertions: [
        { type: "stdoutExact", value: "Hello, Python!" },
        { type: "inputsConsumed", count: 0 }
      ]
    }
  ]
}
```

Schema rules:

- Content and validation IDs are unique.
- Exactly one visible case exists per level.
- At least one case exists.
- Hints length is exactly three.
- Checkpoint IDs are exact multiples of five.
- Examples and starters parse under their permitted concept profile.
- Starters must fail their own level validation for a challenge reason, not a harness crash.
- Reference solutions are test-only fixtures, never imported into production code.
- Every source matcher and case assertion uses only the closed kinds defined in section 4.2.

## 13. Authoritative source structure

```text
/Users/tnt/teaching-myself/
  .gitignore
  .prettierignore
  README.md
  eslint.config.js
  package.json
  package-lock.json
  playwright.config.js
  scripts/
    check-build-budgets.mjs
  index.html
  vite.config.js
  src/
    main.js
    app/
      bootstrap.js
      controller.js
      routing.js
      security.js
    curriculum/
      concepts.js
      schema.js
      index.js
      units/
        unit-01-base-camp.js
        unit-02-forked-path.js
        unit-03-looping-trail.js
        unit-04-supply-pack.js
        unit-05-map-room.js
        unit-06-function-forge.js
        unit-07-safety-cabin.js
        unit-08-module-observatory.js
        unit-09-workshop.js
        unit-10-final-expedition.js
      validations/
        unit-01.js
        unit-02.js
        unit-03.js
        unit-04.js
        unit-05.js
        unit-06.js
        unit-07.js
        unit-08.js
        unit-09.js
        unit-10.js
    editor/
      create-editor.js
      keymap.js
    grading/
      feedback.js
      result-normalizer.js
    persistence/
      defaults.js
      progress-store.js
      migrations.js
    runtime/
      protocol.js
      runner-client.js
      runner.worker.js
      harness.py.js
    state/
      reducer.js
      selectors.js
    ui/
      app-shell.js
      lesson-view.js
      trail-map.js
      editor-view.js
      console-view.js
      feedback-view.js
      dialog.js
      celebration.js
    styles/
      fonts.css
      tokens.css
      base.css
      layout.css
      components.css
      editor.css
      motion.css
  tests/
    fixtures/
      reference-solutions/
        level-01.py
        ...
        level-50.py
      near-misses/
        unit-01.js
        unit-02.js
        unit-03.js
        unit-04.js
        unit-05.js
        unit-06.js
        unit-07.js
        unit-08.js
        unit-09.js
        unit-10.js
    unit/
      tooling.test.js
      curriculum-schema.test.js
      concept-policy.test.js
      reducer.test.js
      progress-store.test.js
      feedback.test.js
      routing.test.js
      runtime-client.test.js
      editor.test.js
    browser/
      helpers/
        app-driver.js
      runtime.spec.js
      curriculum-reference.spec.js
      curriculum-near-miss.spec.js
      curriculum-content.spec.js
      progression.spec.js
      persistence.spec.js
      accessibility.spec.js
      responsive.spec.js
      degraded-runtime.spec.js
      performance.spec.js
  docs/
    superpowers/
      specs/
        2026-07-28-python-learning-game-design.md
      plans/
        2026-07-28-python-learning-game-implementation-plan.md
```

`harness.py.js` exports one JavaScript string containing trusted Python harness code; it is not learner curriculum. Unit content and validation are split together by change cadence and reviewability.

## 14. Test strategy

### 14.1 Static and unit tests

- Schema validates all 50 level and validation records.
- IDs, slugs, unit membership, checkpoints, rewards, and XP total are exact.
- Each starter parses, respects its concept profile, and fails grading.
- Each example parses and respects its concept profile.
- Every level has three hints, mistakes, and success copy.
- Reducer proves gating invariants and first-pass-only XP.
- Storage tests cover valid load, corrupt JSON, partial data, forged unlock gaps, quota errors, and migration.
- Routing tests prevent locked hash navigation.
- Feedback tests map every validator/error code to learner-facing copy.

### 14.2 Real-runtime browser tests

- Every reference solution passes all visible and hidden checks in real Pyodide.
- At least one near-miss per level fails; checkpoints have at least three near-misses.
- Every example executes in real Pyodide, produces its declared stdout, and respects its concept profile.
- Every resolved starter, including carry-forward project starters, fails its own validation for an authored challenge-failure code rather than syntax, policy, runtime, timeout, or harness failure.
- Input queues, stdout/stderr separation, tracebacks, namespace isolation, and deterministic random work.
- The level-11-valid infinite fixture `while 1 > 0:\n    1 + 1` is stopped and the rebuilt Worker passes the next normal run.
- Manual Stop works with SharedArrayBuffer and hard-termination fallback.
- Output/input/file quotas fail cleanly.
- `../`, absolute paths, `js`, `pyodide`, `micropip`, `eval`, and unlisted imports are rejected.
- One attempt cannot observe a prior attempt's variables or files.

### 14.3 End-to-end tests

- Onboarding to level 1.
- Fail leaves Next locked; pass unlocks exactly one level.
- Replay failure does not remove prior completion.
- Checkpoint awards correct XP/badge once.
- Hint reveal persists with no XP change.
- Draft auto-save and reload.
- Starter reset and full-progress reset.
- Project carry-forward, snapshots, and downstream-draft preservation.
- Runtime startup failure and retry.
- Keyboard-only run/navigation/dialog flow.
- Reduced-motion behavior.
- Desktop, tablet, 360 px mobile, and 200% zoom.

### 14.4 Manual acceptance pass

- VoiceOver on macOS Safari: onboarding, level navigation, editor, run, error, hint, success, dialog.
- Chrome, Firefox, and Safari current stable.
- iOS Safari and one Android Chromium device or emulator.
- Network disabled after local build: all runtime assets still load.
- CPU-throttled first load: UI remains responsive while Pyodide starts.

## 15. Performance and quality budgets

- App shell JavaScript, excluding Pyodide and CodeMirror chunks: <= 220 KiB gzip.
- Authored CSS: <= 80 KiB uncompressed.
- Main thread remains interactive during Python startup and execution.
- No main-thread task caused by authored code exceeds 100 ms under normal local hardware.
- Warm runtime initialization target: <= 5 seconds on a 2022 laptop; report actual measured median rather than failing CI on hardware variance.
- Normal regular-level attempt after ready: <= 500 ms median.
- No uncaught console errors in happy path.
- No external network requests after startup; expected count is zero for the self-hosted build.

`scripts/check-build-budgets.mjs` enforces the JavaScript and CSS size limits against the Vite manifest after build. `tests/browser/performance.spec.js` hard-fails on uncaught console/page errors and authored main-thread long tasks over 100 ms after shell readiness. It measures three cold runtime starts and five warm regular attempts, attaches both medians to the test report, and prints target comparisons; those timing targets are reported rather than hard-failed because CI hardware varies.

## 16. Acceptance criteria by area

### Curriculum

- All exact content in section 5 is represented in data.
- No starter already passes.
- No example is the challenge solution with renamed literals only.
- Hidden cases prevent fixed-answer shortcuts where dynamic behavior exists.
- Checkpoints require the current unit's major concepts.

### Experience

- A complete beginner can identify what to read, what to edit, and what to press without a tutorial video.
- Failure feedback identifies one next correction.
- Hint 1 does not reveal code; hint 3 does not reveal a complete solution.
- Progress and next goal are always visible.

### Runtime

- Worker, timeout, stream, input, policy, filesystem, and recovery contracts in section 9 are met.
- The app never claims adversarial security.
- The app works without internet once installed/built.

### Persistence

- Reload and browser restart preserve valid progress.
- Malformed, out-of-range, or non-contiguous local data cannot unlock content or create XP; deliberate fabrication of an otherwise valid contiguous history remains outside the threat model.
- Storage failure never destroys the active in-memory session.

### Accessibility and responsive behavior

- Automated checks report no serious or critical axe violations on core screens.
- Keyboard and screen-reader manual checks pass.
- No required control or text is clipped at defined breakpoints or 200% zoom.

## 17. Risks and fixed fallbacks

| Risk | Primary decision | Fallback |
|---|---|---|
| Pyodide startup is large | Self-host core assets and load in Worker after onboarding | Keep lessons/editor usable; Retry runtime |
| Infinite learner loop | Shared interrupt with 3/5 s budget | Hard terminate Worker at budget + 1 s |
| SharedArrayBuffer unavailable | Continue without soft interrupts | Stop/timeout terminates and rebuilds Worker |
| Restricted `exec` is bypassable | Local learner-only threat model, Worker, no secrets, AST/import/file guards | Document non-adversarial boundary; never expose this as a service |
| Hidden tests inspectable | Treat them as coaching integrity, not secrets | Source + multi-case behavior still discourages accidental hard-coding |
| localStorage corrupt/unavailable | Validate/recompute and use one versioned key | In-memory progress with visible warning |
| Mobile memory pressure | Lazy runtime start, one Worker, no package wheels | Read/edit mode remains available; recommend desktop diagnostic |
| File lesson confusion | Explicitly label files "mission workspace" | Show file assertions/result in feedback |
| Curriculum regression | Reference and near-miss suites for every level | Block merge/build verification |
| Project carry-forward overwrites work | Immutable pass snapshot per stage and separate downstream drafts | Explicit "Use latest previous stage" action |

## 18. Prior-draft reconciliation

The earlier prototype is not the implementation baseline. The authoritative implementation must correct these observed issues:

- It was written outside `/Users/tnt/teaching-myself`.
- Its README incorrectly claimed that opening `index.html` directly required no server.
- Many starters already contained complete passing answers.
- Several prompts asked the learner only to run unchanged code.
- Output-only checks allowed hard-coded answers and did not exercise hidden inputs.
- Raw word-boundary forbidden checks could reject words in strings or comments.
- The checkpoint at level 15 had starter output incompatible with its expected output.
- The file checkpoint forbade constructs its own lesson description discussed and allowed unrestricted virtual paths.
- Worker execution was not separated from all UI responsibilities in a modular architecture.
- Timeout handling relied only on a SharedArrayBuffer without specified cross-origin headers or a hard-kill fallback.
- It described a Worker and empty namespace as a secure sandbox without an explicit threat model.
- It loaded runtime and fonts from CDNs, preventing dependable offline use.
- It lacked complete progress reset, draft persistence, migration, accessibility, degraded-runtime, browser, and full-curriculum test contracts.

## 19. Technical references

- Pyodide official documentation, version `314.0.3`: `https://pyodide.org/en/314.0.3/`
- Pyodide Web Worker guidance: `https://pyodide.org/en/314.0.3/usage/webworker.html`
- Pyodide interruption requirements: `https://pyodide.org/en/314.0.3/usage/keyboard-interrupts.html`
- Pyodide stream APIs: `https://pyodide.org/en/314.0.3/usage/streams.html`
- Pyodide Vite/self-hosting guidance: `https://pyodide.org/en/314.0.3/usage/working-with-bundlers.html`
- Pyodide deployment files: `https://pyodide.org/en/314.0.3/usage/downloading-and-deploying.html`

These references support runtime mechanics only. This document is authoritative for product behavior and course content.
