# The working copy

**Trailcraft** uses [GitHub main](https://github.com/josephalbarmaky-source/python-quest/tree/main) for the shared project. A fresh clone uses `main`. The original local workspace at `~/Learning/python-quest/Trailcraft` keeps the branch name `overhaul/current` and tracks `github/main`. They represent the same line of work. Run `git status -sb` and `git log -1 --oneline` to check the current version.

**Python Quest** is the main course inside Trailcraft. It has 160 missions across 19 units, from the first print statement to a final Python project. The active curriculum is version 3 in `src/curriculum/v3/units/`. The course was recovered from local snapshot `0348e54` on the original December 10 branch. Its original history remains in the local archive.

## Start learning

Double-click **Start Trailcraft.command**. It builds the latest local code and opens http://127.0.0.1:14173/ in your browser. Leave the Terminal window running. Select **Start learning** or **Continue learning** for the next mission. **Explore your trail** shows the course map. Stop with Control+C in Terminal before starting a fresh build or running development mode.

**Open practice RPG** on Home opens the optional Python Quest adventure. It has 320 quests in six regions, with a target of 400. **Back to Trailcraft** returns to the course. Course progress stays in your browser. The adventure keeps different saves under `practice/saves/` and gives separate XP.

## Start editing

Open this folder in your editor. For automatic preview during course edits, stop the launcher and run `npm run dev -- --strictPort`. The separate RPG can run from `practice/` with `python3 run.py`. For the complete experience use the launcher. After changes run `npm run verify`. For RPG changes also run `(cd practice && bash scripts/check.sh)`. Use the [architecture map](ARCHITECTURE.md) for code locations.

## Ask about the code

Double-click **Ask Trailcraft.command**. Try “Which version should I edit?” or “Where are lessons stored?” Search reads the local working files and cites sources. Current course material is the default. Use `python3 tools/memory/memory.py ask --scope rpg "How does grading work?"` for practice, or `--scope history` for old decisions. Run `python3 tools/memory/memory.py refresh` after a batch of edits. See [memory help](../tools/memory/README.md).

## Protect progress

The earlier local address used port 4173. A fresh course at the new address does not mean your old progress was deleted. Keep personal exports outside the repository and check their origin before importing.

If your latest progress was in the old browser rather than an exported file, wait until the other service on 4173 is stopped. Stop the normal launcher and run `./Start\ Trailcraft.command --port 4173` from this folder. Open that address in the original browser profile. Export through Settings, stop that launcher, relaunch normally and import the file on port 14173. For the hosted version, export from the hosted site in the profile you used there.

**Restore before starting a lesson.** On the new address open Settings → Import saved work and select a JSON file from the 160-mission course. Review the completed mission count and confirm. Only an empty course can receive an import. Existing progress cannot be merged or replaced. Use another fresh browser profile if this one already has lessons, notes or drafts. Keep the original file and close other Trailcraft tabs during import.

Use the same browser profile, address and port. In Settings, export saved work before changing machines or clearing browser data. The hosted site, localhost and 127.0.0.1 have different browser storage. To move progress, export from the original and import through Settings after backing up the destination. Save files are excluded from version control and search. No browser data was moved during consolidation.

## Keep one history

1. Open this folder, check the branch, and review uncommitted changes.
2. Make a change on the working branch or a short-lived branch based on it. Record important choices in [DECISIONS.md](DECISIONS.md) and current limitations in this file.
3. Run checks, review the diff and commit the intended files. Use Git tags for milestones. Keep private recovery files outside commits.
4. Before synchronizing, run `git fetch` and `git status -sb`. Pull with `git pull --ff-only` only when clean and behind. If both sides changed, compare the commits and reconcile them first. When ready to publish reviewed changes from the working branch, run `git push github HEAD:main` in the original workspace or `git push` on main in a fresh clone. Verify with `git fetch` and `git rev-list --left-right --count HEAD...@{upstream}`. A synchronized checkout reports two zeros. Never push local archive refs or private history.

## Open work

The last 80 planned RPG quests are missing. Five belong in Async Archipelago and 75 in Algorithms Abyss. The October course has UI polish on a separate branch. Port selected improvements with tests if needed. Browser progress from earlier origins is left in place.
