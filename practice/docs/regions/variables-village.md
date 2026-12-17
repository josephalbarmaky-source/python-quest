# Variables Village — quest outline (60 quests)

The first region. Gentle on-ramp: no loops or conditionals beyond a single comparison
until the end; every quest is solvable with the concepts introduced so far. `vv-001` and
`vv-002` are hand-written exemplars; authors follow this table exactly for their assigned
range.

Boss quests are at orders **10, 20, 30, 40, 50, 60** (`kind: "boss"`, 8–14 tests, ≥ 4 hidden,
≥ 3 hints, ≥ 3 wrong answers, 80–120 XP, a `reward_item` from `content/items.json`).
Every other row is `kind: "quest"`, 6–10 tests (≥ 2 hidden), 3 hints, 3 wrong answers,
15–40 XP.

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | Hello, World! | `print`, `strings` | print the classic greeting exactly |
| 2 | Three Things a Hero Needs | `variables`, `assignment` | create name/level/alive variables with the right values and types |
| 3 | The Quoted Scroll | `strings`, `concatenation` | join two strings with `+`, mind the spaces |
| 4 | Whole Numbers, Half Truths | `integers`, `floats`, `arithmetic` | add/subtract/multiply integers and floats; return the right type |
| 5 | Two Coins of Truth | `booleans`, `comparison` | compare numbers/strings with `==`, `!=`, `<`, `>` |
| 6 | The Same Name Twice | `reassignment`, `naming` | reassign a variable and return the new value |
| 7 | Whispering with f-strings | `f-strings`, `print` | build a sentence with `f"..."` and print it |
| 8 | Casting Between Shapes | `type conversion` | convert `"42"`→int, int→str, `"3.5"`→float |
| 9 | Ask the Gatekeeper | `input`, `print` | read a name and a number with `input()` (tests use `fake_input`) |
| 10 | **BOSS: The Nameless Gate** | all above | mix: name the hero, compute a stat, format a sentence |
| 11 | Counting Letters | `strings`, `len` | use `len()` on strings and lists |
| 12 | The First and the Last | `indexing`, `strings` | index a string, handle negative indices |
| 13 | A Slice of the Scroll | `slicing` | slice strings with start/stop/step |
| 14 | Shout, Whisper, Trim | `string methods` | `upper`, `lower`, `strip`, `title` |
| 15 | Splitting the Crowd | `string methods`, `lists` | `split()` into a list, `join()` back |
| 16 | A Row of Values | `lists`, `indexing` | create lists, index and slice them |
| 17 | Growing the Row | `lists` | `append`, `remove`, `pop`, `insert` |
| 18 | Unpacking the Bundle | `tuples` | tuple creation, indexing, unpacking into named variables |
| 19 | The Ledger of Keys | `hash maps` | dict creation, lookup, assignment, `get` |
| 20 | **BOSS: The Type Warden** | types, collections | identify and convert types; build a small profile dict |
| 21 | Leftovers of the Feast | `arithmetic`, `modulo` | `%` for remainders and evenness |
| 22 | Splitting the Loot | `arithmetic` | floor division `//` vs true division `/` |
| 23 | Rounding the Coin | `floats` | `round()`, `abs()`, negative numbers |
| 24 | The Tallest and the Smallest | `lists` | `min()`, `max()`, `sum()` on lists |
| 25 | Raising the Tower | `arithmetic`, `operators` | `**` powers, precedence, parentheses |
| 26 | Order of Operations | `operators` | predict and fix precedence bugs |
| 27 | A Very Small Error | `floats` | `0.1 + 0.2` and `round(..., 2)` |
| 28 | The Mathemagician | `arithmetic` | `import math`, `sqrt`, `floor`, `ceil`, `pi` |
| 29 | All the Truths at Once | `booleans`, `operators` | `and`, `or`, `not`, chained comparisons |
| 30 | **BOSS: The Fraction Fiend** | arithmetic, floats | split a number of coins into shares, remainders, rounding |
| 31 | Escape the Quotes | `strings` | `\n`, `\t`, `\"`, raw strings |
| 32 | The Three-Line Scroll | `strings` | triple-quoted multi-line strings |
| 33 | Formatting the Ledger | `f-strings` | alignment, `:.2f`, `:>10`, padding |
| 34 | Starts and Ends | `string methods` | `startswith`, `endswith` |
| 35 | Find and Replace | `string methods` | `find`, `replace`, `count` |
| 36 | Is It a Number? | `string methods` | `isdigit`, `isalpha`, `isalnum` |
| 37 | Padding the Count | `string methods` | `zfill`, `ljust`, `rjust`, `center` |
| 38 | Backwards and Forwards | `slicing` | `[::-1]`, palindrome check without loops |
| 39 | Count the Vowels | `string methods` | count characters using `count` (no loops yet) |
| 40 | **BOSS: The Palindrome Serpent** | strings | clean a phrase, reverse it, decide if it is a palindrome |
| 41 | Cutting the List | `lists`, `slicing` | list slicing, copying with `[:]` |
| 42 | Lists Inside Lists | `lists` | nested list indexing and assignment |
| 43 | The Book of Records | `hash maps` | dicts with multiple keys, nested dict lookup |
| 44 | Missing Keys | `hash maps` | `get`, `in`, `keys`, `values`, `items` |
| 45 | Sets of Strange Stones | `sets` | uniqueness, `union`, `intersection`, `difference` |
| 46 | Swapping with Tuples | `tuples` | `a, b = b, a`, multiple assignment |
| 47 | Changing Shapes | `type conversion` | convert list↔tuple↔set, dict from pairs |
| 48 | Putting Things in Order | `lists`, `sorting` | `sorted()`, `sort(reverse=True)` (no key functions yet) |
| 49 | The Mirror Trap | `lists`, `assignment` | aliasing and copying: `a = b` vs `b = a[:]` |
| 50 | **BOSS: The Mirror Mage** | collections, aliasing | copy a nested structure safely, compare originals |
| 51 | The Broken Ledger | `debugging` | fix three small bugs in a short script |
| 52 | Good Names, Good Magic | `naming` | rename cryptic variables in a working script |
| 53 | Notes for Future You | `strings` | write a docstring and comments describing a function |
| 54 | What Shape Are You? | `type conversion` | `type()`, `isinstance()` |
| 55 | The Empty Chest | `booleans` | `None`, truthiness of empty containers |
| 56 | Two Gifts at Once | `assignment` | multiple assignment, chained assignment |
| 57 | Chains of Magic | `string methods` | chain method calls in one expression |
| 58 | The Text Toolkit | `strings`, `lists` | build a small word-statistics dict with the tools so far |
| 59 | The Inventory Summary | all types | combine dicts, lists, numbers and formatting into one report string |
| 60 | **BOSS: The Variable Dragon** | everything | final region project: transform a messy record into a clean summary |

## Authoring notes
- No `for`/`while` before Loop Forest: use comprehensions? No, not introduced. Count with
  `count()`/`sum()`/methods, not loops. If a task seems to need a loop, reshape it.
- Single comparisons and `and`/`or` are fine (order 29 introduces boolean operators; before
  that keep to one comparison).
- `input()` only at order 9 (and inside tests via `fake_input`).
- Functions appear from order 9 as a thin wrapper around the exercise (the test harness
  calls them). They get their full treatment in Function Forge; briefs should not assume
  parameter/default-argument theory beyond what they show.
- Bosses must feel like tests of the whole preceding band, not just the last quest.
