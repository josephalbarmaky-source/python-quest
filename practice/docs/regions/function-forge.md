# Function Forge — quest outline (65 quests)

The third region. Everything here is about shaping reusable spells: `def`, parameters and
return values first, then the full argument toolkit (`*args`, `**kwargs`, defaults, keyword
calls), then the places names live (scope, closures, function factories), then recursion,
higher-order functions and lambdas, simple decorators, docstrings and type hints,
memoization, and finally pipelines and dispatch tables. Loops, branches, comprehensions,
`enumerate`/`zip` and the collection types from the first two regions are assumed.
`math` is fair game throughout; `functools` arrives with order 47 and `itertools` is optional
after order 49. Not yet taught: classes, `try`/`except`, generators/`yield`, `async`/`await`,
file I/O and graph algorithms.

Boss quests are at orders **10, 20, 30, 40, 50, 60 and 65** (final): `kind: "boss"`,
8–14 tests (≥ 4 hidden), ≥ 3 hints, ≥ 3 wrong answers, 100–250 XP, a `reward_item` from
`content/items.json`. Every other row is `kind: "quest"`, 6–10 tests (≥ 2 hidden), 3 hints,
3 wrong answers, 20–60 XP.

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | The First Hammer Strike | `functions`, `return` | define `def greet():` that returns a fixed string; call it and return the result |
| 2 | One Argument, One Answer | `parameters`, `arguments` | `def double(n)` returns `n * 2`; call it with several numbers |
| 3 | Two Hands, Two Values | `parameters` | `def make_label(name, level)` builds an f-string; parameter order matters |
| 4 | The Return Road | `return`, `print` | return a sum instead of printing it; tests check the returned value, not the printed one |
| 5 | A Function That Decides | `return`, `if` | `def sign(n)` returns "positive"/"negative"/"zero" with if/elif/else |
| 6 | Spells Calling Spells | `functions` | define `square(n)` and `sum_of_squares(a, b)` that calls it; functions can call functions |
| 7 | The Silent Spell | `return` | a function with no `return` gives `None`; `def shout(word)` prints and returns nothing — tests check `captured` and `is None` |
| 8 | Practice Makes Perfect | `functions`, `parameters` | wrap a Loop Forest loop in `def repeat(word, times)`; same function, many calls |
| 9 | The Forge Checkpoint | `functions`, `parameters`, `return` | three small drills: clamp a number, average two values, build initials |
| 10 | **BOSS: The Rust Warden** | `functions`, `parameters`, `return`, `if` | repair three rusty gadgets (prints instead of returns, ignores a parameter, wrong branch), then write `forge_report(name, power)` |
| 11 | Position Matters | `parameters`, `arguments` | `def describe(a, b)` shows which value lands where; call it positionally |
| 12 | Call It by Name | `keyword arguments` | call `describe(first=..., second=...)` in any order; keyword names must match |
| 13 | The Default Anvil | `default arguments` | `def temper(blade, heat=500)`; the default is used when omitted and overridden when passed |
| 14 | Override the Default | `default arguments` | `def power_up(hero, by=1, cap=100)`; compute with defaults, then override each one |
| 15 | Many Gifts | `*args` | `def total(*numbers)` sums any count; `numbers` is a tuple |
| 16 | Many Named Gifts | `**kwargs` | `def build_profile(**fields)` returns a dict; `fields` is a dict, iterate `items()` |
| 17 | Mixing Shapes | `*args`, `**kwargs`, `keyword arguments` | signature order: `def spell(name, power=1, *extras, sharpness=0, **options)`; keyword-only after `*args` |
| 18 | Unpack at the Gate | `arguments` | call-site unpacking: `f(*[1, 2])` and `f(**{"a": 1})` |
| 19 | The Unpacking Ceremony | `*args`, `**kwargs` | `def invoke(fn, args, kwargs)` calls `fn(*args, **kwargs)`; forwarding arguments |
| 20 | **BOSS: The Argument Chimera** | parameters, keyword args, defaults, *args, **kwargs | `def summon(name, *pets, mood="calm", **traits)` plus a `describe_call` that survives every calling shape |
| 21 | Inside the Walls | `scope` | locals vanish when a function returns; a function sees its parameters, not the caller's names |
| 22 | The Shadow in the Workshop | `scope` | assigning inside a function creates a local that shadows a global; reading a global works, rebinding does not |
| 23 | The Global Ledger | `scope` | `global counter` to rebind a module-level name; mutating a global list needs no `global` |
| 24 | The Name That Remembers | `closures` | an outer function returns an inner one; the inner still reads the outer's local after the outer has returned |
| 25 | The Closure Counter | `closures`, `scope` | outer holds `count = 0`; inner does `nonlocal count`, increments and returns it |
| 26 | The Function Factory | `closures`, `higher-order functions` | `make_multiplier(n)` returns a function; two factory calls have independent state |
| 27 | The Trap of the Empty List | `default arguments` | `def add_item(item, bag=[])` shares one list between calls; observe the bug |
| 28 | Breaking the Trap | `default arguments` | fix it with `bag=None` then `if bag is None: bag = []`; calls become independent |
| 29 | Two Counters, Two Realms | `closures` | two counters from the same factory do not share state; each closure has its own cell |
| 30 | **BOSS: The Scope Serpent** | scope, closures, default arguments | fix a shadowed global, a broken closure counter and a mutable default; build `make_counter(start=0)` |
| 31 | The Mirror Calls Itself | `recursion` | `countdown(n)` prints n..1 then "liftoff"; a function may call itself |
| 32 | The Base Case Lantern | `recursion` | every recursion needs a stop; add the missing base case to `countdown` |
| 33 | The Factorial Forge | `recursion` | `factorial(n) = n * factorial(n - 1)` with base `n <= 1` |
| 34 | The Sum of Steps | `recursion`, `lists` | recursive list sum: `lst[0] + total(lst[1:])`, base empty list |
| 35 | Power Within Power | `recursion` | recursive `power(base, exp)` with base `exp == 0` |
| 36 | The Digits Within | `recursion` | digit sum: `n % 10 + digit_sum(n // 10)`, base `n < 10` |
| 37 | The Three Pegs | `recursion` | Towers of Hanoi: move `n` disks via the spare peg, base one disk; return the move count or a move list |
| 38 | Euclid's Engine | `recursion` | `gcd(a, b) = gcd(b, a % b)` with base `b == 0` |
| 39 | The Cost of Mirrors | `recursion`, `complexity` | naive `fib(n)` calls itself twice; count calls for small n and feel the exponential blow-up |
| 40 | **BOSS: The Endless Coil** | recursion, lists, base cases | flatten a nested list, count nested items, gcd and Hanoi moves; the Coil never ends without a base case |
| 41 | The Nameless Blade | `lambdas` | `lambda x: x + 1`; assign it, call it, note it is just a function expression |
| 42 | Pass the Spell | `higher-order functions`, `functions` | `def apply_twice(fn, x)` calls a function passed as an argument |
| 43 | Mapping the Herd | `higher-order functions`, `lambdas`, `lists` | `list(map(str.upper, words))` and `map(lambda n: n * n, nums)` |
| 44 | Filtering the Harvest | `higher-order functions`, `lambdas` | `list(filter(lambda n: n % 2 == 0, nums))`; compare with the Loop Forest comprehension |
| 45 | Sort by a Key | `sorting`, `lambdas` | `sorted(words, key=len)` and `key=lambda s: s.lower()`; the key-function idea |
| 46 | Sort by Many Keys | `sorting`, `lambdas`, `tuples` | the key returns a tuple, e.g. `(grade, -score, name)`, for multi-key ordering |
| 47 | Fold the Mountain | `higher-order functions` | `functools.reduce` for a product and for a running best |
| 48 | Freeze an Argument | `higher-order functions`, `functools` | `functools.partial` fixes arguments: `square = partial(power, exp=2)`, `add_ten = partial(add, 10)` |
| 49 | Composing the Runes | `higher-order functions`, `closures`, `lambdas` | `compose(f, g)` returns `lambda x: f(g(x))`; chain three steps into one function |
| 50 | **BOSS: The Higher-Order Hydra** | higher-order functions, lambdas, sorting, `functools` | apply a list of transformations in order, filter+map a herd, sort with a tuple key, reduce to a final score |
| 51 | The Wrapper Charm | `decorators`, `closures`, `higher-order functions` | `def announce(fn)` returns a wrapper that prints before and returns `fn`'s result; use `@announce` |
| 52 | Counting the Swings | `decorators`, `closures` | `@count_calls` wrapper increments a counter (nonlocal or attribute) and returns the result unchanged |
| 53 | The Repeating Spell | `decorators`, `closures` | decorator factory `@repeat(3)` calls the function three times and returns the list of results |
| 54 | Keep Your Name | `decorators` | `functools.wraps` preserves `__name__` and `__doc__`; test `greet.__name__ == "greet"` |
| 55 | Speak Your Purpose | `docstrings` | write a docstring for a function, inspect `fn.__doc__`, and compare one-line vs multi-line style |
| 56 | Mark the Shapes | `type hints` | annotate `def area(width: float, height: float) -> float`; hints are metadata, not enforcement; `str \| None` |
| 57 | Design the Forge | `functions`, `return` | refactor a messy script into small pure helpers: `normalise`, `score`, `render`, each doing one job |
| 58 | Remember the Answer | `memoization`, `recursion`, `hash maps` | memoized fib with an explicit `memo` dict: check first, compute, store |
| 59 | The Cached Forge | `memoization`, `decorators` | `functools.lru_cache` on an expensive recursive count; verify repeat calls skip the work with a call counter (no timing) |
| 60 | **BOSS: The Masked Mimic** | decorators, closures, memoization, docstrings | the Mimic wears borrowed faces: fix a decorator that drops return values, write `@memoize`, preserve names with `wraps`, build a decorator factory |
| 61 | The Dispatch Table | `hash maps`, `higher-order functions` | store functions in a dict by name; `run_command(name, *args)` looks one up; a default fallback function handles unknown names |
| 62 | The Pipeline | `higher-order functions`, `closures` | `make_pipeline(*steps)` returns one function applying each step left to right; test with string transformations |
| 63 | The Optimised Forge | `memoization`, `complexity`, `recursion` | compare naive and memoized fib by counted calls; explain why the memo turns exponential into linear |
| 64 | The Final Trail | all function tools | word-forge: normalise → filter stopwords → map → sort by key → take top n → render, assembled from small functions |
| 65 | **FINAL BOSS: The Slag Sovereign** | everything | build a spell engine: a dispatch table of functions, a pipeline, a memoized recursive cost spell, a closure counter and a decorated entry point |

