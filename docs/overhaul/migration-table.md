# Saved-work migration and recovery

Persistence schema **4** is independent of curriculum version **3**. The active course has 160 stable mission keys; display numbers are compatibility indices, never a migration rule. The same local origin and primary key, `teaching-myself:python-quest:v1`, remain in use.

## Before replacement

`loadProgress` saves the exact original storage string under `teaching-myself:python-quest:v1:legacy-original` before a legacy or fallback state can replace it. An existing different backup receives a content-fingerprint suffix; collisions receive another suffix instead of overwriting anything. The backup is read back and compared byte for byte. `saveProgress` independently repeats this safeguard, including callers that bypass loading.

If storage refuses the backup or silently fails to retain it, loading still exposes the recoverable migrated work in memory, with `persistence.status = "backup-failed"`. Saving refuses to overwrite the original. A later save retries the backup first. A failed initial read instead reports `read-failed` and refuses saving until the existing work can be loaded again. Main-save quota failures return `{ ok: false, error }` and leave any completed backup intact.

The original backup is never modified by ordinary saving or repeated migration. To recover an original manually, export its raw string first, stop the app, then restore that string to the primary key and reload; the migration is deterministic and can be repeated. The archive retains bounded readable records while the untouched backup also retains malformed, oversized, or unknown original fields.

## What is preserved

- Schema 3 gets the frozen titles and task briefs from the 100-mission course. Schemas 1 and 2 retain `sourceSchemaVersion`, the explicit `legacy-schema-N` identity, and neutral “Previous lesson N” labels because their historical ordering is not assumed.
- Every legacy numbered mission has a readable archive entry. Its note, task draft, passing solution, project snapshot, run count and revealed-hint count remain attached to the old number. Incompatible old code is never inserted into a new task editor.
- Lifetime XP is retained as the legacy reward balance. Previous badge strings retain their source curriculum in `legacyRewards`; new-course rewards are added separately. If older versions omit their balance, the fallback uses their recorded completion awards rather than assuming the 100-course reward schedule.
- Only schema-3 completions in the explicit reviewed equivalence table transfer. Imported completions carry `{ curriculumVersion: "legacy-100", levelId }`, award zero new XP, and cannot earn XP or a badge again on replay. Their original solution remains visible in the archive.
- A valid later completion remains reachable across gaps. It does not satisfy a missing new prerequisite: opening further work requires the full prerequisite chain. `highestUnlockedLevelId` is a compatibility field for the next unmet accessible mission, not permission to open every smaller number.

## Active save contract

`completed`, task `drafts`, `practiceDrafts`, task `attempts`, `practiceAttempts`, `learningRuns`, assessed `revealedHints`, `practiceHints`, `notes`, and `projectSnapshots` are stored by stable mission key. `currentLessonKey` replaces the saved current display number, and project-draft lineage stores an upstream `lessonKey`. Loading resolves these identities into the current numeric indices for the existing controller APIs. Project snapshots are rebuilt from authoritative passing code and revision.

`currentPage` and `currentStage` survive reload. Learn is a read-only example, Practice and Your task have independent drafts, resets, hints and run counts. Only a verified current Your task result completes a mission. Reducer run correlation includes lesson, stage and run ID; worker status callbacks retain that origin. Switching page preserves execution; switching stage or lesson is refused while running/stopping and clears transient results after execution ends. Runtime objects are not persisted.

The pure `serializeProgress(state)` export captures the latest in-memory drafts even when browser storage cannot save. Its JSON includes the archive and any pending raw backup payload, without a runtime object. Resetting current-course work retains previous-course archive entries, legacy tokens/badges, imported completion credits, and backup metadata; clearing those credits alone would allow duplicate imported rewards.

## Reviewed equivalences

| Old mission | New stable key | Why completion can transfer |
|---|---|---|
| 17 — Choose Among Three Paths | `decisions/three-categories` | Both read a numeric score, use an ordered `if`/`elif`/`else` threshold chain, and produce exactly one of three categories. The old grader checks low, middle and high paths and enforces the chain. Changed thresholds and labels do not add a new assessed technique. |
| 25 — Make a List | `lists/literal` | Both store and display one ordered three-item string list. Only literal contents change. |
| 26 — Count List Items | `lists/length` | Both create a fixed string list and calculate its length with `len`. The new output label adds no new assessed technique. |
| 43 — Define and Call a Function | `functions/first-function` | Both define a no-argument function, print a literal inside it, and call it. Repeating the call is scaffolding for the same technique. |
| 68 — Import One Tool | `modules/mean` | Both selectively import `statistics.mean` and apply it to a fixed numeric list. Label and formatting use existing prerequisites. |
| 75 — Run Setup with __init__ | `classes/initializer` | Both demonstrate construction triggering a no-argument initializer with a fixed printed message. Repeating construction adds no new technique. |
| 78 — Checkpoint: Explorer Card Class | `classes/two-attributes` | Both initialize name and role attributes and read them back for a formatted card. Values change but the object contract remains the same. |
| 79 — Give an Object a Method | `classes/method` | Both define `signal(self)` returning a literal and print its result through an instance. |

