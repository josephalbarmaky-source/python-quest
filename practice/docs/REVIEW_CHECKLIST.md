# Review checklist

Every build wave is followed by an independent review wave. Reviewers are adversarial on
purpose: the goal is to find the thing that breaks, not to be agreeable. Report findings as
a list of `file:line` + what is wrong + how to reproduce. Do not rewrite whole modules
during review; flag first, then a fix wave handles it.

## A. Quest content review

Read the quest JSON as a player would.

- [ ] **Solvable from what was taught.** Does the brief need concepts the region has not
      introduced yet? (Check `docs/regions/<region>.md` and earlier quests.)
- [ ] **Unambiguous.** Could two reasonable readings produce different code? Is the expected
      output/return value stated exactly?
- [ ] **Tests are meaningful.** No tautologies, no tests of implementation trivia, no
      visible test that is the only real test. Hidden tests cover edge cases (empty, zero,
      negative, duplicates, long input, boundary) rather than repeating visible ones.
- [ ] **Wrong answers are realistic.** Each is a mistake a learner would actually make,
      and each fails for the stated reason.
- [ ] **Hints help without spoiling.** Nudge → concept → almost-there; no full solution.
- [ ] **Starter code is honest.** Compiles, points the way, does not pass, is not the
      solution with one character removed.
- [ ] **Lore and brief fit the region** and the quest's place in the arc; boss quests
      advance the story.
- [ ] **No forbidden tools**: loops in Variables Village, blocked imports, randomness,
      timing, network, sleeps, platform-specific paths.
- [ ] **Determinism**: run the solution twice, same result.
- [ ] **Difficulty curve**: xp and difficulty match the neighbours.

## B. Grader attack review

Try to break `server/grader.py` / `runner.py` from the player's side.

- [ ] infinite loop, `while True`, long sleep → timeout, no orphan processes afterwards
- [ ] huge allocation (`[0] * 10**9`, giant string) → error, not a server crash
- [ ] deep recursion → RecursionError, not a segfault
- [ ] giant stdout (1 MB+) → truncated verdict, no deadlock
- [ ] writes to stdout/stderr trying to look like a verdict → cannot spoof
- [ ] `os._exit`, `sys.exit`, `raise KeyboardInterrupt`, segfault via ctypes → reported error
- [ ] spawns a child process / thread that outlives the test → killed
- [ ] modifies files in the grading directory, tries relative paths → harmless
- [ ] test code itself raises a non-assertion error → clear verdict
- [ ] empty submission, whitespace-only, giant submission, invalid UTF-8 → sane response
- [ ] concurrent grades (4+) → all return correct verdicts, no fd leaks
- [ ] after a timeout, `ps` shows no surviving python children

## C. Server / API review

- [ ] path traversal (`/static/../server/app.py`, encoded variants) → 404
- [ ] oversized body → 413 without reading it all into memory
- [ ] malformed JSON, wrong types, missing fields → 400 with a useful message
- [ ] unknown quest/slot/route → 404; bad method → 405 or 404 consistently
- [ ] save slot 0/-1/999/"abc"/1.5 → 400
- [ ] grade with a slot that does not exist → 404
- [ ] grade failure still records attempts, awards no XP
- [ ] replay of a cleared quest awards nothing
- [ ] deleting or corrupting a save file → graceful error, server stays up
- [ ] two requests racing on the same slot → no corrupted JSON on disk
- [ ] server binds 127.0.0.1 only
- [ ] headers: content type, length, no-store; no stack traces leaked to clients

## D. Frontend review

- [ ] XSS: quest titles, lore, hints, test names/messages, player name, item/achievement
      text all escaped. Try `<img src=x onerror=alert(1)>` in a save name.
- [ ] no-save state: map, region and quest screens all prompt for a hero
- [ ] locked region/quest states are clear and not clickable into a dead end
- [ ] after passing a quest: XP bar, rewards, next quest link, region progress all update
- [ ] after failing: results show each test, messages and durations; hints counter intact
- [ ] editor: tab/shift-tab, auto-indent, ⌘/Ctrl+Enter, draft persistence across reload
- [ ] hints: reveal one at a time, persisted, count sent to the server
- [ ] save slots: create, play, erase, active slot highlight, reload restores active hero
- [ ] inventory/achievements show correct counts and locked states
- [ ] boss quests look distinct; final boss completion reads as an ending
- [ ] responsive at 375 px, 768 px, 1440 px; long titles/tags wrap
- [ ] keyboard only: focus visible, modals close on Escape, no focus traps
- [ ] empty/loading/error states never leave a blank page
- [ ] reduced motion respected

## E. Content gate

- [ ] `python3 tools/validate_content.py --jobs 4` exits 0
- [ ] target count reached and every region has quests + bosses
- [ ] `python3 tools/content_stats.py` shows no region with zero hidden tests
- [ ] every item is referenced by at least one quest reward (or intentionally reserved)
- [ ] every achievement is reachable given the content (especially region clears)

## F. Report format

```
FINDING  <severity: blocker|major|minor>
file:line
what: ...
why it matters: ...
repro: ...
suggested fix: ...
```
