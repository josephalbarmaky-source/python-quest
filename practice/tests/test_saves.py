"""Tests for save slots."""

import json
import tempfile
import unittest
from pathlib import Path

from server.saves import InvalidSlot, SaveError, SaveExists, SaveManager, SaveNotFound

WORLD = {"regions": {}, "bosses": [], "total_quests": 0}


class SaveSlots(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.manager = SaveManager(self.tmp.name, slots=3)

    def tearDown(self):
        self.tmp.cleanup()

    def test_create_and_load(self):
        save = self.manager.create(1, "Ada")
        self.assertTrue(self.manager.exists(1))
        loaded = self.manager.load(1)
        self.assertEqual(loaded["player"]["name"], "Ada")
        self.assertEqual(loaded["xp"], 0)
        self.assertIsNotNone(save["player"]["created_at"])

    def test_load_empty_slot(self):
        self.assertIsNone(self.manager.load(2))
        with self.assertRaises(SaveNotFound):
            self.manager.require(2)

    def test_duplicate_create_conflicts(self):
        self.manager.create(1, "Ada")
        with self.assertRaises(SaveExists):
            self.manager.create(1, "Grace")
        save = self.manager.create(1, "Grace", overwrite=True)
        self.assertEqual(save["player"]["name"], "Grace")
        self.assertEqual(self.manager.load(1)["player"]["name"], "Grace")

    def test_invalid_slots(self):
        for slot in (0, 4, -1, "1", True, 1.5):
            with self.assertRaises(InvalidSlot):
                self.manager.load(slot)

    def test_update_requires_existing(self):
        with self.assertRaises(SaveNotFound):
            self.manager.update(1, {"xp": 5})
        self.manager.create(1, "Ada")
        save = self.manager.load(1)
        save["xp"] = 55
        self.manager.update(1, save)
        self.assertEqual(self.manager.load(1)["xp"], 55)

    def test_reset(self):
        self.manager.create(1, "Ada")
        self.assertTrue(self.manager.reset(1))
        self.assertFalse(self.manager.exists(1))
        self.assertFalse(self.manager.reset(1))

    def test_list_slots(self):
        self.manager.create(1, "Ada")
        slots = self.manager.list_slots(WORLD)
        self.assertEqual([s["slot"] for s in slots], [1, 2, 3])
        self.assertTrue(slots[0]["exists"])
        self.assertFalse(slots[1]["exists"])
        self.assertEqual(slots[0]["summary"]["player"], "Ada")

    def test_corrupted_file(self):
        path = Path(self.tmp.name) / "slot-1.json"
        path.write_text("{not json", encoding="utf-8")
        with self.assertRaises(SaveError):
            self.manager.load(1)
        slots = self.manager.list_slots(WORLD)
        self.assertTrue(slots[0].get("corrupted"))

    def test_oversized_file(self):
        path = Path(self.tmp.name) / "slot-1.json"
        path.write_text("x" * (2 * 1024 * 1024 + 10), encoding="utf-8")
        with self.assertRaises(SaveError):
            self.manager.load(1)

    def test_atomic_write_leaves_no_temp_files(self):
        self.manager.create(1, "Ada")
        save = self.manager.load(1)
        for _ in range(10):
            save["xp"] += 1
            self.manager.update(1, save)
        files = sorted(p.name for p in Path(self.tmp.name).iterdir())
        self.assertEqual(files, ["slot-1.json"])
        with open(Path(self.tmp.name) / "slot-1.json", encoding="utf-8") as fh:
            self.assertEqual(json.load(fh)["xp"], 10)

    def test_slots_directory_is_created(self):
        nested = Path(self.tmp.name) / "a" / "b"
        manager = SaveManager(nested)
        manager.create(1)
        self.assertTrue(nested.is_dir())


if __name__ == "__main__":
    unittest.main()
