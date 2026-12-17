# Loop Forest — quest outline (65 quests)

The second region. Everything is about control flow: decisions, repetition, and combining
them. Functions may be used as a thin wrapper (tests call them), but the *lesson* is always
the loop or branch; no recursion, classes, decorators or exception handling yet.
Comprehensions are introduced late (order 38), and `enumerate`/`zip` appear at 18/37.

Boss quests are at orders **10, 20, 30, 40, 50, 60 and 65** (final): `kind: "boss"`,
8–14 tests (≥ 4 hidden), ≥ 3 hints, ≥ 3 wrong answers, 90–180 XP, a `reward_item`.
Every other row is `kind: "quest"`, 6–10 tests (≥ 2 hidden), 3 hints, 3 wrong answers,
15–45 XP.

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | The Forked Path | `if`, `else` | choose between two outcomes |
| 2 | More Than Two Roads | `elif` | classify a value into several buckets |
| 3 | Truthy Things | `booleans`, `if` | truthiness of 0, "", [], None vs non-empty |
| 4 | Guards of the Glade | `comparison`, `if` | combine comparisons with `and`/`or`/`not` |
| 5 | A Nest of Branches | `if` | nested decisions, keep indentation straight |
| 6 | Round and Round | `while` | count with a while loop and a manual counter |
| 7 | The Lantern Keeper | `while` | while driven by a changing condition |
| 8 | When to Stop | `break` | leave a loop early |
| 9 | Skip the Brambles | `continue` | skip one iteration without stopping |
| 10 | **BOSS: The Rootbound Sentinel** | `if`, `while`, `break`, `continue` | simulate a guard that reacts to a sequence of moves |
| 11 | Walking the Trail | `for` | iterate a list, do something per item |
| 12 | Counting Steps | `range` | `range(n)` counting loop |
| 13 | Range with a Start | `range` | `range(start, stop)` and off-by-one |
| 14 | Every Other Stone | `range` | `range(start, stop, step)`, counting down |
| 15 | The Accumulator | `for` | sum values into one variable |
| 16 | The Tally Keeper | `for` | count items matching a condition |
| 17 | The Biggest Beast | `for` | find max/min without `max()`/`min()` |
| 18 | Index and Value | `for` | `enumerate`, when you need both |
| 19 | Nested Rings | `nested loops` | a small multiplication table |
| 20 | **BOSS: The Whispering Thicket** | `for`, `range`, nested | walk a grid of whispers and report the loudest |
| 21 | Until the Bell Rings | `while` | sentinel loop over a list until a stop value |
| 22 | Keep Asking | `while`, `input` | validation loop (tests use `fake_input`) |
| 23 | The Multiplication Grove | `nested loops` | full times table, aligned output |
| 24 | Triangle of Leaves | `nested loops` | print a growing triangle of `*` |
| 25 | The Collatz Path | `while`, `arithmetic` | halve/double until 1, count steps |
| 26 | Digits of a Number | `while` | peel digits with `%` and `//` |
| 27 | Fizzing and Buzzing | `for`, `if` | the classic FizzBuzz |
| 28 | The Prime Clearing | `for`, `while` | primality check, early exit |
| 29 | Loop-in-Loop Tricks | `nested loops`, `break` | stop the outer loop from inside the inner one |
| 30 | **BOSS: The Gloomweaver** | loops, branches | count, collect and pattern-match through a maze string |
| 31 | Gathering Wood | `for`, `lists` | build a list with `append` |
| 32 | Filter the Harvest | `for`, `if` | keep only matching items |
| 33 | Transform the Herd | `for` | map every item to a new value |
| 34 | Find the First | `for`, `break` | search and stop at the first match |
| 35 | Remove the Weeds | `lists` | remove while iterating — do it safely |
| 36 | Sum of Chosen | `for`, `if` | conditional accumulation |
| 37 | Zip the Streams | `for` | `zip` two lists into pairs |
| 38 | The Concise Grove | `lists`, `comprehensions` | first list comprehension |
| 39 | Comprehension with a Filter | `comprehensions` | comprehension + `if` |
| 40 | **BOSS: The Mirror Stag** | lists, loops | transform a list step by step and mirror it |
| 41 | Counting Crows | `hash maps`, `for` | tally occurrences into a dict |
| 42 | Group the Herbs | `hash maps` | group items into lists by key |
| 43 | Unique Fireflies | `sets`, `for` | build a set, dedupe a list |
| 44 | Chars of a Word | `strings`, `for` | iterate characters, inspect them |
| 45 | Word by Word | `strings`, `lists` | split, loop, rejoin |
| 46 | The Sorted Procession | `lists`, `sorting` | sort, then walk the sorted list |
| 47 | Pairing Keys and Values | `hash maps` | loop over `items()`, format pairs |
| 48 | The Longest Word | `for` | track the best candidate |
| 49 | Inverted Index | `hash maps`, `lists` | map words to the lines they appear on |
| 50 | **BOSS: The Hollow Choir** | dicts, sets, loops | analyse a chorus and report multiple aggregates |
| 51 | Build a String | `for`, `strings` | accumulate into a string (and why `join` wins) |
| 52 | The Grid Walker | `lists`, `nested loops` | traverse a matrix, sum rows/columns |
| 53 | The Serpent's Path | `nested loops` | read a matrix in a zig-zag |
| 54 | Caesar's Cipher | `strings`, `for` | shift characters with `ord`/`chr` |
| 55 | Run-Length | `for`, `strings` | count runs of equal characters |
| 56 | The Vowel Census | `for`, `if` | multiple counters at once |
| 57 | Palindrome Loop | `for`, `while` | two-pointer check without slicing |
| 58 | The Broken Loop | `debugging` | fix three loop bugs (off-by-one, no update, wrong break) |
| 59 | The Optimised Loop | `for` | avoid repeated work inside a loop |
| 60 | **BOSS: The Timeless Tree** | loops, strings | simulate generations of a growth rule |
| 61 | Loop and Function | `for`, `functions` | wrap a loop in a reusable helper |
| 62 | The Nested Ledger | `nested loops`, `lists` | matrix of numbers, row and column totals |
| 63 | The Sieve | `for`, `lists` | Sieve of Eratosthenes with a boolean list |
| 64 | The Final Trail | all loop tools | mixed challenge combining branches, loops and collections |
| 65 | **FINAL BOSS: The Verdant Heart** | everything | multi-stage forest simulation; the region finale |

## Authoring notes
- No `try`/`except`, no classes, no recursion, no decorators, no generators yet.
- Prefer `for` over `while` unless the loop is genuinely condition-driven.
- Lists, dicts, sets and string methods were all introduced in Variables Village.
- `enumerate` (18), `zip` (37) and comprehensions (38) are introduced exactly here.
- Bosses at multiples of ten are major; order 65 is the region finale (slightly harder,
  higher XP, the `ranger-badge`).
- Reward items: lf-010 `loop-vine`, lf-020 `range-compass`, lf-021 `while-lantern`,
  lf-030 `break-axe`, lf-040 `continue-cloak`, lf-050 `nested-seed`, lf-060 `forest-map`,
  lf-065 `ranger-badge`.
