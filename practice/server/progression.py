"""Progression rules: XP, levels, achievements and inventory.

Everything here is pure: functions take a save dict and return or mutate it,
with no I/O, so the whole rule set is cheap to test exhaustively.

Achievement rules are keyed by the ids in content/achievements.json; a test
guarantees the catalogue and this module agree.
"""

from __future__ import annotations

from datetime import datetime, timezone

SAVE_VERSION = 1
MAX_LEVEL = 99
NAME_MAX = 24


def utcnow() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


# --------------------------------------------------------------------- levels
def xp_for_level(level: int) -> int:
    """Total XP needed to *be* ``level``. Level 1 starts at zero."""
    if level <= 1:
        return 0
    return 50 * (level - 1) * level


def level_from_xp(xp: int) -> int:
    level = 1
    while level < MAX_LEVEL and xp_for_level(level + 1) <= xp:
        level += 1
    return level


def level_progress(xp: int) -> dict:
    level = level_from_xp(xp)
    base = xp_for_level(level)
    nxt = xp_for_level(level + 1)
    return {
        "level": level,
        "xp": xp,
        "into_level": xp - base,
        "level_span": nxt - base,
        "next_level_at": nxt,
    }


# ----------------------------------------------------------------------- save
def clean_name(name: str) -> str:
    if not isinstance(name, str):
        raise ValueError("name must be a string")
    cleaned = " ".join(name.split())[:NAME_MAX]
    if not cleaned:
        cleaned = "Adventurer"
    return cleaned


def new_save(name: str = "Adventurer", now: str | None = None) -> dict:
    now = now or utcnow()
    return {
        "version": SAVE_VERSION,
        "player": {"name": clean_name(name), "created_at": now, "updated_at": now},
        "xp": 0,
        "completed": {},
        "attempts": {},
        "inventory": [],
        "achievements": [],
        "region_clears": [],
        "stats": {
            "quests_completed": 0,
            "bosses_defeated": 0,
            "tests_passed": 0,
            "tests_run": 0,
            "hints_used": 0,
            "hintless_completions": 0,
            "comeback_completions": 0,
            "first_try_streak": 0,
            "best_first_try_streak": 0,
        },
    }


def normalize_save(raw: dict) -> dict:
    """Merge an on-disk save with the current defaults (forward compatible)."""
    save = new_save("Adventurer")
    if not isinstance(raw, dict):
        return save
    for key in ("version", "xp", "completed", "attempts", "inventory",
                "achievements", "region_clears"):
        if key in raw:
            save[key] = raw[key]
    if isinstance(raw.get("player"), dict):
        save["player"].update(raw["player"])
    if isinstance(raw.get("stats"), dict):
        save["stats"].update(raw["stats"])
    save["version"] = SAVE_VERSION
    return save


# --------------------------------------------------------------- achievements
def _completed(save: dict) -> set[str]:
    return set(save.get("completed", {}))


def _region_cleared(save: dict, world: dict, region_id: str) -> bool:
    ids = world.get("regions", {}).get(region_id, [])
    return bool(ids) and all(qid in save["completed"] for qid in ids)


def _level(save: dict) -> int:
    return level_from_xp(save.get("xp", 0))


RULES = {
    "first_steps": lambda save, world: save["stats"]["quests_completed"] >= 1,
    "village_hero": lambda save, world: _region_cleared(save, world, "variables-village"),
    "forest_ranger": lambda save, world: _region_cleared(save, world, "loop-forest"),
    "forge_master": lambda save, world: _region_cleared(save, world, "function-forge"),
    "castle_conqueror": lambda save, world: _region_cleared(save, world, "oop-castle"),
    "island_hopper": lambda save, world: _region_cleared(save, world, "async-archipelago"),
    "abyss_walker": lambda save, world: _region_cleared(save, world, "algorithms-abyss"),
    "boss_slayer": lambda save, world: save["stats"]["bosses_defeated"] >= 1,
    "boss_collector": lambda save, world: save["stats"]["bosses_defeated"] >= 10,
    "boss_master": lambda save, world: bool(world.get("bosses"))
    and save["stats"]["bosses_defeated"] >= len(world["bosses"]),
    "level_5": lambda save, world: _level(save) >= 5,
    "level_10": lambda save, world: _level(save) >= 10,
    "level_15": lambda save, world: _level(save) >= 15,
    "level_20": lambda save, world: _level(save) >= 20,
    "ten_quests": lambda save, world: save["stats"]["quests_completed"] >= 10,
    "fifty_quests": lambda save, world: save["stats"]["quests_completed"] >= 50,
    "hundred_quests": lambda save, world: save["stats"]["quests_completed"] >= 100,
    "two_hundred_quests": lambda save, world: save["stats"]["quests_completed"] >= 200,
    "all_quests": lambda save, world: save["stats"]["quests_completed"] >= world["total_quests"],
    "first_try_5": lambda save, world: save["stats"]["best_first_try_streak"] >= 5,
    "first_try_10": lambda save, world: save["stats"]["best_first_try_streak"] >= 10,
    "persistent": lambda save, world: save["stats"]["comeback_completions"] >= 1,
    "hintless_10": lambda save, world: save["stats"]["hintless_completions"] >= 10,
    "collector_10": lambda save, world: len(save["inventory"]) >= 10,
    "collector_20": lambda save, world: len(save["inventory"]) >= 20,
    "all_regions": lambda save, world: bool(world.get("regions"))
    and all(
        any(qid in save["completed"] for qid in ids)
        for ids in world["regions"].values()
        if ids
    ),
}


