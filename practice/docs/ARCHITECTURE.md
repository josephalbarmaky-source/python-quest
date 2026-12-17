# Architecture

```
┌───────────────────────────── browser ──────────────────────────────┐
│  index.html + vanilla ES modules (no build step)                    │
│  router → views (map / region / quest) → api client → state store   │
└───────────────────────────────┬────────────────────────────────────┘
                                │ JSON over HTTP on 127.0.0.1
┌───────────────────────────────▼────────────────────────────────────┐
│  server/app.py  ThreadingHTTPServer                                  │
│   ├─ static files (traversal-safe, no external assets)               │
│   ├─ /api/world, /api/quests/<id>       public content only          │
│   ├─ /api/grade  ──► server/grader.py ──► python3 subprocess × test  │
│   ├─ /api/saves  ──► server/saves.py   ──► saves/slot-N.json         │
│   └─ progression.py (pure rules) applied after a passing grade       │
└─────────────────────────────────────────────────────────────────────┘
                                │
                    content/*.json (quests, world, items, achievements)
```

## Why this shape

- **Standard library only.** `http.server` is enough for a local single-player game, and
  `subprocess` + `resource` is the honest way to run learner code in isolation on macOS.
- **No build step.** ES modules are served directly; the browser is the runtime. A learner
  can open the project, read any file, and change it.
- **The server owns the truth.** The browser never computes XP or writes a save directly.
  It submits code; the server grades it, then applies rewards. A tampered client can only
  cheat itself in a single-player game.
- **Content is data.** Quests are JSON, not code. The same loader powers the server, the
  validator and the tests.

## The grader

### Protocol
For every test case, `server/grader.py` starts:

```
python3 -P -s -B runner.py <result-fd>
```

- `-P` keeps the script directory off `sys.path`, so player code cannot import the
  server's own modules; `-s` skips the user site directory.
- `-B` avoids writing `.pyc` files.
- `PYTHONHASHSEED=0` plus a minimal environment makes set/dict iteration deterministic
  across grading runs.
- The job (`{"code": ..., "test_code": ...}`) is sent as JSON on **stdin**.
- The verdict is written as JSON to an **inherited file descriptor**, never stdout/stderr,
  so player output cannot forge a verdict. The runner duplicates the fd, closes the
  original, clears `sys.argv`, then executes the player's code.
