# Trailcraft

**Open [the working guide](docs/CURRENT.md) first.** This is the current 160-mission Python Quest course. Double-click **Start Trailcraft.command** to learn or **Ask Trailcraft.command** to search this project. For optional practice, choose **Open practice RPG** on Home. It uses separate saves.

[How the code works](docs/ARCHITECTURE.md) · [Which version is current?](docs/LINEAGE.md) · [Decisions](docs/DECISIONS.md) · [Memory](tools/memory/README.md) · [History](docs/HISTORY.md)

## Python Quest

Trailcraft is a local Python learning platform for complete beginners. The
current course has **160 missions across 19 units**, paced for roughly 1–2 hours
of learning per week. The first 18 missions follow the computing labs: variables
and input, expressions, and numeric calculations. Later units gradually add
logic, loops, collections, functions, files, modules, classes, automation, and a
cumulative practical project.

The whole course is about **60 hours of estimated work** (3,590 minutes: 20
minutes per lesson, 35 per checkpoint or project stage). At 1–2 hours a week
that is roughly 7–15 months; at 5 hours a week, about 3 months.

The course looks and works like VS Code: instructions, code, results and a chat share
one screen. Home provides a resume point, a real activity calendar and a learning
streak. Trail Map shows all 160 missions with a search. Mastery brings unit progress
and badges together, and Portfolio keeps project code.

