# Async Archipelago — quest outline (65 quests)

The fifth region, and the deep end of the curriculum. OOP Castle taught you to build your own
objects; the Archipelago teaches you to survive the messy parts of the language: things that
fail (exceptions), things that persist (files), things that arrive one at a time (generators),
things that must be cleaned up (context managers) and things that happen at once (asyncio).
The bands run strictly in that order: 1–10 exceptions, 11–20 files, 21–30 generators, 31–40
context managers, 41–50 asyncio basics, 51–60 asyncio coordination, 61–65 the finale. Every
band assumes everything taught before it, and nothing from a later band appears early.

Boss quests are at orders **10, 20, 30, 40, 50, 60 and 65** (final): `kind: "boss"`, 8–14 tests
(≥ 4 hidden), ≥ 3 hints, ≥ 3 wrong answers, 130–250 XP and a `reward_item` from
`content/items.json`. Every other row is `kind: "quest"`, 6–10 tests (≥ 2 hidden), 3 hints,
3 wrong answers, 30–60 XP. Early rows are difficulty 3 (a gentle on-ramp into exceptions); the
region ramps to difficulty 5 by the asyncio bands.

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | The First Scar | `exceptions`, `functions` | `check_depth(depth)` returns `depth` when it is 0 or more and otherwise `raise ValueError("depth cannot be negative")`. The brief walks through one traceback: exception type, message, line number. |
| 2 | Catching the Fall | `try/except`, `exceptions` | `safe_int(text, fallback=0)`: `try: return int(text)` / `except ValueError: return fallback`. Tests: `"42"`, `" 7 "`, `"3.5"`, `"abc"` with and without a custom fallback. |
| 3 | Two Kinds of Trouble | `try/except`, `exceptions` | `divide(a, b)` returns `a / b`, but `ZeroDivisionError` returns `None` and `TypeError` returns `"bad input"`. Tests cover `divide(6, 3)`, `divide(1, 0)`, `divide("x", 2)`; the brief shows why `except` clause order matters. |
| 4 | The Else of the Story | `try/except`, `else`, `comparison` | `classify(text)`: `try: n = int(text)`; `except ValueError: return "not a number"`; `else:` return `"positive"`, `"zero"` or `"negative"`. Tests include `"0"`, `"-4"`, `""` and `"7 "`. |
| 5 | No Matter What | `try/except`, `finally` | `attempt(log, fn, *args)` calls `fn(*args)`, appends `"failed: <ExceptionName>"` on `Exception`, appends `"done"` in `finally`, and returns the result (or `None`). Tests use one raising and one clean function and assert the log order. |
| 6 | Raise Your Own Flag | `exceptions`, `try/except` | `withdraw(balance, amount)` raises `ValueError("amount cannot be negative")` or `ValueError("insufficient funds")`, otherwise returns the new balance; `try_withdraw(...)` returns `str(err)` so the message is testable. Tests hit all three branches. |
| 7 | A Wound of Your Own Making | `exceptions`, `classes` | Define `class InventoryFull(Exception)` storing `item` and `capacity` with `__str__` = `"cannot add <item>: full at <capacity>"`; `add_item(inventory, item, capacity=3)` appends or raises it. Tests check the type, the message, and that the inventory is untouched on failure. |
| 8 | Catch Only Your Own | `try/except`, `exceptions` | `safe_add(inventory, item, capacity)` catches `InventoryFull` and returns its message, but lets everything else escape. One test passes `None` as the inventory so a bare `except:` would wrongly swallow the `TypeError`. |
| 9 | The Chain of Blame | `exceptions`, `try/except` | `load_setting(text)` converts with `int` and re-raises `BadSetting(f"bad setting: {text!r}") from err`; `explain(text)` returns `(str(err), type(err.__cause__).__name__)`. Tests: `"12"`, `"nope"`, `"1.5"`. |
| 10 | **BOSS: The Warden of Wrecks** | `exceptions`, `try/except`, `finally`, `classes` | `salvage(ops)` parses lines like `"lift 3"`, `"lift x"`, `"drop 2"`, `"lift -1"`, `"sink 1"`. `lift`/`drop` change the cargo; a bad number is wrapped in `SalvageError("bad weight on line i") from err`, an unknown verb raises `SalvageError`, negative weights are rejected, `else` logs successes and `finally` always appends `"shift over"`. Return `{"cargo": [...], "kept": n, "errors": [...], "log": [...]}`. Mixes multiple excepts, else, finally, a custom type and chaining. |
| 11 | A Mark in the Sand | `files`, `strings` | `write_note(filename, text)` opens mode `"w"`, writes and closes explicitly; `read_note(filename)` opens `"r"` and returns the text. Tests use `"note.txt"`, write, read, inspect with plain `open`, then remove it. |
| 12 | The Long Tally | `files`, `for` | `sum_numbers(filename)`: one integer per line, blank lines skipped, return the total and `0` for an empty file. Fixtures include a trailing newline and negative numbers. |
| 13 | Add to the Logbook | `files`, `strings` | `append_log(filename, message)` uses mode `"a"` and writes `message + "\n"`; `read_log(filename)` returns the stripped non-empty lines in order. Tests append twice; a `"w"` wrong answer loses the first entry. |
| 14 | The Missing Page | `files`, `try/except` | `read_or_default(filename, default="(empty)")` returns the file's text, or `default` on `FileNotFoundError`; any other error propagates. Tests: existing file, missing file, explicit default. |
| 15 | The Door That Closes Itself | `files`, `context managers` | `read_records(filename)`: `with open(...)` iterate the file, strip each line, drop blanks, return a list; `first_and_rest(filename)` returns `(first, rest_count)` in one pass. The brief explains that `with` closes the file even if the body raises. |
| 16 | The Ledger of the Isle | `files`, `hash maps` | `tally_scores(filename)`: lines `name,score`, fields stripped, totals summed per name in a dict (names repeat), blank lines skipped, score cast with `int`. Tests include repeated names, negatives, a blank line and padded fields. |
| 17 | Rows of the Tide | `files`, `lists` | `read_table(filename)` uses `import csv` and `csv.reader`, drops the header, returns rows as lists of strings. The fixture has a quoted `"Dock, East"` field to prove `split(",")` is not enough. |
| 18 | Writing the Chart | `files`, `lists` | `write_table(filename, rows)` uses `csv.writer`; `write_records(filename, records, fieldnames)` uses `csv.DictWriter` with `writeheader()`. Tests read the file back with `csv.reader`, including a value containing a comma. |
| 19 | The JSON Conch | `files`, `hash maps` | `save_state(filename, state)` uses `json.dump`, `load_state(filename)` uses `json.load`; round-trip a nested dict holding str, int, float, bool, None and a list. Tests compare the loaded value to the original and check the file is valid JSON text. |
| 20 | **BOSS: The Keeper of the Drowned Archive** | `files`, `exceptions`, `hash maps`, `context managers` | `merge_logs(filenames, out_csv, out_json)`: read each file with a `with` block, merge `key=value` lines into one dict (last wins). A missing file is recorded in `missing` and skipped (`except FileNotFoundError`); a malformed line raises `ArchiveError` naming the file and line. Write sorted rows to CSV and `{"files": n, "missing": [...], "keys": [...]}` to JSON. Return the merged dict. Tests: all normal, missing file, malformed line, empty file. |
| 21 | One at a Time | `generators`, `yield` | `countdown(n)` yields `n` down to `1`; `collect(gen)` returns `list(gen)`. Tests include `n=0`, two `next()` calls followed by `StopIteration`, and `iter(gen) is gen`. |
| 22 | The Lazy Lantern | `generators`, `yield`, `files` | `read_lines_lazy(filename)` opens the file with `with` and yields stripped non-empty lines. Nothing is read until the first `next()`. Tests: full read, partial read then `close()`, and the file is closed afterwards. |
| 23 | The Running Total | `generators`, `yield` | `running_total(numbers)` yields the cumulative sum, keeping a local total between yields. Tests: `[1, 2, 3] → [1, 3, 6]`, empty → `[]`, negatives. |
| 24 | The Endless Tide | `generators`, `yield` | `powers_of_two()` is infinite; `take(gen, n)` pulls exactly `n` items with `for` + `break` (never `list(gen)`). Tests: `take(powers_of_two(), 5) == [1, 2, 4, 8, 16]`, `n=0`, and a shared generator resumes on a second `take`. |
| 25 | The Short Form | `generators`, `comprehensions` | `sum_squares(n)` = `sum(x * x for x in range(n))`; `first_over(limit, values)` = `next((v for v in values if v > limit), None)`. The brief contrasts the list comprehension (builds it all) with the generator expression (one at a time). |
| 26 | Pipes in the Shallows | `generators`, `higher-order functions` | Three lazy stages, `evens(nums)`, `squares(nums)` and `first_n(nums, n)`; `pipeline(nums, n)` composes them. Tests: `pipeline(range(10), 3) == [0, 4, 16]`, empty input, `n` larger than the stream. |
| 27 | Yield From the Depths | `generators`, `yield` | `flatten(nested)` recursively yields every leaf, using `yield from` for lists and tuples and treating strings as leaves; `chain_all(*iterables)` uses `yield from` on each argument. Tests: deeply nested, empty, `chain_all([1, 2], (3,), "ab")`. |
| 28 | The Counting Shell | `generators`, `for` | With `import itertools`: `first_multiples(n, start=3)` = `islice(count(start, start), n)`; `label_cycle(labels, n)` = `islice(cycle(labels), n)`. Tests: `[3, 6, 9, 12]`, cycling repeats, empty labels → `[]`. |
| 29 | Strain and Stop | `generators`, `lambdas` | `prefix_until_negative(nums)` = `list(takewhile(...))`; `after_marker(nums, marker)` = `list(dropwhile(...))[1:]`. Tests: marker first, marker missing → `[]`, empty input. |
| 30 | **BOSS: The Lazy Leviathan** | `generators`, `yield`, `files` | A streaming log analyser over lines `LEVEL message`: `log_lines(filename)` yields `(level, message)` tuples and skips blanks; `only(lines, level)` filters lazily; `first_errors(filename, n)` returns the first `n` ERROR messages via `islice`, never a full read; `count_levels(filename)` tallies every level in one pass. Tests: a written fixture, empty file, and laziness proved by taking one item and closing the generator. |
| 31 | The Gate Revisited | `context managers`, `files` | `copy_file(src, dst)`: `with open(src) as reader, open(dst, "w") as writer:` copies line by line and returns the line count. No `shutil`. Tests: destination matches source, source untouched. |
| 32 | Your Own Gate | `context managers`, `classes`, `dunder methods` | `class Ledger` appends `"enter"` in `__enter__` (returning a list) and `"exit"` in `__exit__` (returning `None`); `record(actions)` uses `with Ledger() as log:` and returns the log. Tests: `record(["a", "b"]) == ["enter", "a", "b", "exit"]` and exit still runs when the body raises. |
| 33 | The Gate That Swallows | `context managers`, `exceptions` | `class SuppressValueError` returns `True` from `__exit__` only when `exc_type is ValueError`, and `False` otherwise; `safe_int(text, default)` uses it and returns `default` when suppressed. Tests: `"12"`, `"x"`, and a `1 / 0` body that still raises. |
| 34 | Exit with Evidence | `context managers`, `exceptions` | `class Recorder` stores `{"type": ..., "message": ...}` in `__exit__` (both `None` when clean) and always returns `False`; `run_and_record(fn)` catches outside and returns `(result_or_None, record)`. Tests: a clean function and a raising one. |
| 35 | The Generator Gate | `context managers`, `generators` | `@contextlib.contextmanager def tag(name, events)` appends `"<name>"`, yields, and appends `"</name>"` in `finally`; `render(name, actions, events)` runs the block. Tests: normal body and raising body both close the tag. |
| 36 | The Safety Net | `context managers`, `try/except` | `@contextmanager def collect_errors(errors)` catches `Exception` into a formatted string; `run_steps(steps)` wraps each step in its own block so every error is collected and later steps still run. Tests: two failing steps and one good step. |
| 37 | Nested Gates | `context managers`, `exceptions` | `Outer(log)` and `Inner(log)` class managers append enter/exit entries; `run_nested(log, raise_inside)` uses `with Outer(log) as o, Inner(log) as i:`. Tests assert exits are inner-then-outer on both paths and that the error propagates. |
| 38 | The Cleanup Crew | `context managers`, `files` | `class ManagedFile` wraps `open`, returns the handle from `__enter__`, and closes it plus logs `"closed"` in `__exit__`; `count_lines(filename)` uses it. Tests check `.closed` is `True` after both clean and raising blocks. |
| 39 | The Stack of Doors | `context managers`, `exceptions` | `run_stack(names, exits, blow_up=False)` uses `with contextlib.ExitStack() as stack:` to enter one small manager per name and register `stack.callback(...)` entries; it returns the entered values. Tests: exits are LIFO, and callbacks still run when the body raises. |
| 40 | **BOSS: The Barnacle Gatekeeper** | `context managers`, `generators`, `exceptions`, `files` | `TideGate` is a class manager that opens a file for writing in `__enter__` (returning the handle), logs enter/exit, suppresses `TideError` but not `ValueError`; `section(name)` is a `@contextmanager` that nests and logs. `process(filename, actions)` runs actions inside nested gates, writes survivors, returns `{"written": [...], "events": [...], "suppressed": n}` and always closes the file. Tests: suppression vs propagation, nesting order, file contents, cleanup on error. |
| 41 | The First Wave | `asyncio`, `await` | `async def greet(name)` returns `"Ahoy, <name>!"`; `run_greet(name)` = `asyncio.run(greet(name))`. The brief: calling an async function returns a coroutine, `await` runs it, `asyncio.run` starts and closes the loop. Tests call `run_greet`. |
| 42 | The Sleeping Shallows | `asyncio`, `await` | `async def count_sheep(n)` appends `1..n` with `await asyncio.sleep(0.001)` between, returning the list. Tests: `n=3`, `n=0`. The brief: `await sleep` hands control back to the loop. |
| 43 | Two Waves, One Ocean | `asyncio`, `await` | `async def slow_double(n)` sleeps 1 ms and returns `n * 2`; `double_all(nums)` gathers all of them at once. Tests: results stay in input order, empty list → `[]`. |
| 44 | Gather the Fleet | `asyncio`, `await`, `exceptions` | `gather_all(coros)` = `await asyncio.gather(*coros)`; `gather_safe(coros)` = `gather(*coros, return_exceptions=True)`. Tests: one coroutine raises `ValueError`; `gather_all` propagates it, while `gather_safe` puts the exception object at its index and keeps the other results. |
| 45 | The Task Lantern | `asyncio`, `await` | `worker(i, events)` appends `("start", i)`, sleeps 1 ms, appends `("end", i)`, returns `i * 10`; `make_tasks(n, events)` creates tasks with `create_task`, checks each is in `asyncio.all_tasks()`, awaits each and returns the results. |
| 46 | The Timeout Reef | `asyncio`, `try/except` | `with_timeout(coro, seconds)` = `await asyncio.wait_for(coro, seconds)`, returning `"timed out"` on `asyncio.TimeoutError`. Tests: a fast coroutine succeeds; a 10 ms sleep with a 1 ms timeout returns `"timed out"`; a `ValueError` from inside still propagates. |
| 47 | Catching the Wave's Error | `asyncio`, `exceptions` | `class TideError(Exception)`; `fetch(mode)` returns 1, raises `TideError` or raises `ValueError`; `safe_fetch(mode)` returns `"tide: storm"` or `"value: kraken"`. Tests also await a task and watch the error surface at the await. |
| 48 | Cancel the Rogue Wave | `asyncio`, `exceptions`, `finally` | `worker(events)` logs `"started"` and `"tick"`, catches `asyncio.CancelledError` (logs `"cancelled"`, re-raises) and logs `"cleanup"` in `finally`; `run_and_cancel()` creates the task, sleeps 2 ms, cancels it, awaits it while catching `CancelledError`, and returns events. Tests: cleanup present, `task.cancelled()` is `True`. |
| 49 | Don't Block the Deck | `asyncio`, `await` | `interleave(blocking)` gathers two writers that append `"a1", "a2"` and `"b1", "b2"`, with `await asyncio.sleep(0.001)` between writes, or `time.sleep(0.002)` when blocking. Expected: `["a1", "b1", "a2", "b2"]` vs `["a1", "a2", "b1", "b2"]`. No timing assertions, only ordering. |
| 50 | **BOSS: The Storm Conductor** | `asyncio`, `await`, `exceptions` | `class StormError(Exception)`; `voyage(name)` sleeps 1 ms, raises for names starting with `"lost"`, otherwise returns `name.upper()`; `run_fleet(names)` gathers with `return_exceptions=True` and returns `{"arrived": [...], "lost": [...]}` in input order; `run_before_storm(names, budget)` wraps it in `wait_for` and returns `{"arrived": [], "timeout": True}` when the budget trips. Tests: all good, some lost, timeout, empty fleet. |
| 51 | The Message Buoy | `asyncio`, `queues` | `fill(queue, items)` puts each item; `drain(queue)` consumes until the `None` sentinel, calling `task_done()`, and returns the items in order. Tests: order preserved, sentinel-only → `[]`. |
| 52 | The Bounded Channel | `asyncio`, `queues` | `prove_backpressure()` uses `Queue(maxsize=1)`: put 1, start a task putting 2, `await asyncio.sleep(0)`, record whether it is still pending, get 1, await the producer, get 2; return `(blocked, [1, 2])`. Tests: maxsize 1 blocks, maxsize 2 does not. |
| 53 | The Crew of Consumers | `asyncio`, `queues` | `worker(q, results)` gets until `None` (with `task_done`), doubling items; `run_crew(items, workers=2)` fills the queue, starts workers, `await q.join()`, sends one sentinel per worker, gathers them and returns sorted results. Tests: each item exactly once, workers greater than items, empty input. |
| 54 | Cancel with Grace | `asyncio`, `exceptions`, `finally` | `queue_worker(q, events)` waits on an empty queue and, when cancelled, logs `"cancelled"` and then `"cleanup"`; `run_cancel()` cancels after 1 ms and returns events. Tests: both entries present, task cancelled, no hang. |
| 55 | The Semaphore Lighthouse | `asyncio`, `await` | `limited(active, sem)` does `await sem.acquire()` in a `try`, updates `active["now"]` and `["peak"]`, sleeps 2 ms and releases in `finally`; `run_limited(n=5)` returns the peak (2) and `run_unlimited(n=5)` returns 5. Tests: peak is exactly 2 with the semaphore, 5 without. |
| 56 | The Event Beacon | `asyncio`, `await` | `waiter(events, ev)` logs `"waiting"`, awaits `ev.wait()`, logs `"through"`; `fire(events, ev, delay)` sleeps, logs `"firing"`, sets the event; `rendezvous()` gathers them in that order. Tests: `["waiting", "firing", "through"]`, and a second `wait()` returns immediately once set. |
| 57 | Shield the Precious Wave | `asyncio`, `exceptions` | `treasure()` sleeps 2 ms and returns `"gold"`; `grabbed_then_cancelled(shielded)` waits with a 1 ms timeout around `shield(task)` or the bare task, then returns `"gold"` (shielded: the task survived) or `"lost"` (unshielded: the task was cancelled). |
| 58 | The Waiting Room | `asyncio`, `await` | `quick()` returns `"quick"`; `slow()` sleeps 5 ms and returns `"slow"`; `first_done()` uses `asyncio.wait(..., return_when=FIRST_COMPLETED)`, cancels pending tasks and returns the sorted done results (`["quick"]`); `wait_all()` returns `["quick", "slow"]`. |
| 59 | The Grand Fleet | `asyncio`, `queues`, `exceptions` | `run_port(jobs, workers=2, budget=0.1)`: a job queue, workers that sleep 1 ms and raise `ValueError` on `"bad"` jobs, results `{"ok": [...], "failed": [...]}`, and `await q.join()` inside `wait_for`. On timeout return the partial report with `"timeout": True` after cancelling workers in `finally`. Tests: normal, one bad job, a tiny budget, empty jobs. |
| 60 | **BOSS: The Drowned Admiral** | `asyncio`, `queues`, `exceptions`, `await` | `command_fleet(ships, workers=3, budget=1)`: a producer enqueues ships; workers sail with 1 ms sleeps and raise `KrakenError` for names containing `"kraken"`; a monitor awaits `q.join()` under `wait_for`; the report is `{"arrived": [...], "lost": [...], "timeout": bool}`. A `finally` cancels and awaits every worker so no task leaks. Tests: all safe, one kraken, timeout, empty fleet, no leaked tasks. |
| 61 | The Loop of Doors | `generators`, `context managers`, `files` | `audited_lines(filename, audit)` is a generator that opens the file with `with`, yields stripped lines and appends `"closed"` in `finally`. Tests: full read, partial read then `gen.close()`, audit gets `"closed"` both times. |
| 62 | The Error Tide | `exceptions`, `asyncio`, `generators` | `class TideError(Exception)` carries a `kind` attribute; `risky_items(items)` is a generator that yields clean items and raises `TideError` on items starting with `"!"`; `async def process(items)` consumes the generator with try/except, runs a 1 ms async step per good item, gathers them and returns `{"ok": [...], "errors": [...]}`. Tests: mixed, all bad, empty. |
| 63 | The Archive of Tides | `files`, `generators`, `hash maps` | `stream_records(filename, bad_lines)` yields a dict per JSON line, appending line numbers that fail to parse; `summarise(filename, out_json)` counts by `kind` and writes `{"counts": ..., "bad_lines": [...], "total": n}` with a `with` block. Tests: fixture with bad lines, empty file, output re-read with `json`. |
| 64 | The Lighthouse Protocol | `asyncio`, `context managers`, `generators`, `files` | `@contextmanager beacon(name, events)` logs `"on:<name>"` / `"off:<name>"` and suppresses `SignalError`; `read_jobs(filename)` yields job dicts from JSON lines; `async def run_beacon(filename)` runs each job inside a beacon with a 1 ms async step and returns `{"done": [...], "failed": [...], "events": [...]}`. Tests: clean, one suppressed signal, one failure, malformed line, every `"on"` paired with an `"off"`. |
| 65 | **FINAL BOSS: The Maelstrom Heart** | `exceptions`, `files`, `generators`, `context managers`, `asyncio`, `await` | The region finale: a custom hierarchy (`MaelstromError`, `RogueWaveError(MaelstromError)`, `LostCargoError(MaelstromError)`), a JSON manifest streamed through a lazy generator, a `@contextmanager` that guarantees cleanup and suppresses only `RogueWaveError`, and an asyncio worker pool with a queue, per-job timeout, cancellation when the budget runs out, and a final JSON report written to disk. `async def sail(manifest_path, report_path, budget=1)` returns `{"arrived": [...], "lost": [...], "skipped": [...], "timeout": bool}` and writes the same report. Tests (10–14, ≥ 4 hidden): clean run, rogue wave, lost cargo, malformed manifest line, timeout, empty manifest, no leaked tasks. |

