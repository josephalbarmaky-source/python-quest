# Project decisions

## 2026-12-17 · Course ownership
The owner selected the 160 missions. Trailcraft is the parent product and Python Quest is the Python course. Use one local checkout and one working branch. The most recent known 160-mission source was verified against the Git objects on the laptop. Other handoffs use old paths. Resolve conflicting advice with CURRENT.md, source and tests.

## 2026-12-17 · Practice
The RPG uses a local Python server and file saves. The course runs Python in a browser Worker and uses browser storage. Both can be reached through the launcher. Their rewards are independent so a practice quest never marks a course mission complete. Keep the RPG local for trusted practice.

## 2026-12-17 · Memory and recovery
Keep the search database local and rebuildable from project files. Separate current course, RPG and historical queries. Leave private exports, bulk archives and old agent instructions outside the index. Keep the original project files, Git histories and changes recoverable. No deployment or public push was part of this change.

## Recording a decision
Add a dated heading. Describe the change, the reason, the relevant source or test and any migration needed. Update CURRENT.md when the everyday workflow changes.

## 2026-12-17 · Stable address
Port 4173 was serving an unrelated project. Use 127.0.0.1:14173 for the course from now on. Do not silently fall forward on conflicts. Port 4173 can be selected explicitly for old progress when available. See the recovery procedure in CURRENT.md.

## 2026-12-17 · Course backups
The older course UI could export a JSON file but had no matching restore action. The new Settings import supports version 3 curriculum exports with persistence schema 4. It checks the destination and requests confirmation. Existing course records and unreadable saves block restoration. No saved work was automatically imported. Older versions still use the existing migration code when opened at their original origin.

## 2026-12-17 · Shared source on GitHub
The consolidated 160-mission course and practice game now share one line of development with GitHub main. The import uses the previously published main as its parent to preserve the public history and keep personal archival records local. Track changes with normal commits and fast-forward updates. Check the current branch and upstream before pushing. A GitHub sync does not update the separately hosted site or copy learner saves.

## 2026-12-22 · Output decides whether a mission passes
The owner asked that any code passes when it runs and prints the required output. Validation policies now use `grading: "output"`, so the taught-so-far rules and required techniques no longer block a run. Blocked modules, private attributes, file limits and time limits still apply, because they protect the page. Hidden cases still run, so a copied answer fails wherever a mission reads input. Missions without input can be passed by printing the answer; this is accepted. The technique data stays in the curriculum as a description of what each mission teaches. See `src/runtime/harness.py` and `tests/unit/output-grading.test.js`.

## 2026-12-22 · Mission instructions
Every mission has one goal sentence, short numbered steps and the exact expected output beside the learner's own output. Starters are a single comment. Hints open one at a time. Practice always uses different data from the task. Mission keys and saved work did not change, so no migration is needed.

## 2026-12-22 · VS Code layout
The course uses a VS Code style workbench with Dark Modern, Light Modern and a blue-green theme. A mission and every page must fit on one screen at 1280×720 and 1440×900. `tests/browser/responsive.spec.js` checks all 160 missions. Styles live in `src/styles/`, with one file per area.

## 2026-12-22 · Local model chat
The chat talks to an OpenAI-style server on the learner's own computer. The address check in `src/assistant/client.js` and the page's `connect-src` rule both refuse other hosts, so code never leaves the machine through the chat. Settings use their own storage key, `trailcraft:assistant:v1`, apart from course progress.

## 2026-12-22 · A second edition for claude.ai
The owner asked to use the course on a phone. `npm run build:claude` builds the same source as a private claude.ai artifact, and `IN_CLAUDE` in `src/app/edition.js` marks the few differences. Progress is stored in the artifact's per-person area, one document per mission, and merged by `src/host/course-sync.js` so two devices cannot erase each other's work. The storage key and save format did not change. claude.ai does not serve zip files, so Python's standard library ships as text and `src/runtime/standard-library.js` packs it again in the browser. Import now asks in the app's own dialog in both editions, because claude.ai blocks browser prompts.

## 2026-12-22 · One guided screen on phones
The owner found the first phone layout hard for a beginner: the task, code, output and chat were separate tabs. Under 900px `src/styles/narrow.css` now lays the same elements out as one screen with Run at the bottom, and the sections become a bar along the bottom. While the code has focus everything moves to the top half, because a phone keyboard covers the rest and a page inside claude.ai is not told about it. `src/editor/code-keys.js` offers tap keys only for words the mission already shows. Curly quotes and long dashes from phone keyboards are turned back into plain ones. The wide layout did not change.
