# The working copy

**Trailcraft** uses [GitHub main](https://github.com/josephalbarmaky-source/python-quest/tree/main) for the shared project. A fresh clone uses `main`. The original local workspace at `~/Learning/python-quest/Trailcraft` keeps the branch name `overhaul/current` and tracks `github/main`. They represent the same line of work. Run `git status -sb` and `git log -1 --oneline` to check the current version.

**Python Quest** is the main course inside Trailcraft. It has 160 missions across 19 units, from the first print statement to a final Python project. The active curriculum is version 3 in `src/curriculum/v3/units/`. The course was recovered from local snapshot `0348e54` on the original December 10 branch. Its original history remains in the local archive.

## Start learning

Double-click **Start Trailcraft.command**. It builds the latest local code and opens http://127.0.0.1:14173/ in your browser. Leave the Terminal window running. On Home, select the large mission card to start or continue. **Trail Map** shows all 160 missions on one screen. Stop with Control+C in Terminal before starting a fresh build or running development mode.

**Open practice RPG** on Home opens the optional Python Quest adventure. It has 320 quests in six regions, with a target of 400. **Back to Trailcraft** returns to the course. Course progress stays in your browser. The adventure keeps different saves under `practice/saves/` and gives separate XP.

## How a mission works

The screen is laid out like VS Code: instructions on the left, code in the middle, results below the code and a chat on the right. On a desktop window of 1280×720 or larger at the standard text size, nothing needs scrolling to read a mission. Smaller windows and phones show the parts one at a time.

Each mission has three tabs: **Example**, **Practice** and **Task**. Any code that runs and prints the expected output passes. It does not have to follow the steps or use a certain tool. Missions with input are also checked with other input, so a copied answer does not pass there. A mission without input can be passed by printing the answer.

## Connect a local model to the chat

1. Install and open a model app on the same computer: Ollama, LM Studio or llama.cpp. For Ollama, run `ollama pull qwen2.5-coder:3b`.
2. In a mission, choose the app in the Chat panel and select **Find models**. Then select **Connect**.
3. Ask a question. The chat sends the mission, your current code and your last result to the model.

The page can only reach addresses on this computer (`127.0.0.1` and `localhost`). LM Studio needs **Enable CORS** switched on in its server settings. The chat never decides whether a mission passes. Its settings are saved apart from course progress and are not part of an export.

## Use it on a phone or in a browser

The course also runs as a private page on claude.ai, with no launcher. Open the artifact named **Trailcraft** from the Claude app or a browser while signed in to the owner's account.

- On a phone or a window under 900px, one screen holds the instructions, the expected output, the code and a Run button. The result and the chat open over it. While typing, tap keys for symbols and the mission's own words appear above the code.
- Progress is saved to that Claude account and opens on every device. It is separate from the progress of the course on this computer. To move it, use **Settings → Export saved work** here, then **Import saved work** on the page before starting a mission there.
- Claude answers in the chat, after asking permission, and it uses the owner's Claude plan. A page on claude.ai cannot reach a local model.
- The practice RPG needs its own local server, so it is not on the page.
- A page left open does not show work from another device until it is opened again. Nothing is lost: the newer work wins for each mission.

To update the page, run `npm run build:claude` and publish the files in `dist-claude/` to the same artifact. The build leaves this computer's version alone.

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

The last 80 planned RPG quests are missing. Five belong in Async Archipelago and 75 in Algorithms Abyss. The chat was tested with a stand-in model server, not yet with a real model app. The practice RPG keeps its own look. `src/ui/platform-view.js`, `src/ui/trail-map.js` and `tests/fixtures/trailcraft-foundation-harness.html` are unused leftovers from an older design. The October course has UI polish on a separate branch. Port selected improvements with tests if needed. Browser progress from earlier origins is left in place.