## Authoring notes

- **Band order is strict.** Do not use a later band's feature early: no `with` before order 15,
  no `yield` before 21, no `asyncio` before 41. The exceptions band may use functions, loops,
  collections and classes from earlier regions; nothing else.
- **Every quest is self-contained.** Re-define helpers a quest needs (an `InventoryFull`, a
  `TideError`, a `beacon`) inside that quest's starter and solution. Never import from another
  quest or assume its code exists.
- **Classes are fair game** from order 1, because OOP Castle came first: custom exception
  classes (7–10), class-based context managers (32–40) and dunder methods are expected. The
  only decorator in the region is `@contextlib.contextmanager` (35, 36, 40, 64, 65).
- **File I/O.** Use plain `open()` on a relative filename (for example `"tide_log.txt"`),
  never `__file__`, an absolute path, or a path built with `os`/`pathlib`. `os`, `pathlib`,
  `tempfile` and `shutil` are forbidden in solutions. Tests run in a fresh subprocess in a
  shared throw-away directory: each test writes its own fixture, checks results, and may
  remove files with `os.remove` in test code (allowed there) or simply leave them behind.
  No file quest may depend on a file left by another quest or another test.
- **csv/json.** Tests may `import csv`/`json` to write fixtures and read back results;
  solutions use the same modules where the quest is about them (17–20, 63, 65).
