# Trailcraft

Trailcraft is a private, local learning platform for complete beginners. Its
Foundation Release teaches Python through exactly 100 browser-based missions,
from a first `print()` call to a local data-automation project. Lessons,
editable code, output, hints, lifetime Trail Tokens, badges, Notes, Mastery,
Portfolio, and the next mission stay together around the existing three-column
Learn workspace.

Levels 1–89 preserve the original Python Quest course. Levels 90–100 form the
Applied Data & Automation bridge. The selected interface is a practical
near-black developer-tool theme with restrained red accents and no glow.

## Requirements

- Node.js 22.22.2 or newer
- npm (included with Node.js)

Install the exact locked dependencies:

```bash
npm ci
```

The initial install needs access to the npm registry. Playwright's browser
binaries are also needed to run the browser test matrix; install them once with:

```bash
npx playwright install chromium firefox webkit
```

## Run locally

Start the development server:

```bash
npm run dev
```

Then open <http://127.0.0.1:4173>.

To run the production build locally:

```bash
npm run build
npm run preview
```

The preview uses the same address. Keep the server process running while using
the app.

After dependencies are installed and `npm run build` has completed, the
production preview does not need internet access. Pyodide, its Python standard
library, fonts, and all application assets are served from the local `dist/`
build. There is no service worker, so the loopback HTTP server must remain
running.

Opening `index.html` directly with a `file://` URL is unsupported. Trailcraft
must be served over local HTTP so its module Worker, WebAssembly runtime, and
required security headers work correctly.

## Saved progress and resets

Progress is stored in the current browser profile for
`http://127.0.0.1:4173` under this `localStorage` key:

```text
teaching-myself:python-quest:v1
```

The record includes onboarding, unlocked and completed levels, drafts, attempts,
revealed hints, project snapshots, lifetime Trail Tokens, badges, and display settings. Using a
different browser profile or origin creates separate progress. Clearing site
data removes it. If browser storage is unavailable, the active in-memory session
continues and the app shows that progress cannot be saved.

`Reset starter` restores only the current editor draft to that mission's
starter, after confirmation. It preserves completed work, attempts, revealed
hints, unlocked levels, Trail Tokens, and badges.

`Settings` > `Reset all progress` removes the legacy local progress record after
confirmation. It returns the app to onboarding and clears its drafts,
snapshots, hints, attempts, completions, Trail Tokens, badges, and settings without
clearing unrelated browser data.

## Local learner threat model

Learner Python runs on this device in a dedicated browser Worker. Source-policy
checks, import and filesystem restrictions, resource quotas, timeouts, and
Worker termination protect the beginner workflow and keep the interface
responsive. Learner files stay inside an in-memory virtual mission workspace;
they do not provide native access to host files.

These controls are defense in depth for a trusted, local learner. They are not
an adversarial security sandbox. Do not expose Trailcraft as a public or
multi-tenant code-execution service, process hostile code with it, or place
secrets in the learner runtime.

## Browser support

Trailcraft targets the latest two stable desktop releases of Chrome, Edge,
Firefox, and Safari, plus the latest stable iOS Safari and Chrome Android for
the mobile layout. It requires WebAssembly, ES modules and module Workers,
Promises, `structuredClone`, and `localStorage`.

`SharedArrayBuffer` improves stopping and timeouts but is not required; hard
Worker termination remains available. Internet Explorer and embedded legacy
webviews are unsupported.

## Verification

Format changes before reviewing the diff:

```bash
npm run format
```

The complete acceptance gate is:

```bash
npm ci
npm run lint
npm run format:check
npm run test:unit
npm run build
npm run check:budgets
npm run test:curriculum
npm run test:offline
npm run test:browser
git diff --check
```

The automated browser matrix covers desktop Chromium, Firefox, and WebKit, plus
Pixel 5 mobile-Chromium and iPhone 13 mobile-WebKit profiles. The exhaustive
curriculum and performance specifications run in desktop Chromium; the
remaining compatible end-to-end specifications run across all five projects.
These engine/device profiles do not replace manual acceptance in current stable
Chrome, Firefox, and Safari, physical iOS Safari, or Android Chromium on a
device or emulator where available.
