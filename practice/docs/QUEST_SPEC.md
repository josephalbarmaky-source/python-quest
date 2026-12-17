# Quest authoring contract

This is the contract every quest in `content/quests/` must satisfy. Read it fully before
writing content, and read the exemplar quests in `content/quests/variables-village/` as
well. The automated gate (`tools/validate_content.py`) enforces the mechanical parts; the
review wave enforces the rest.

## 1. What a quest is

A quest is one small, self-contained Python exercise wrapped in a little story. The player
reads the lore and brief, edits the starter code, and runs it against a set of tests. The
reference solution must pass every test; the starter code must fail; every listed wrong
answer must fail at least one test.

One JSON file per quest: `content/quests/<region>/<id>.json`.

- Region ids and two-letter prefixes come from `content/world.json` (e.g. Variables
  Village = `variables-village`, prefix `vv`).
- Ids are `<prefix>-<three digits>`, e.g. `vv-007`.
- `order` is the quest's position in its region, 1-based and contiguous. **Never renumber
  or edit another author's quest file.** Your assignment tells you exactly which ids and
  orders are yours.

## 2. Schema

```json
{
  "schema": 1,
  "id": "vv-002",
  "region": "variables-village",
  "order": 2,
  "kind": "quest",
  "title": "Naming the Harvest",
  "concepts": ["variables", "assignment"],
  "difficulty": 1,
  "xp": 20,
  "lore": "Two short, evocative paragraphs of story...",
  "brief": "Clear markdown description of the task...",
  "starter_code": "def harvest():\n    # TODO: ...\n    pass\n",
  "hints": ["Nudge...", "The concept...", "Almost the answer..."],
  "solution": "def harvest():\n    return 3\n",
  "tests": [
    {"name": "returns three", "code": "eq(harvest(), 3, 'harvest() should return 3')"},
    {"name": "returns an int", "code": "check(isinstance(harvest(), int), 'return a whole number')", "hidden": true}
  ],
  "wrong_answers": [
    {"code": "def harvest():\n    print(3)\n", "reason": "prints instead of returning"},
    {"code": "def harvest():\n    return '3'\n", "reason": "returns a string, not a number"}
  ],
  "reward_item": "variable-orb"
}
```

Field rules (all enforced by `server/content.py`):

| field | rule |
|---|---|
| `schema` | must be `1` |
| `id` | `<two-letter prefix>-<3 digits>`, unique |
| `region` | must match the directory / region id |
| `order` | positive int, contiguous per region |
| `kind` | `"quest"` or `"boss"` |
| `title` | 1–100 chars, evocative but clear |
| `concepts` | 1–6 lowercase concept tags |
| `difficulty` | 1–5 (region difficulty ± 1 is a good guide) |
| `xp` | multiple of 5; quest 5–200, boss 50–500 |
| `lore` | ≤ 4000 chars, 1–3 short paragraphs, second person |
| `brief` | ≤ 2000 chars, the actual task, markdown |
| `starter_code` | compiles, is not the solution, contains TODO guidance |
| `hints` | quest ≥ 2 (aim 3), boss ≥ 3; each ≤ 800 chars |
| `solution` | compiles, passes all tests, no forbidden imports |
| `tests` | quest ≥ 4 (aim 6–10), boss ≥ 8 (aim 10–14); hidden quest ≥ 2, boss ≥ 4 |
| `wrong_answers` | quest ≥ 2 (aim 3), boss ≥ 3; each compiles and fails |
| `reward_item` | optional; must exist in `content/items.json` (bosses should have one) |

Forbidden in `solution`: importing `os`, `sys`, `subprocess`, `socket`, `shutil`,
`pathlib`, `tempfile`, `multiprocessing`, `ctypes`, `signal`, `resource`, `importlib`.
The grader runs the code in a throw-away directory with limits; stay inside the stdlib and
play nice.

## 3. Test code

Each test runs in a **fresh subprocess** after the player's code has been executed in the
same namespace. A test passes if it finishes without raising; it fails on `AssertionError`,
errors on any other exception, and times out after ~3 seconds. Do not rely on state left by
another test.

Available helpers inside test code:

```python
eq(actual, expected, message=None)        # equality with a useful message
ne(actual, unexpected, message=None)
check(condition, message="check failed")
approx(actual, expected, tolerance=1e-9)
contains(haystack, needle)
raises(ExcType, fn, *args, **kwargs)       # returns the exception
fake_input(*values)                       # context manager scripting input()
captured                                  # str: everything the player's code printed
```

Test code may import the stdlib itself (e.g. `import math`).

### Writing good tests
- Test **behaviour**, not implementation: call functions with inputs, check outputs/types,
  mutate inputs and inspect them, use `raises` for error paths.
- Visible tests teach: give them descriptive names and assertion messages.
- Hidden tests defend: cover edge cases (empty input, negatives, zero, duplicates, long
  input, boundary values) that the visible tests do not.
- Every wrong answer must be caught by at least one test, ideally by a visible one.
- For print-based quests, assert on `captured` (usually `captured.strip()`), never on the
  function's return value unless the brief says so.
- For input-based quests, use `fake_input(...)` and call a function; never rely on real
  stdin.
