# Python Quest · Trailcraft practice

The adventure currently contains 320 quests across six regions. The planned total is 400. Launch **Start Trailcraft.command** in the parent folder, then choose **Open practice RPG**. Use **Back to Trailcraft** for the 160-mission course. Adventure saves stay separate from course progress.

A browser RPG that teaches Python from zero to advanced. Wander six regions, solve story
quests by writing real Python, defeat region bosses, and collect XP, items and achievements.
Your code is graded **locally** by a sandboxed Python grader run by a small local server.

No accounts. No cloud. No third-party packages. One command to start.

## Quick start

```bash
python3 run.py
```

Then open <http://127.0.0.1:8765/> (the browser opens automatically unless you pass
`--no-browser`). Requires Python 3.11+ and any modern browser. The server binds to
127.0.0.1 only.

Useful flags:

```bash
python3 run.py --port 9000       # pick a port (falls forward if busy)
python3 run.py --no-browser      # do not open a browser
python3 run.py --saves my-saves  # keep save slots somewhere else
```

## The world

| Region | What you learn |
|---|---|
| 🏡 Variables Village | values, variables, types, strings, numbers, booleans, input/output |
| 🌲 Loop Forest | conditionals, `while`, `for`, `range`, `break`/`continue`, nesting |
| 🔨 Function Forge | functions, arguments, returns, scope, recursion, closures, lambdas |
| 🏰 OOP Castle | classes, methods, dunders, inheritance, composition, properties |
| 🏝️ Async Archipelago | exceptions, files, generators, context managers, asyncio |
| 🌀 Algorithms Abyss | complexity, searching, sorting, structures, trees, graphs, DP |

Every region has a trail of quests with lore, hints, visible and hidden tests, and bosses
that guard the way forward.

## How playing works

1. Pick one of three save slots (or create a hero).
2. Follow the trail. Each quest gives you a story, a task, starter code and tests.
3. Write Python in the editor and press **Run tests** (`⌘`/`Ctrl` + `Enter`).
4. Pass every test to earn XP, level up, find items and unlock achievements.
5. Clear a region's final boss to open the next region.

Hints are free. Replaying a cleared quest gives no extra XP. Saves are plain JSON files in
`saves/` and can be copied or backed up.

## Running the tests

```bash
scripts/check.sh                               # everything, sequentially and time-limited
CONTENT_GATE=1 scripts/check.sh                 # also run the full quest gate

python3 -m unittest discover -s tests -t . -v    # Python: grader, content, progression, saves, server
node --test tests/js/*.test.mjs                  # JavaScript: pure frontend logic
python3 tools/validate_content.py --jobs 4       # every quest: solution passes, wrong answers fail
python3 tools/content_stats.py                   # content dashboard
```

The content gate is the important one: it runs each quest's reference solution against all
of its tests and checks that every listed wrong answer fails.

## Authoring content

Quests are JSON files under `content/quests/<region>/`. The full contract is in
[docs/QUEST_SPEC.md](docs/QUEST_SPEC.md); region outlines live in `docs/regions/`.
Validate your quests with:

```bash
python3 tools/validate_content.py --quest vv-003 --jobs 1
```

## Project layout

```
run.py                  one-command start
server/                 HTTP server, grader, content loader, progression, saves
server/static/          the browser game (vanilla HTML/CSS/ES modules)
content/                world, quests, items, achievements
tools/                  content validator and stats
tests/                  Python and JavaScript test suites
docs/                   quest spec, architecture, review checklist
```

## Design notes

- Everything is standard library: `http.server`, `subprocess`, `resource`, `json` on the
  server; plain ES modules in the browser. No build step, no `node_modules`.
- The grader runs each test in a fresh `python3` subprocess with a wall-clock timeout,
  CPU/memory/file-size limits and a throw-away working directory. It is a friendly
  teaching sandbox, not a hostile-code prison.
- Progression is awarded server-side only after the server itself graded a submission.

More detail in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