- The runner executes player code once, then the test code in the same namespace with a
  helper API: `eq`, `ne`, `check`, `approx`, `contains`, `raises`, `fake_input`, and
  `captured` (the player's stdout snapshot).
- Each test is a fresh process, so tests cannot leak state into each other.

### Limits (parent side)

| limit | value |
|---|---|
| wall-clock per test | 3 s (configurable) |
| total grading time per quest | 10 s |
| CPU (soft/hard, in runner) | 5 s / 6 s |
| address space | 256 MB |
| file size | 1 MB |
| open files | 32 |
| core dumps | 0 |
| concurrent grades per process | 4 |
| submission size | 20 000 chars |
| request body | 1 MB |

On timeout the whole process group is killed (`start_new_session=True` + `killpg`), so a
player's spawned children cannot survive. Verdict size and captured output are truncated.

### Threat model
This is a local teaching game. The grader stops accidents: infinite loops, runaway memory,
disk spam, output floods, crashes. It is **not** a hostile-code sandbox: a determined
author could reach files the server can read. That is acceptable for a game you run on your
own machine, and it is documented rather than pretended otherwise. Never expose the server
to a network interface you do not trust.

## Content model

```
content/
  world.json           6 regions: id, prefix, colour, map position, target count
  items.json           item catalogue (id, name, icon, rarity, description)
  achievements.json     achievement catalogue (id, name, icon, tier, description)
  quests/<region>/<id>.json
```

A quest carries public fields (lore, brief, starter code, hints, visible test names) and
private fields (reference solution, test code, hidden tests, wrong answers). `Content`
indexes everything and exposes `public_world()` / `public_quest()` which strip all private
fields. The API only ever serves the public views.

Structural validation (`server/content.py`) is shared by server, tests and tooling:
ids, prefixes, contiguous order, per-kind test/hint/wrong-answer minimums, compilable
snippets, blocked imports, catalogue references. Runtime validation
(`tools/validate_content.py`) adds the important part: reference solution passes, starter
fails, every wrong answer fails.

## Progression

Pure functions in `server/progression.py`:

- XP curve: reaching level `L` needs `50·(L−1)·L` total XP (quadratic).
- A completion is recorded once per quest; replays earn no XP.
- Attempts are tracked per quest, powering "first try streak" and "comeback" stats.
- Achievements are predicates over `(save, world_index)` keyed by catalogue id; a test
  guarantees the catalogue and the rules agree exactly.
- Region clears are recorded when every quest of a region is complete.
- Items are deduplicated in the inventory.

Save file shape (versioned, forward-compatible via `normalize_save`):

```json
{
  "version": 1,
  "player": {"name": "Ada", "created_at": "...", "updated_at": "..."},
  "xp": 0,
  "completed": {"vv-001": {"score": 1.0, "attempts": 1, "hints": 0, "completed_at": "..."}},
  "attempts": {"vv-001": 1},
  "inventory": ["wooden-badge"],
  "achievements": ["first_steps"],
  "region_clears": [],
  "stats": {"quests_completed": 1, "...": 0}
}
```

Slots are `saves/slot-1.json` … `slot-3.json`, written atomically (temp file + `os.replace`),
guarded by a lock, size-capped on read. Grading a submission and applying its rewards is a
read-modify-write, so the API serializes it per slot with `SaveManager.transaction`: two
simultaneous submissions cannot lose an attempt or award XP twice (covered by a
two-thread integration test).

## HTTP API

| method | path | body | response |
|---|---|---|---|
| GET | `/api/health` | – | `{ok, quests}` |
| GET | `/api/world` | – | world + region quest cards + catalogues |
| GET | `/api/quests/<id>` | – | public quest (no solution/test code) |
| POST | `/api/grade` | `{quest_id, code, slot?, hints_used?}` | grade result; with `slot`: `rewards`, `save`, `save_summary` |
| GET | `/api/saves` | – | `{slots: [...], slots_total}` |
| GET | `/api/saves/<slot>` | – | `{slot, save, summary}` |
| POST | `/api/saves/<slot>` | `{name, overwrite?}` | `{slot, save, summary}` (201) |
| DELETE | `/api/saves/<slot>` | – | `{slot, reset: true}` |

Errors are JSON `{error, status}` with 400/404/405/409/413/500.

## Frontend

```
server/static/
  index.html
  css/style.css
  js/
    app.js          bootstrap, routing
    api.js          fetch wrapper
    actions.js      save/quest side effects
    state.js        tiny observable store
    router.js       hash router
    format.js       level math / formatting      (unit-tested)
    unlock.js       region/quest unlock rules    (unit-tested)
    markdown.js     safe mini Markdown          (unit-tested)
    editor.js       textarea behaviour          (pure parts unit-tested)
    hud.js          top bar
    ui.js           toasts, modals
    views/          map.js, region.js, quest.js, modals.js
```

Rendering is template-string HTML with escaped content and delegated listeners. Quest text
goes through the Markdown renderer, which escapes HTML first. Drafts and revealed hints are
kept in `localStorage` per quest; the save itself lives on the server.

## Testing strategy

| layer | suite |
|---|---|
| grader | `tests/test_grader.py`: pass/fail/syntax/runtime/timeout/print/input/helpers/exit/output caps |
| content | `tests/test_content.py`: schema mutants, catalogues, public views, real content valid |
| progression | `tests/test_progression.py`: levels, rewards, replays, streaks, achievements, catalogue agreement |
| saves | `tests/test_saves.py`: slots, corruption, oversize, atomic writes |
| server | `tests/test_server.py`: real HTTP on an ephemeral port, grades, save lifecycle, traversal |
| frontend logic | `tests/js/*.test.mjs`: level math, unlock rules, Markdown escaping, editor operations |
| content gate | `tools/validate_content.py`: every quest's solution/wrong answers/starter |

Browser QA is done manually (or with the `agent-browser` skill) against a locally running
server: map, region, quest, hint, run, reward, save slots, reload persistence, mobile width.
