# Which Trailcraft is current?

Use the [main branch](https://github.com/josephalbarmaky-source/python-quest/tree/main) for the shared source. The original Mac workspace tracks this branch as `overhaul/current`. Follow [CURRENT.md](CURRENT.md) for updates. The 160-mission course came from the December 10 v3 baseline. The following hashes are historical references. Some only exist in local recovery archives.

| Source | Recovered tip | Meaning |
| --- | --- | --- |
| Local December v3 | `0348e54` | 22 commits beyond the refined September course, including runtime, storage, offline and browser-test work. Starting point of this checkout. |
| Separate December adventure | `285205f` plus seven local file changes | Included under `practice/`. Separate game, 320 quests. |
| Local October v2 | `528624e` | 100 missions, 16 units. 17 commits beyond the former main. Preserved as `archive/v2-100` in the original repository. |
| September publication | `0a7e2ea` | Sites packaging snapshot. A separate hosted copy with separate browser storage. |
| Refined v3 | `1fcac6c` | 160 missions, Home, activity, 19 units. Ancestor of the current course. |
| Former GitHub main | `bd3ef98` | September v2, 100 missions. Its backup tip `5ca572e` has an identical file tree and different history. |

The original local v3 history and September GitHub main had different roots. On December 17 the consolidated course and RPG from local snapshot `82b2637` were imported as a new commit on the previously published main. GitHub retains the earlier v2 history. The original local history stays archived separately. The October backup and October v2 tip had identical trees. Do not merge historical archives into main.

Edit lessons under `src/curriculum/v3/units/`. The v3 manifest, registry and schema control ordering and validation. The legacy catalog and migration fixtures keep old saves readable. Preserve lesson keys when changing visible text or numbering.

[Historical record](HISTORY.md) · [Decisions](DECISIONS.md)
