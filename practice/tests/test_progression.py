"""Exhaustive tests for the pure progression rules."""

import unittest

from server import progression
from server.progression import (
    RULES,
    apply_completion,
    clean_name,
    level_from_xp,
    level_progress,
    new_save,
    newly_unlocked,
    normalize_save,
    xp_for_level,
)


def mk_quest(quest_id="q1", region="r1", kind="quest", xp=20, reward=None):
    quest = {"id": quest_id, "region": region, "kind": kind, "xp": xp}
    if reward:
        quest["reward_item"] = reward
    return quest


def mk_world(regions, bosses=()):
    return {
        "regions": {region: list(ids) for region, ids in regions.items()},
        "bosses": list(bosses),
        "total_quests": sum(len(ids) for ids in regions.values()),
    }


def mk_grade(passed=True, total=5, passed_count=None):
    if passed_count is None:
        passed_count = total if passed else 0
    return {"passed": passed, "total": total, "passed_count": passed_count}


class Levels(unittest.TestCase):
    def test_xp_for_level(self):
        self.assertEqual(xp_for_level(1), 0)
        self.assertEqual(xp_for_level(2), 100)
        self.assertEqual(xp_for_level(3), 300)
        self.assertEqual(xp_for_level(4), 600)
        self.assertEqual(xp_for_level(5), 1000)

    def test_level_from_xp_boundaries(self):
        cases = [(0, 1), (99, 1), (100, 2), (299, 2), (300, 3), (599, 3), (600, 4)]
        for xp, expected in cases:
            self.assertEqual(level_from_xp(xp), expected, xp)

    def test_level_progress(self):
        progress = level_progress(150)
        self.assertEqual(progress["level"], 2)
        self.assertEqual(progress["into_level"], 50)
        self.assertEqual(progress["level_span"], 200)
        self.assertEqual(progress["next_level_at"], 300)

    def test_level_progress_at_zero(self):
        progress = level_progress(0)
        self.assertEqual(progress["level"], 1)
        self.assertEqual(progress["into_level"], 0)
        self.assertEqual(progress["level_span"], 100)

    def test_monotonic(self):
        previous = 0
        for xp in range(0, 20001, 137):
            level = level_from_xp(xp)
            self.assertGreaterEqual(level, previous)
            previous = level


class NewSave(unittest.TestCase):
    def test_shape(self):
        save = new_save("  Ada   Lovelace  ")
        self.assertEqual(save["player"]["name"], "Ada Lovelace")
        self.assertEqual(save["version"], progression.SAVE_VERSION)
        self.assertEqual(save["xp"], 0)
        self.assertEqual(save["completed"], {})
        self.assertEqual(save["stats"]["quests_completed"], 0)

    def test_clean_name(self):
        self.assertEqual(clean_name(""), "Adventurer")
        self.assertEqual(clean_name("   "), "Adventurer")
        self.assertEqual(clean_name("x" * 100), "x" * progression.NAME_MAX)
        with self.assertRaises(ValueError):
            clean_name(42)

    def test_normalize_forward_compatible(self):
        old = {"player": {"name": "Old"}, "xp": 42, "completed": {"q": {}}}
        save = normalize_save(old)
        self.assertEqual(save["player"]["name"], "Old")
        self.assertEqual(save["xp"], 42)
        self.assertIn("stats", save)
        self.assertEqual(save["stats"]["quests_completed"], 0)
        self.assertEqual(normalize_save("nonsense")["player"]["name"], "Adventurer")


