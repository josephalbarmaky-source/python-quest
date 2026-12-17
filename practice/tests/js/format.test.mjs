import test from "node:test";
import assert from "node:assert/strict";
import {
  formatNumber,
  levelFromXp,
  levelProgress,
  percent,
  plural,
  xpForLevel,
} from "../../server/static/js/format.js";

test("xp curve matches the server", () => {
  assert.equal(xpForLevel(1), 0);
  assert.equal(xpForLevel(2), 100);
  assert.equal(xpForLevel(3), 300);
  assert.equal(xpForLevel(5), 1000);
});

test("level boundaries", () => {
  assert.equal(levelFromXp(0), 1);
  assert.equal(levelFromXp(99), 1);
  assert.equal(levelFromXp(100), 2);
  assert.equal(levelFromXp(299), 2);
  assert.equal(levelFromXp(300), 3);
});

test("level progress", () => {
  const progress = levelProgress(150);
  assert.equal(progress.level, 2);
  assert.equal(progress.intoLevel, 50);
  assert.equal(progress.levelSpan, 200);
  assert.equal(progress.nextLevelAt, 300);
});

test("percent clamps and guards", () => {
  assert.equal(percent(0, 10), 0);
  assert.equal(percent(5, 10), 50);
  assert.equal(percent(20, 10), 100);
  assert.equal(percent(-3, 10), 0);
  assert.equal(percent(3, 0), 0);
});

test("plural", () => {
  assert.equal(plural(1, "quest", "quests"), "1 quest");
  assert.equal(plural(2, "quest", "quests"), "2 quests");
  assert.equal(plural(0, "boss", "bosses"), "0 bosses");
});

test("formatNumber groups digits and survives junk", () => {
  assert.equal(formatNumber(1234567), "1,234,567");
  assert.equal(formatNumber(0), "0");
  assert.equal(formatNumber(Number.NaN), "0");
  assert.equal(formatNumber("42"), "42");
});