Each mission has **Example**, **Practice** and **Task**. The example is read-only and
can be run. Practice and Task start with one comment; the learner writes the code.
**Any code that runs and prints the expected output passes.** Existing saved drafts,
including empty ones, remain intact. Final-project tasks retain the learner's own
passing helpers. The chat can use a [small model on your own computer](docs/CURRENT.md#connect-a-local-model-to-the-chat).
The course also runs [on a phone, as a private page on claude.ai](docs/CURRENT.md#use-it-on-a-phone-or-in-a-browser).

Only a passing independent task completes a mission or awards Trail Tokens.
Practice drafts, task drafts, hints, and run counts are separate. The shared
editor stays mounted while navigating all eight pages. Themes, large text,
keyboard focus, and reduced motion remain available.

Streaks count local calendar days with a successful verified Practice or task.
Repeated successes on the same day count as one active day. Learn examples and
failed runs do not count. Older saves retain their completions without invented
historical dates; recorded activity starts with the next qualifying success.

## First run from GitHub

Use Node.js 22.22.2 or later, npm and Python 3.11 or later. Run these from the repository root.

```sh
npm ci
npm start
```

The launcher serves the course at <http://127.0.0.1:14173> and the optional practice game at <http://127.0.0.1:8765>. Stop both with Control+C. For a new clone, the project memory index is built locally on first use. [Memory setup](tools/memory/README.md) covers optional local models. Learner saves, historical design material, recovery bundles and the search database stay on the machine where they were created.

## Course-only development

- Node.js 22.22.2 or newer and npm
- Python 3 on `PATH` for the CPython verification preflight
- A current browser with WebAssembly and module Workers

The learning app itself runs Python inside the browser; it does not need a host
Python installation. Install the locked dependencies, then start the app:

```bash
npm ci
npm run dev
```

Open <http://127.0.0.1:14173>. This is the new working address. For saves on the previous port, follow [progress recovery](docs/CURRENT.md#protect-progress).
For a local production preview, stop the development server and run:

```bash
npm run build
npm run preview
```

The local server must remain running. After installing dependencies and building,
production preview serves Pyodide, its Python standard library, fonts, and app
assets locally without internet access. The production service worker caches the app shell and previously fetched assets. Start the launcher to load the current build. Opening
`index.html` directly with a `file://` URL is unsupported because the Worker,
WebAssembly runtime, and security headers require local HTTP.

## Saved work, migration, and recovery

The browser profile and origin own the save under
`teaching-myself:python-quest:v1` in `localStorage`. Persistence schema 4 is
independent of curriculum version 3. Saved lessons and project lineage use stable
keys, so changing display numbers does not attach work to another lesson.

To move progress between origins, open Settings → **Import saved work** in a fresh profile before starting a lesson. Choose a JSON export from the 160-mission course. The app checks the file and asks you to confirm the completion count. The import refuses to replace existing progress. Keep your original file. [Recovery details](docs/CURRENT.md#protect-progress).

Before migrating an older save, the app preserves and verifies its exact original
string under a separate `:legacy-original` backup key. Different originals get
separate suffixed backup keys. Eight reviewed equivalent completions transfer
without extra rewards. Other old notes, drafts, passing solutions, and project
snapshots remain in the Previous Course archive. Legacy tokens and badges retain
their provenance. New prerequisite gaps remain incomplete even when a later
imported mission is accessible. See [the migration table](docs/overhaul/migration-table.md)
for the full mapping and recovery procedure.

When storage fails, the session can continue in memory. Saving refuses to replace
an original whose backup failed. **Export saved work** in Settings includes the
latest in-memory drafts even when saving fails; export before leaving the page.
A failed initial storage read requires recovering/reloading that saved work before
new changes can overwrite it. Clearing browser site data also deletes its backups.

**Reset** replaces only the current stage's draft after confirmation.
Resetting current-course work clears new-course progress, drafts, and activity
history/streaks while keeping
imported completion credits, previous-course history, and legacy tokens/badges.
This preserves provenance and prevents duplicate rewards for imported work.

## Static and CPython verification

```bash
npm run verify:static
# Equivalent alias:
npm run verify
```

This gate runs lint, formatting checks, unit tests, packaging tests, the production
build, asset budgets, and a production-artifact check for development QA and
fixture payloads. It **does not run Playwright or establish browser acceptance**.
Unit tests include the CPython curriculum preflight. To run that focused preflight
and the current curriculum contract tests separately:

```bash
npm run test:curriculum
```

CPython checks teaching examples, practice solutions, reference solutions,
alternatives, and targeted mistakes against the Python grader. They catch content
and policy errors quickly; the real Pyodide Worker must also be checked in a
browser. The app-shell JavaScript limit remains 220 KiB gzip and CSS remains
80 KiB uncompressed. All emitted artwork together is limited to 512 KiB.

The Playwright browser tests are not part of that gate. Run them after interface or
runtime changes with `npm run test:browser:chromium -- --workers=4`. They complete all
160 missions, check that nothing needs scrolling, and check accessibility in every theme.
`npm run test:offline` checks the production build.

## Browser-control QA and walkthroughs

Start a stable development server with hot replacement disabled during a long
Worker audit:

```bash
TRAILCRAFT_QA_STABLE=1 npm run dev
```

Open <http://127.0.0.1:14173/?qa=1> through browser control. Run the complete
curriculum audit for missions 1–160, then run the runtime safety checks. The audit
executes six artifact types per mission plus 19 Study Shelf examples through the
real isolated Python Worker: 979 jobs in total, with a downloadable JSON report. A stopped audit reports incomplete
coverage. These development fixtures and the QA interface are excluded from the
production build.

Use isolated walkthrough progress to exercise the actual learning interface
without changing normal `localStorage` progress:

- [Fresh onboarding](http://127.0.0.1:14173/?walkthrough=fresh)
- [Activity and seven-day streak](http://127.0.0.1:14173/?walkthrough=activity)
- [Numeric input](http://127.0.0.1:14173/?walkthrough=numeric)
- [Decisions](http://127.0.0.1:14173/?walkthrough=decisions)
- [Loops](http://127.0.0.1:14173/?walkthrough=loops)
- [Project continuation](http://127.0.0.1:14173/?walkthrough=project)
- [Partial legacy migration](http://127.0.0.1:14173/?walkthrough=legacy-partial)
- [Completed legacy migration](http://127.0.0.1:14173/?walkthrough=legacy-complete)
- [Completion gaps](http://127.0.0.1:14173/?walkthrough=completion-gap)

Walkthrough records are explicitly synthetic and use separate `sessionStorage`
namespaces. Verify stage drafts, hints, failed runs and corrections, completion,
page navigation, export, resets, archive records, and project continuation. Check
desktop, laptop, tablet, and phone layouts, keyboard use, large text, zoom, and
reduced motion. Offline acceptance requires a production preview with internet
disabled while the loopback server stays available.

Record the actual browser engine, viewport, performed actions, and result.
Chromium viewport checks do not prove Safari or physical-device compatibility.
A green static command, configured browser target, or saved report is not evidence
that an interactive browser walkthrough was performed.

## Runtime boundaries

Learner code executes in a dedicated browser Worker with source-policy checks,
restricted imports and virtual files, quotas, timeouts, and Worker termination.
Mission files are held in memory and do not expose host files.
`SharedArrayBuffer` improves stopping when available; hard Worker termination
provides recovery when it is unavailable.

These protections support a trusted local learner; they are not an adversarial
multi-tenant code-execution sandbox. Keep secrets and hostile code out of this
runtime. Supported browser targets need WebAssembly, ES modules/module Workers,
Promises, `structuredClone`, and browser storage. Actual compatibility claims
must follow recorded browser checks.