There is no opening-lab equivalence: the new first 18 missions combine lab-specific formulas, input and numeric formatting that the original short exercises did not establish. Topic resemblance alone is insufficient. New missions that add dynamic input, collection processing, a second technique, boundary handling or a project contract remain incomplete until their own task passes.

Old file-writing missions remain archived: the new file checks verify actual bytes, which the previous stdout-only results did not establish. New automation and final-project missions have expanded contracts and therefore receive no completion transfer.

## Explicit legacy route and completion map

`src/persistence/legacy-map.js` exports separate frozen `LEGACY_ROUTE_MAP` and `LEGACY_COMPLETION_EQUIVALENCES` objects. A route value of `null` resolves to `#/archive/legacy-N`; it does not silently reinterpret N as a new display number. Both tables remain explicit so future route changes cannot accidentally award completion.

The focused persistence/state suite covers all eight equivalences, all 100 explicit routes, full old-course preservation, fresh/partial saves, gaps, quota and read failures, silent backup failure, repeated migration, independent stage records, stale results and confirmations, export during a failed save, current-course reset, and actual project continuation at missions 153–160. The 67 tests pass with the complete 160-mission curriculum. Owned ESLint, Prettier and whitespace checks pass. Browser migration and the full application gates are integration checks owned by the main overhaul task.