- **asyncio determinism.** Keep `asyncio.sleep` between 0 and 10 ms and never assert elapsed
  time. Where order matters, make it deterministic: a coroutine with no `await` finishes
  first, timers fire in due order, a semaphore caps the peak. Every async test drives the
  coroutine with `asyncio.run(...)`. Solutions may expose a thin sync wrapper that calls
  `asyncio.run` when the brief wants one entry point. Cancel and await every task a test
  starts; hidden tests may assert that `asyncio.all_tasks()` has no leftovers.
- **`CancelledError` is a `BaseException`.** Teach `except asyncio.CancelledError` or a
  `finally` block, never `except Exception`, for cancellation cleanup (48, 54, 57, 60).
- **No network, sockets, subprocesses or threads.** asyncio is the only concurrency tool.
  `time.sleep` appears exactly once, at order 49, to demonstrate blocking; everything else
  sleeps with `asyncio.sleep`.
- **Bosses tie the band together** and advance the region arc: the Warden of Wrecks → the
  Keeper of the Drowned Archive → the Lazy Leviathan → the Barnacle Gatekeeper → the Storm
  Conductor → the Drowned Admiral → the Maelstrom Heart. Each has 8–14 tests (≥ 4 hidden),
  ≥ 3 hints and ≥ 3 wrong answers.
- **Reward item mapping** (the eight Archipelago items, one per boss plus one notable
  non-boss):
  - `aa-010` → `exception-ward`
  - `aa-020` → `file-totem`
  - `aa-030` → `generator-shell`
  - `aa-040` → `context-conch`
  - `aa-050` → `asyncio-tide`
  - `aa-058` → `coroutine-compass` (notable non-boss: the Waiting Room)
  - `aa-060` → `await-anchor`
  - `aa-065` → `island-badge`
- **Difficulty/XP ramp.** Orders 1–10: difficulty 3–4, 30–50 XP, boss ~140. Orders 11–40:
  difficulty 4, 40–50 XP, bosses 170–200. Orders 41–65: difficulty 5, 50–60 XP, bosses
  210–250 (the final at 250).
