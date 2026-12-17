// Every frontend module must at least parse and import cleanly in Node.
// app.js is excluded on purpose: importing it boots the game (needs a DOM).
import test from "node:test";
import assert from "node:assert/strict";

const MODULES = [
  "api.js",
  "actions.js",
  "state.js",
  "router.js",
  "format.js",
  "unlock.js",
  "markdown.js",
  "editor.js",
  "hud.js",
  "ui.js",
  "views/map.js",
  "views/region.js",
  "views/quest.js",
  "views/modals.js",
];

test("frontend modules import without touching the DOM", async () => {
  for (const name of MODULES) {
    const module = await import(`../../server/static/js/${name}`);
    assert.ok(module, `${name} should export something`);
  }
});
