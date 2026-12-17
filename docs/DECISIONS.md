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