def newly_unlocked(save: dict, world: dict) -> list[str]:
    owned = set(save.get("achievements", []))
    return [
        achievement_id
        for achievement_id, rule in RULES.items()
        if achievement_id not in owned and rule(save, world)
    ]


# ----------------------------------------------------------------- completion
def apply_completion(
    save: dict,
    quest: dict,
    grade: dict,
    world: dict,
    hints_used: int = 0,
    now: str | None = None,
) -> dict:
    """Update ``save`` after a grading attempt and report what was rewarded."""
    now = now or utcnow()
    hints_used = max(0, int(hints_used or 0))
    quest_id = quest["id"]
    attempts = save.setdefault("attempts", {})
    attempts_before = int(attempts.get(quest_id, 0))
    attempts[quest_id] = attempts_before + 1
    save["player"]["updated_at"] = now

    stats = save["stats"]
    stats["tests_run"] = stats.get("tests_run", 0) + int(grade.get("total", 0))
    stats["tests_passed"] = stats.get("tests_passed", 0) + int(grade.get("passed_count", 0))

    rewards = {
        "applied": False,
        "replay": quest_id in save["completed"],
        "xp": 0,
        "level_before": _level(save),
        "level_after": _level(save),
        "leveled_up": False,
        "items": [],
        "achievements": [],
        "region_cleared": None,
    }

    if not grade.get("passed"):
        stats["first_try_streak"] = 0
        return rewards

    if quest_id in save["completed"]:
        return rewards

    save["xp"] = int(save.get("xp", 0)) + int(quest["xp"])
    save["completed"][quest_id] = {
        "score": 1.0,
        "attempts": attempts_before + 1,
        "hints": hints_used,
        "completed_at": now,
    }
    stats["quests_completed"] = stats.get("quests_completed", 0) + 1
    stats["hints_used"] = stats.get("hints_used", 0) + hints_used
    if quest.get("kind") == "boss":
        stats["bosses_defeated"] = stats.get("bosses_defeated", 0) + 1
    if hints_used == 0:
        stats["hintless_completions"] = stats.get("hintless_completions", 0) + 1
    if attempts_before == 0:
        stats["first_try_streak"] = stats.get("first_try_streak", 0) + 1
        stats["best_first_try_streak"] = max(
            stats.get("best_first_try_streak", 0), stats["first_try_streak"]
        )
    else:
        stats["first_try_streak"] = 0
    if attempts_before >= 3:
        stats["comeback_completions"] = stats.get("comeback_completions", 0) + 1

    region_id = quest["region"]
    if _region_cleared(save, world, region_id) and region_id not in save["region_clears"]:
        save["region_clears"].append(region_id)
        rewards["region_cleared"] = region_id

    reward_item = quest.get("reward_item")
    if reward_item and reward_item not in save["inventory"]:
        save["inventory"].append(reward_item)
        rewards["items"].append(reward_item)

    unlocked = newly_unlocked(save, world)
    for achievement_id in unlocked:
        save["achievements"].append(achievement_id)
    rewards["achievements"] = unlocked

    rewards.update(
        {
            "applied": True,
            "xp": int(quest["xp"]),
            "level_before": rewards["level_before"],
            "level_after": _level(save),
        }
    )
    rewards["leveled_up"] = rewards["level_after"] > rewards["level_before"]
    return rewards


# ------------------------------------------------------------------- summary
def save_summary(save: dict, world: dict) -> dict:
    progress = level_progress(save.get("xp", 0))
    return {
        "player": save["player"]["name"],
        "level": progress["level"],
        "xp": save["xp"],
        "into_level": progress["into_level"],
        "level_span": progress["level_span"],
        "next_level_at": progress["next_level_at"],
        "quests_completed": len(save.get("completed", {})),
        "total_quests": world.get("total_quests", 0),
        "bosses_defeated": save["stats"].get("bosses_defeated", 0),
        "achievements": len(save.get("achievements", [])),
        "items": len(save.get("inventory", [])),
        "updated_at": save["player"].get("updated_at"),
    }
