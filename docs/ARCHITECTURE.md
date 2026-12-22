# Workspace architecture

The launcher in `scripts/start.py` connects the course to the optional RPG, which runs as a separate local Python process or server on 127.0.0.1:8765. Its code is under `practice/server/`, its quest content under `practice/content/quests/` and its [architecture notes](../practice/docs/ARCHITECTURE.md) describe grading and persistence. The course on port 14173 can also run alone. Project search in `tools/memory/` has no role in grading or storing learner progress.

## Course architecture

The course ships as static assets and executes learner Python in a browser Worker. Only the optional adventure needs a Python server.

## Data flow

```
index.html
  └─ src/main.js            entry point, wires the app
       ├─ src/app/bootstrap.js      storage + initial state
       ├─ src/app/routing.js        URL <-> page/stage
       ├─ src/app/controller.js     event handling, run lifecycle
       ├─ src/state/                reducer + selectors (pure)
       ├─ src/persistence/          localStorage, migrations, export/import
       ├─ src/runtime/              Python harness + Worker client
       ├─ src/grading/              result normalization + feedback
       ├─ src/assistant/            local model chat: client, prompt, settings
       ├─ src/host/                 claude.ai edition: account sync, chat, backups
       ├─ src/curriculum/           content (v3 is canonical)
       └─ src/ui/                   DOM views
```

## Module responsibilities

| Directory | Responsibility |
| --- | --- |
| `src/app` | Bootstrap, routing, controller, security helpers. Owns side effects. |
| `src/state` | Pure reducer and selectors. No DOM, no storage. |
| `src/persistence` | Save schema, migrations, legacy catalog, export/import. |
| `src/runtime` | `harness.py` (Python executed inside Pyodide), Worker client, protocol. |
| `src/grading` | Normalizes runtime results and produces learner feedback. |
| `src/assistant` | Talks to a model server on this computer only. Has no role in grading. |
| `src/host` | Used only by the claude.ai edition: saves progress to the account and connects the chat. |
| `src/curriculum` | `structure.js` (units), `v3/` (canonical content + projection). |
| `src/ui` | Views and DOM helpers. No business logic. |
| `src/qa` | Development-only audit harness. Excluded from production builds. |

## Curriculum

`src/curriculum/structure.js` defines units from `v3/manifest.js`
(`UNIT_PLAN`). `v3/registry.js` imports one module per unit; each module
exports authored missions. `v3/index.js` projects them into learner-facing
levels and stage validations. Missions are graded by output:
any technique is accepted. `sourceFeatures` describes what a mission teaches.

## Runtime safety

Learner code runs in a dedicated Worker with source-policy checks, restricted
imports and filesystem access, quotas, timeouts and termination. This is
defense in depth for a trusted local learner, not an adversarial multi-tenant
sandbox. Do not expose it as a public code-execution service.

## Verification

`npm run verify:static` runs lint, formatting, unit tests, packaging tests,
build, asset budgets and the production-exclusion scan. CI runs the same gate
on every push.
