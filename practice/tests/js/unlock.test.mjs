import test from "node:test";
import assert from "node:assert/strict";
import {
  isQuestComplete,
  questUnlocked,
  regionUnlocked,
  regionProgress,
  nextQuest,
  worldProgress,
} from "../../server/static/js/unlock.js";

const world = {
  regions: [
    {
      id: "r1",
      quests: [
        { id: "q1", order: 1 },
        { id: "q2", order: 2 },
        { id: "q3", order: 3 },
      ],
    },
    {
      id: "r2",
      quests: [
        { id: "q4", order: 1 },
        { id: "q5", order: 2 },
      ],
    },
  ],
};

const save = (completed) => ({ completed });

test("isQuestComplete", () => {
  assert.equal(isQuestComplete(save({ q1: {} }), "q1"), true);
  assert.equal(isQuestComplete(save({}), "q1"), false);
  assert.equal(isQuestComplete(null, "q1"), false);
});

test("quests unlock in order", () => {
  const region = world.regions[0];
  assert.equal(questUnlocked(region, save({}), region.quests[0]), true);
  assert.equal(questUnlocked(region, save({}), region.quests[1]), false);
  assert.equal(questUnlocked(region, save({ q1: {} }), region.quests[1]), true);
  assert.equal(questUnlocked(region, save({ q1: {} }), region.quests[2]), false);
  assert.equal(questUnlocked(region, save({ q1: {}, q2: {} }), region.quests[2]), true);
});

test("no save means nothing is unlocked", () => {
  assert.equal(questUnlocked(world.regions[0], null, world.regions[0].quests[0]), false);
  assert.equal(regionUnlocked(world, null, world.regions[0]), false);
});

test("regions unlock after the previous region's last quest", () => {
  assert.equal(regionUnlocked(world, save({}), world.regions[0]), true);
  assert.equal(regionUnlocked(world, save({}), world.regions[1]), false);
  assert.equal(regionUnlocked(world, save({ q3: {} }), world.regions[1]), true);
});

test("region progress", () => {
  assert.deepEqual(regionProgress(world.regions[0], save({ q1: {} })), {
    done: 1,
    total: 3,
    percent: 33,
  });
  assert.deepEqual(regionProgress(world.regions[0], null), { done: 0, total: 3, percent: 0 });
});

test("next quest", () => {
  const region = world.regions[0];
  assert.equal(nextQuest(region, save({})).id, "q1");
  assert.equal(nextQuest(region, save({ q1: {} })).id, "q2");
  assert.equal(nextQuest(region, save({ q1: {}, q2: {}, q3: {} })), null);
});

test("world progress", () => {
  const progress = worldProgress(world, save({ q1: {}, q4: {} }));
  assert.equal(progress.done, 2);
  assert.equal(progress.total, 5);
  assert.equal(progress.percent, 40);
});
