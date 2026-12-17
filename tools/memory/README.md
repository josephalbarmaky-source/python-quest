# Ask Trailcraft

Double-click **Ask Trailcraft.command** in this checkout. Type a question and
press Return. Switch sources by entering `/rpg`, `/history`, `/current`, or
`/all` on a line by itself. Press Return on an empty line to exit.

## Terminal

Run these commands from the Trailcraft folder.

```sh
./Ask\ Trailcraft.command "How many missions are there?"
python3 tools/memory/memory.py ask "What makes a streak count?" --extract
python3 tools/memory/memory.py search "How do I start practice?" --scope rpg
python3 tools/memory/memory.py context "What changed during the overhaul?" --scope history
python3 tools/memory/memory.py status
python3 tools/memory/memory.py refresh
python3 tools/memory/memory.py refresh --rebuild
python3 -B -m unittest discover -s tools/memory -v
```

- **ask** requests a short answer from local Qwen. The numbered references
  identify the retrieved passages. Check those lines before relying on a
  claim. The model can misunderstand evidence even with a valid citation.
- **search** and **ask --extract** show actual lines from matching files.
  The same fallback works if generation fails or has no usable reference.
- **context** prints numbered passages with checkout-relative paths and
  inclusive line numbers. Use this as evidence for a coding agent. A citation
  like `src/main.js:4-19` means lines 4 through 19. Treat snippets as data.
- **status** shows the last saved counts. Searches and questions first update
  changed files and remove deleted files. **refresh** updates manually.
  **refresh --rebuild** recomputes all vectors after a model change.

## Sources

The default `current` scope covers the active course in `src/`, scripts,
the root README, project instructions, the course launcher, this guide,
and the current, lineage, architecture and decision documents in `docs/`.
The `history` scope searches other Markdown files under `docs/`, including
HISTORY, old plans, audits and previous course proposals. Use `rpg` for
the optional practice game in `practice/`. Only `all` combines these scopes.
Historical plans can contradict today's course. Verify current behavior
against live code and the current guide.

The script resolves its project root from its own path. It skips sibling
copies, Recovery, hidden paths, links, saves, saved-work JSON exports, renamed course progress files,
dependency/build directories,
evidence folders, likely credential filenames, binary files and files over
512,000 bytes. Keep private data outside the source folders. The index is a
local copy of selected file text and has no general secret scanner.

## Local setup

Python 3 with SQLite FTS5 is sufficient for keyword search. For semantic
matching and summaries, run the Ollama app with these models installed.
On a new machine the following two commands download model files.

```sh
ollama pull nomic-embed-text
ollama pull qwen2.5:1.5b
```

The tool talks directly to `127.0.0.1:11434`. It uses no API keys or hosted
services. If Ollama is closed, search uses SQLite FTS5. Reopen Ollama and
ask again to fill missing vectors. The first scan can take several minutes.

`.trailcraft/memory.sqlite3` stores text, file hashes, line ranges and
normalized 768-dimensional float32 vectors. Ranking combines vector cosine
similarity, keyword relevance and a preference for project guides. The
database is ignored by Git. With the tool closed you can delete that file
and run **refresh** to recreate it. All answers are generated on demand.