class Completion(unittest.TestCase):
    def setUp(self):
        self.world = mk_world({"r1": ["q1", "q2"], "r2": ["q3"]}, bosses=["q2"])
        self.save = new_save("Ada", now="2026-01-01T00:00:00+00:00")

    def test_first_completion_awards_xp_and_stats(self):
        rewards = apply_completion(
            self.save, mk_quest("q1", xp=20), mk_grade(), self.world, now="t1"
        )
        self.assertTrue(rewards["applied"])
        self.assertEqual(rewards["xp"], 20)
        self.assertEqual(self.save["xp"], 20)
        self.assertIn("q1", self.save["completed"])
        self.assertEqual(self.save["stats"]["quests_completed"], 1)
        self.assertEqual(self.save["attempts"]["q1"], 1)
        self.assertEqual(self.save["player"]["updated_at"], "t1")

    def test_replay_awards_nothing(self):
        apply_completion(self.save, mk_quest("q1"), mk_grade(), self.world)
        xp = self.save["xp"]
        rewards = apply_completion(self.save, mk_quest("q1"), mk_grade(), self.world)
        self.assertFalse(rewards["applied"])
        self.assertTrue(rewards["replay"])
        self.assertEqual(self.save["xp"], xp)
        self.assertEqual(self.save["attempts"]["q1"], 2)

    def test_failed_attempt_awards_nothing_but_counts(self):
        rewards = apply_completion(
            self.save, mk_quest("q1"), mk_grade(passed=False), self.world
        )
        self.assertFalse(rewards["applied"])
        self.assertEqual(self.save["xp"], 0)
        self.assertEqual(self.save["attempts"]["q1"], 1)
        self.assertNotIn("q1", self.save["completed"])

    def test_level_up_is_reported(self):
        self.save["xp"] = 95
        rewards = apply_completion(
            self.save, mk_quest("q1", xp=20), mk_grade(), self.world
        )
        self.assertEqual(rewards["level_before"], 1)
        self.assertEqual(rewards["level_after"], 2)
        self.assertTrue(rewards["leveled_up"])

    def test_first_try_streak_and_achievement(self):
        world = mk_world({"r1": [f"q{i}" for i in range(1, 6)]})
        for i in range(1, 6):
            apply_completion(
                self.save, mk_quest(f"q{i}"), mk_grade(), world, now=f"t{i}"
            )
        self.assertEqual(self.save["stats"]["best_first_try_streak"], 5)
        self.assertIn("first_try_5", self.save["achievements"])
        self.assertIn("first_steps", self.save["achievements"])

    def test_failed_attempt_breaks_streak(self):
        apply_completion(self.save, mk_quest("q1"), mk_grade(), self.world)
        self.assertEqual(self.save["stats"]["first_try_streak"], 1)
        apply_completion(self.save, mk_quest("q2"), mk_grade(passed=False), self.world)
        self.assertEqual(self.save["stats"]["first_try_streak"], 0)
        self.assertEqual(self.save["stats"]["best_first_try_streak"], 1)

    def test_comeback_achievement(self):
        for _ in range(3):
            apply_completion(self.save, mk_quest("q1"), mk_grade(passed=False), self.world)
        apply_completion(self.save, mk_quest("q1"), mk_grade(), self.world)
        self.assertEqual(self.save["attempts"]["q1"], 4)
        self.assertIn("persistent", self.save["achievements"])

    def test_hintless_completion(self):
        rewards = apply_completion(
            self.save, mk_quest("q1"), mk_grade(), self.world, hints_used=0
        )
        self.assertEqual(self.save["stats"]["hintless_completions"], 1)
        apply_completion(self.save, mk_quest("q2"), mk_grade(), self.world, hints_used=2)
        self.assertEqual(self.save["stats"]["hintless_completions"], 1)
        self.assertEqual(self.save["stats"]["hints_used"], 2)
        self.assertIn("first_steps", rewards["achievements"])

    def test_item_reward_only_once(self):
        rewards = apply_completion(
            self.save, mk_quest("q1", reward="orb"), mk_grade(), self.world
        )
        self.assertEqual(rewards["items"], ["orb"])
        self.assertIn("orb", self.save["inventory"])
        rewards = apply_completion(
            self.save, mk_quest("q1", reward="orb"), mk_grade(), self.world
        )
        self.assertEqual(rewards["items"], [])
        self.assertEqual(self.save["inventory"].count("orb"), 1)

    def test_region_clear(self):
        world = mk_world({"variables-village": ["q1", "q2"]})
        apply_completion(self.save, mk_quest("q1", region="variables-village"), mk_grade(), world)
        rewards = apply_completion(
            self.save, mk_quest("q2", region="variables-village"), mk_grade(), world
        )
        self.assertEqual(rewards["region_cleared"], "variables-village")
        self.assertIn("variables-village", self.save["region_clears"])
        self.assertIn("village_hero", self.save["achievements"])
        # a replay cannot clear the same region twice
        apply_completion(
            self.save, mk_quest("q2", region="variables-village"), mk_grade(), world
        )
        self.assertEqual(self.save["region_clears"].count("variables-village"), 1)

    def test_boss_stats_and_boss_achievements(self):
        world = mk_world({"r1": ["q1", "b1"]}, bosses=["b1"])
        apply_completion(self.save, mk_quest("q1"), mk_grade(), world)
        rewards = apply_completion(
            self.save, mk_quest("b1", kind="boss"), mk_grade(), world
        )
        self.assertEqual(self.save["stats"]["bosses_defeated"], 1)
        self.assertIn("boss_slayer", rewards["achievements"])
        self.assertIn("boss_master", self.save["achievements"])

    def test_achievements_never_duplicate(self):
        world = mk_world({"r1": ["q1"]})
        apply_completion(self.save, mk_quest("q1"), mk_grade(), world)
        apply_completion(self.save, mk_quest("q1"), mk_grade(), world)
        self.assertEqual(
            len(self.save["achievements"]), len(set(self.save["achievements"]))
        )

    def test_newly_unlocked_respects_owned(self):
        world = mk_world({"r1": ["q1"]})
        self.save["stats"]["quests_completed"] = 1
        self.assertIn("first_steps", newly_unlocked(self.save, world))
        self.save["achievements"].append("first_steps")
        self.assertNotIn("first_steps", newly_unlocked(self.save, world))

    def test_all_quests_achievement(self):
        world = mk_world({"r1": ["q1"]})
        rewards = apply_completion(self.save, mk_quest("q1"), mk_grade(), world)
        self.assertIn("all_quests", rewards["achievements"])

    def test_collector_achievements(self):
        self.save["inventory"] = [f"item-{i}" for i in range(10)]
        unlocked = newly_unlocked(self.save, self.world)
        self.assertIn("collector_10", unlocked)
        self.assertNotIn("collector_20", unlocked)

    def test_all_regions_achievement(self):
        world = mk_world({"r1": ["q1"], "r2": ["q2"]})
        self.save["completed"] = {"q1": {}}
        self.assertNotIn("all_regions", newly_unlocked(self.save, world))
        self.save["completed"]["q2"] = {}
        self.assertIn("all_regions", newly_unlocked(self.save, world))

    def test_empty_regions_do_not_block_all_regions(self):
        world = mk_world({"r1": ["q1"], "empty": []})
        self.save["completed"] = {"q1": {}}
        self.assertIn("all_regions", newly_unlocked(self.save, world))

    def test_no_bosses_means_no_boss_master(self):
        world = mk_world({"r1": ["q1"]})
        self.assertNotIn("boss_master", newly_unlocked(self.save, world))

    def test_empty_region_is_never_cleared(self):
        world = mk_world({"empty": []})
        rewards = apply_completion(
            self.save, mk_quest("q1", region="empty"), mk_grade(), world
        )
        self.assertIsNone(rewards["region_cleared"])
        self.assertEqual(self.save["region_clears"], [])

    def test_summary(self):
        apply_completion(self.save, mk_quest("q1"), mk_grade(), self.world)
        summary = progression.save_summary(self.save, self.world)
        self.assertEqual(summary["player"], "Ada")
        self.assertEqual(summary["quests_completed"], 1)
        self.assertEqual(summary["total_quests"], 3)
        self.assertEqual(summary["xp"], 20)


class CatalogueConsistency(unittest.TestCase):
    def test_every_achievement_has_a_rule_and_vice_versa(self):
        from server.content import Content

        content = Content("content")
        catalogue = set(content.achievements)
        rules = set(RULES)
        self.assertEqual(catalogue - rules, set(), "catalogue ids without a rule")
        self.assertEqual(rules - catalogue, set(), "rules without a catalogue entry")

    def test_rule_ids_are_valid_achievement_ids(self):
        for achievement_id in RULES:
            self.assertRegex(achievement_id, r"^[a-z][a-z0-9_]+$")


if __name__ == "__main__":
    unittest.main()