## Authoring notes

- Curriculum boundary: no classes (not even a helper class), no `try`/`except`, no
  generators/`yield`, no `async`/`await`, no file I/O, no graph algorithms. Built-in types,
  loops, branches, comprehensions and `enumerate`/`zip` are assumed from the first two
  regions. `isinstance(x, list)` on built-ins is fine.
- Stdlib: `math` throughout; `functools.reduce` at 47, `functools.partial` at 48,
  `functools.wraps` at 54, `functools.lru_cache` at 59. `itertools` (chain, starmap,
  accumulate) is optional after 49, never required.
- Every quest's tests should call the entry point and check behaviour. Assert on
  `captured` only when the brief explicitly asks for printed output (e.g. order 7).
- Recursion tests: keep inputs small (factorial ≤ 10, fib-style ≤ 12, Hanoi ≤ 4 disks,
  list depth ≤ 4) so a missing base case fails fast with `RecursionError` instead of
  hanging. Always include a base-case test.
- Mutable-default quests (27–28) need tests that call the function twice with the default
  to expose shared state, and a hidden test that the fixed version leaves the default
  unmutated.
- Closure quests: test two instances from the same factory to prove state is per-closure,
  and include the classic `nonlocal`-missing wrong answer.
- Decorators: assert on behaviour and metadata (`__name__`, `__doc__`), never on timing.
  If a decorator prints, assert on `captured`. The classic wrong answer returns the
  wrapper without forwarding the wrapped function's return value.
- Higher-order quests: remember `map`/`filter` return iterators in Python 3 — the brief
  should ask for a list when the tests compare to a list.
- Bosses must feel like tests of the whole preceding band, not just the last quest. Order
  65 is the region finale: multi-stage, higher XP, and the `forge-badge`.
- Reward items: ff-010 `hammer-of-returns`, ff-013 `default-anvil` (notable non-boss),
  ff-020 `parameter-pouch`, ff-030 `scope-spectacles`, ff-040 `recursion-ring`,
  ff-050 `lambda-dagger`, ff-060 `closure-crystal`, ff-065 `forge-badge`.
