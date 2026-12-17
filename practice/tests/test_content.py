"""Tests for the content loader and schema validator."""

import copy
import json
import unittest
from pathlib import Path

from server.content import (
    Content,
    validate_catalogues,
    validate_quest,
    validate_world,
)

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


WORLD = load(CONTENT / "world.json")
REGION = next(r for r in WORLD["regions"] if r["id"] == "variables-village")
ITEMS = {item["id"] for item in load(CONTENT / "items.json")["items"]}
EXEMPLAR = load(CONTENT / "quests" / "variables-village" / "vv-001.json")


def errors_for(quest, region=REGION):
    return validate_quest(quest, region, ITEMS)[0]


def warnings_for(quest, region=REGION):
    return validate_quest(quest, region, ITEMS)[1]


class QuestSchema(unittest.TestCase):
    def test_exemplar_is_valid(self):
        self.assertEqual(errors_for(EXEMPLAR), [])

    def test_missing_field(self):
        quest = copy.deepcopy(EXEMPLAR)
        del quest["title"]
        self.assertTrue(any("title" in e for e in errors_for(quest)))

    def test_bad_id(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["id"] = "v-1"
        self.assertTrue(any("id must look like" in e for e in errors_for(quest)))

    def test_wrong_region(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["region"] = "loop-forest"
        self.assertTrue(any("region" in e for e in errors_for(quest)))

    def test_wrong_prefix(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["id"] = "lf-001"
        self.assertTrue(any("must start with" in e for e in errors_for(quest)))

    def test_duplicate_test_names(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["tests"][1]["name"] = quest["tests"][0]["name"]
        self.assertTrue(any("duplicated" in e for e in errors_for(quest)))

    def test_not_enough_hidden_tests(self):
        quest = copy.deepcopy(EXEMPLAR)
        for test in quest["tests"]:
            test.pop("hidden", None)
        self.assertTrue(any("hidden tests" in e for e in errors_for(quest)))

    def test_too_few_tests(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["tests"] = quest["tests"][:2]
        self.assertTrue(any("at least 4 tests" in e for e in errors_for(quest)))

    def test_starter_cannot_equal_solution(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["starter_code"] = quest["solution"]
        self.assertTrue(any("starter_code" in e for e in errors_for(quest)))

    def test_unknown_reward_item(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["reward_item"] = "not-an-item"
        self.assertTrue(any("reward_item" in e for e in errors_for(quest)))

    def test_blocked_import(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["solution"] = "import os\nprint('Hello, world!')\n"
        self.assertTrue(any("forbidden module" in e for e in errors_for(quest)))

    def test_wrong_answer_identical_to_solution(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["wrong_answers"][0]["code"] = quest["solution"]
        self.assertTrue(any("identical to the solution" in e for e in errors_for(quest)))

    def test_too_few_hints(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["hints"] = ["one"]
        self.assertTrue(any("hints" in e for e in errors_for(quest)))

    def test_xp_out_of_range(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["xp"] = 5000
        self.assertTrue(any("xp must be" in e for e in errors_for(quest)))

    def test_test_code_must_compile(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["tests"][0]["code"] = "eq(1,"
        self.assertTrue(any("does not compile" in e for e in errors_for(quest)))

    def test_contains_chain_warning(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["tests"][0]["code"] = "contains(captured, 'a') and contains(captured, 'b')"
        self.assertTrue(any("contains" in w for w in warnings_for(quest)))

    def test_boss_title_warning(self):
        quest = copy.deepcopy(EXEMPLAR)
        quest["kind"] = "boss"
        quest["title"] = "BOSS: Something"
        self.assertTrue(any("BOSS" in w for w in warnings_for(quest)))
        quest["title"] = "Something"
        self.assertFalse(any("BOSS" in w for w in warnings_for(quest)))


class WorldSchema(unittest.TestCase):
    def test_world_is_valid(self):
        self.assertEqual(validate_world(WORLD), [])

    def test_missing_region_field(self):
        world = copy.deepcopy(WORLD)
        del world["regions"][0]["name"]
        self.assertTrue(validate_world(world))

    def test_duplicate_prefix(self):
        world = copy.deepcopy(WORLD)
        world["regions"][1]["prefix"] = world["regions"][0]["prefix"]
        self.assertTrue(any("duplicated" in e for e in validate_world(world)))

    def test_bad_start_region(self):
        world = copy.deepcopy(WORLD)
        world["start_region"] = "nowhere"
        self.assertTrue(any("start_region" in e for e in validate_world(world)))

    def test_bad_position(self):
        world = copy.deepcopy(WORLD)
        world["regions"][0]["position"] = {"x": "left"}
        self.assertTrue(any("position" in e for e in validate_world(world)))


class Catalogues(unittest.TestCase):
    def test_catalogues_are_valid(self):
        items = load(CONTENT / "items.json")
        achievements = load(CONTENT / "achievements.json")
        self.assertEqual(validate_catalogues(items, achievements), [])

    def test_duplicate_item(self):
        items = load(CONTENT / "items.json")
        items["items"].append(copy.deepcopy(items["items"][0]))
        self.assertTrue(any("duplicated" in e for e in validate_catalogues(items, {"achievements": []})))


class LoadedContent(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.content = Content(CONTENT)

    def test_regions_and_world_index(self):
        self.assertEqual(len(self.content.region_order), 6)
        index = self.content.world_index()
        self.assertEqual(set(index["regions"]), set(self.content.region_order))
        self.assertEqual(index["total_quests"], len(self.content.quests))

    def test_vv_001_is_loaded(self):
        quest = self.content.get_quest("vv-001")
        self.assertIsNotNone(quest)
        self.assertEqual(quest["order"], 1)
        self.assertEqual(self.content.quests_in_order("variables-village")[0]["id"], "vv-001")

    def test_unknown_quest(self):
        self.assertIsNone(self.content.get_quest("zz-999"))
        self.assertIsNone(self.content.public_quest("zz-999"))

    def test_public_quest_never_leaks_answers(self):
        public = self.content.public_quest("vv-001")
        self.assertNotIn("solution", public)
        self.assertNotIn("wrong_answers", public)
        for test in public["tests"]:
            self.assertEqual(set(test), {"name", "hidden"})
        self.assertIn("hints", public)
        self.assertTrue(public["hints"])

    def test_public_world_shape(self):
        world = self.content.public_world()
        self.assertEqual(world["title"], "Python Quest")
        self.assertEqual(len(world["regions"]), 6)
        region = next(r for r in world["regions"] if r["id"] == "variables-village")
        self.assertEqual(region["quest_count"], len(region["quests"]))
        self.assertIn("achievements", world)
        self.assertIn("items", world)

    def test_content_is_structurally_valid(self):
        # The full authoring gate (runtime checks) is tools/validate_content.py.
        self.assertEqual(self.content.errors, [])


if __name__ == "__main__":
    unittest.main()