- Deterministic only: no unseeded randomness, no wall-clock timing, no platform paths, no
  network, no sleeps longer than a few milliseconds.
- **Never chain `contains(...) and contains(...)`**: `contains` returns `None` on success,
  so `and` short-circuits after the first call and the rest are never checked. Use
  `check("a" in text and "b" in text)` or separate statements.
- Hidden tests defend behaviour the brief actually states. Do not smuggle in new
  requirements (an unmentioned empty-input rule, an unmentioned type) through hidden tests.
- Judge outcomes, not intermediate variable names. A learner who reaches the right final
  state with a temporary variable should pass.
- Do not write tests that pass trivially (e.g. `eq(1, 1)`) or that only check the code
  contains a substring.
- Keep assertions small and independent within a test where practical.

## 4. Solutions

- Complete, idiomatic, readable Python. It is the model answer a learner would be happy to
  see.
- Handle the edge cases the hidden tests cover.
- Prefer functions with clear names; a solution can define several helpers if the quest
  asks for one entry point.
- No `input()` in the solution unless the quest is explicitly about input (then tests must
  use `fake_input`).
- No `while True` without a guaranteed exit; no giant allocations.
- A solution may print when the quest is about printing.

## 5. Starter code

- Compiles on its own (syntax must be valid).
- Shows the shape of the expected answer: function signature, docstring with one example,
  `# TODO:` comments that point at the next step.
- Must not already pass the tests, and must not be one small edit away from being the
  solution by accident (it may be one meaningful edit away, that is fine).
- For boss quests the starter may be emptier and the brief more demanding.

## 6. Hints

Three levels, each hint a real step forward:

1. **Nudge** – reframe the problem, point at the relevant part of the brief.
2. **Concept** – name the tool/idea (slicing, a loop, a dict, a base case...) with a tiny
   illustration.
3. **Almost there** – near-code or a very concrete plan, but never the full solution.

Hints are ≤ 800 chars each and must not literally contain the solution.

## 7. Wrong answers

Realistic misconceptions, not sabotage. Each entry compiles and is paired with a `reason`
that names the misconception ("prints instead of returning", "off-by-one in range",
"mutates the default argument"). At least one wrong answer should be the classic mistake
for the concept.

## 8. Bosses

Every 10th order in a region is a boss (the outline says which). Bosses:

- tie together the region's arc in lore and defeat a named villain;
- have 8–14 tests with ≥ 4 hidden, mixing the region's concepts;
- have ≥ 3 hints and ≥ 3 wrong answers;
- award 80–250 XP and a unique `reward_item`;
- are harder than their neighbours but still solvable from the region's teaching.

## 9. Tone and lore

Whimsical, warm, a little funny. Second person ("you"), present tense, short paragraphs.
Name the place and its people. Each quest should feel like a tiny errand in a larger story;
boss quests advance the region arc. Never condescend, never pad. Lore is story, brief is
task: keep them separate.

## 10. XP guidance

| difficulty | quest xp | boss xp |
|---|---|---|
| 1 | 15–20 | 80–100 |
| 2 | 20–30 | 100–130 |
| 3 | 30–40 | 130–170 |
| 4 | 40–50 | 160–200 |
| 5 | 50–60 | 200–250 |

## 11. Concept vocabulary

Use lowercase tags from this list (extend it only when a concept is genuinely new):

`variables`, `assignment`, `reassignment`, `naming`, `strings`, `f-strings`, `concatenation`,
`slicing`, `string methods`, `integers`, `floats`, `booleans`, `arithmetic`, `operators`,
`type conversion`, `print`, `input`, `comparison`, `if`, `elif`, `else`, `while`, `for`,
`range`, `break`, `continue`, `nested loops`, `functions`, `parameters`, `arguments`,
`return`, `default arguments`, `keyword arguments`, `scope`, `recursion`, `closures`,
`lambdas`, `higher-order functions`, `classes`, `attributes`, `methods`, `__init__`,
`dunder methods`, `inheritance`, `super`, `composition`, `properties`, `exceptions`,
`try/except`, `finally`, `files`, `generators`, `yield`, `context managers`, `asyncio`,
`await`, `complexity`, `searching`, `sorting`, `stacks`, `queues`, `linked lists`, `trees`,
`graphs`, `dynamic programming`, `hash maps`, `sets`, `tuples`, `lists`.

## 12. Workflow for authors

1. Read this spec, your region outline (`docs/regions/<region>.md`), and the exemplar
   quests.
2. Write your assigned quest files, one at a time, in order.
3. Validate each one as you go:

   ```bash
   python3 tools/validate_content.py --quest vv-003 --quest vv-004 --jobs 1
   ```

4. Only when the validator is clean for all your quests, report back with the ids you
   wrote and any notes for review.
5. Touch nothing outside your assigned files. Never run `git`.

## 13. Final checklist

- [ ] every assigned id exists exactly once, in the right region and order
- [ ] reference solution passes all tests
- [ ] starter code fails
- [ ] every wrong answer fails
- [ ] hidden tests cover edge cases, not just more of the same
- [ ] hints go nudge → concept → almost-there and never paste the solution
- [ ] lore names the region, brief states the task unambiguously
- [ ] no forbidden imports, no randomness, no timing, no network
- [ ] validator clean for every assigned quest