| Old ID | Original title (schema 3) | Route | Completion |
|---|---|---|---|
| 1 | Show Your First Text | `#/archive/legacy-1` | Archive only |
| 2 | Read a Small Script | `#/archive/legacy-2` | Archive only |
| 3 | Print a Number | `#/archive/legacy-3` | Archive only |
| 4 | Add and Subtract | `#/archive/legacy-4` | Archive only |
| 5 | Multiply and Group | `#/archive/legacy-5` | Archive only |
| 6 | Checkpoint: Camp Supply Sign | `#/archive/legacy-6` | Archive only |
| 7 | Name and Update a Value | `#/archive/legacy-7` | Archive only |
| 8 | Inspect and Convert Values | `#/archive/legacy-8` | Archive only |
| 9 | Place One Value in Text | `#/archive/legacy-9` | Archive only |
| 10 | Change Letter Case | `#/archive/legacy-10` | Archive only |
| 11 | Ask for Text | `#/archive/legacy-11` | Archive only |
| 12 | Checkpoint: Welcome Card | `#/archive/legacy-12` | Archive only |
| 13 | Turn Text into a Number | `#/archive/legacy-13` | Archive only |
| 14 | Ask Whether Values Match | `#/archive/legacy-14` | Archive only |
| 15 | Combine Comparisons | `#/archive/legacy-15` | Archive only |
| 16 | Choose Between Two Paths | `#/archive/legacy-16` | Archive only |
| 17 | Choose Among Three Paths | `decisions/three-categories` | Reviewed equivalent |
| 18 | Checkpoint: Trail Gate | `#/archive/legacy-18` | Archive only |
| 19 | Update a Number in Place | `#/archive/legacy-19` | Archive only |
| 20 | Repeat While Something Is True | `#/archive/legacy-20` | Archive only |
| 21 | Visit a Number Sequence | `#/archive/legacy-21` | Archive only |
| 22 | Choose Where a Range Starts and Stops | `#/archive/legacy-22` | Archive only |
| 23 | Keep a Running Total | `#/archive/legacy-23` | Archive only |
| 24 | Checkpoint: Expedition Counter | `#/archive/legacy-24` | Archive only |
| 25 | Make a List | `lists/literal` | Reviewed equivalent |
| 26 | Count List Items | `lists/length` | Reviewed equivalent |
| 27 | Pick an Item by Position | `#/archive/legacy-27` | Archive only |
| 28 | Change and Add List Items | `#/archive/legacy-28` | Archive only |
| 29 | Visit Every List Item | `#/archive/legacy-29` | Archive only |
| 30 | Checkpoint: Supply Manifest | `#/archive/legacy-30` | Archive only |
| 31 | Label Values in a Dictionary | `#/archive/legacy-31` | Archive only |
| 32 | Look Up a Dictionary Value | `#/archive/legacy-32` | Archive only |
| 33 | Change a Dictionary Value | `#/archive/legacy-33` | Archive only |
| 34 | Visit Dictionary Keys | `#/archive/legacy-34` | Archive only |
| 35 | Visit Dictionary Key-Value Pairs | `#/archive/legacy-35` | Archive only |
| 36 | Checkpoint: Explorer Record | `#/archive/legacy-36` | Archive only |
| 37 | Pack and Unpack a Tuple | `#/archive/legacy-37` | Archive only |
| 38 | Keep Unique Values in a Set | `#/archive/legacy-38` | Archive only |
| 39 | Ask Whether a Collection Contains a Value | `#/archive/legacy-39` | Archive only |
| 40 | Use Membership with Different Collections | `#/archive/legacy-40` | Archive only |
| 41 | Choose a Collection for the Job | `#/archive/legacy-41` | Archive only |
| 42 | Checkpoint: Route Tags | `#/archive/legacy-42` | Archive only |
| 43 | Define and Call a Function | `functions/first-function` | Reviewed equivalent |
| 44 | Receive a Value with a Parameter | `#/archive/legacy-44` | Archive only |
| 45 | Supply Arguments to a Function | `#/archive/legacy-45` | Archive only |
| 46 | Return a Result | `#/archive/legacy-46` | Archive only |
| 47 | Provide a Default Argument | `#/archive/legacy-47` | Archive only |
| 48 | Checkpoint: Route Analyzer | `#/archive/legacy-48` | Archive only |
| 49 | Read an Error Message | `#/archive/legacy-49` | Archive only |
| 50 | Catch Division by Zero | `#/archive/legacy-50` | Archive only |
| 51 | Catch Number Conversion Errors | `#/archive/legacy-51` | Archive only |
| 52 | Build a Safe Converter | `#/archive/legacy-52` | Archive only |
| 53 | Stop Early for Invalid Data | `#/archive/legacy-53` | Archive only |
| 54 | Checkpoint: Safe Score | `#/archive/legacy-54` | Archive only |
| 55 | Open a File Safely | `#/archive/legacy-55` | Archive only |
| 56 | Write Text to an Open File | `#/archive/legacy-56` | Archive only |
| 57 | Put Lines in a Text File | `#/archive/legacy-57` | Archive only |
| 58 | Read a Whole File | `#/archive/legacy-58` | Archive only |
| 59 | Read a File One Line at a Time | `#/archive/legacy-59` | Archive only |
| 60 | Remove Line Endings with strip() | `#/archive/legacy-60` | Archive only |
| 61 | Checkpoint: Score Log | `#/archive/legacy-61` | Archive only |
| 62 | Import a Module | `#/archive/legacy-62` | Archive only |
| 63 | Call math.sqrt() | `#/archive/legacy-63` | Archive only |
| 64 | Round Up with math.ceil() | `#/archive/legacy-64` | Archive only |
| 65 | Reset a Random Sequence | `#/archive/legacy-65` | Archive only |
| 66 | Choose a Random Whole Number | `#/archive/legacy-66` | Archive only |
| 67 | Checkpoint: Expedition Planner | `#/archive/legacy-67` | Archive only |
| 68 | Import One Tool | `modules/mean` | Reviewed equivalent |
| 69 | Give an Imported Tool a Short Name | `#/archive/legacy-69` | Archive only |
| 70 | Combine Module Results in a Function | `#/archive/legacy-70` | Archive only |
| 71 | Choose a Repeatable List Item | `#/archive/legacy-71` | Archive only |
| 72 | Checkpoint: Mission Forecast | `#/archive/legacy-72` | Archive only |
| 73 | Define a Class | `#/archive/legacy-73` | Archive only |
| 74 | Make an Object from a Class | `#/archive/legacy-74` | Archive only |
| 75 | Run Setup with __init__ | `classes/initializer` | Reviewed equivalent |
| 76 | Store Data on an Object | `#/archive/legacy-76` | Archive only |
| 77 | Read Data from an Object | `#/archive/legacy-77` | Archive only |
| 78 | Checkpoint: Explorer Card Class | `classes/two-attributes` | Reviewed equivalent |
| 79 | Give an Object a Method | `classes/method` | Reviewed equivalent |
| 80 | Give a Method More Information | `#/archive/legacy-80` | Archive only |
| 81 | Return Data from a Method | `#/archive/legacy-81` | Archive only |
| 82 | Change an Object's State | `#/archive/legacy-82` | Archive only |
| 83 | Keep Objects Independent | `#/archive/legacy-83` | Archive only |
| 84 | Checkpoint: Quest Pack Class | `#/archive/legacy-84` | Archive only |
| 85 | Project: Parse Quantities | `#/archive/legacy-85` | Archive only |
| 86 | Project: Build QuestPack | `#/archive/legacy-86` | Archive only |
| 87 | Project: Load Entries | `#/archive/legacy-87` | Archive only |
| 88 | Project: Save a Report | `#/archive/legacy-88` | Archive only |
| 89 | Final Checkpoint: Quest Pack Tracker | `#/archive/legacy-89` | Archive only |
| 90 | Split a Delimited Record | `#/archive/legacy-90` | Archive only |
| 91 | Clean Fields After Splitting | `#/archive/legacy-91` | Archive only |
| 92 | Convert a Numeric Field Safely | `#/archive/legacy-92` | Archive only |
| 93 | Skip Invalid Records | `#/archive/legacy-93` | Archive only |
| 94 | Collect Clean Values | `#/archive/legacy-94` | Archive only |
| 95 | Summarize Count and Total | `#/archive/legacy-95` | Archive only |
| 96 | Calculate a Safe Average | `#/archive/legacy-96` | Archive only |
| 97 | Build a Summary Record | `#/archive/legacy-97` | Archive only |
| 98 | Format a Text Report | `#/archive/legacy-98` | Archive only |
| 99 | Project: Automate a Data Report | `#/archive/legacy-99` | Archive only |
| 100 | Final Checkpoint: Trail Report Automation | `#/archive/legacy-100` | Archive only |
