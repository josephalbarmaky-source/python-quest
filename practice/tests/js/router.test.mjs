import test from "node:test";
import assert from "node:assert/strict";

// router.js reads the global `location` at call time, so a tiny fake is enough.
globalThis.location = { hash: "" };
const { currentRoute, navigate } = await import("../../server/static/js/router.js");

test("empty hash is the map", () => {
  globalThis.location.hash = "";
  assert.equal(currentRoute().name, "map");
});

test("plain anchors do not become routes", () => {
  globalThis.location.hash = "#view";
  assert.equal(currentRoute().name, "map");
});

test("routes are parsed from #/", () => {
  globalThis.location.hash = "#/region/variables-village";
  assert.deepEqual(currentRoute(), { name: "region", id: "variables-village" });
  globalThis.location.hash = "#/quest/vv-001";
  assert.deepEqual(currentRoute(), { name: "quest", id: "vv-001" });
});

test("navigate prefixes the route", () => {
  globalThis.location.hash = "#/map";
  navigate("region/loop-forest");
  assert.equal(globalThis.location.hash, "#/region/loop-forest");
});
