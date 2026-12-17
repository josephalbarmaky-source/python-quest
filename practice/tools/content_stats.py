#!/usr/bin/env python3
"""Print a content dashboard: quests, bosses, tests, hints and XP per region."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from server.content import Content  # noqa: E402
from server.progression import level_from_xp, xp_for_level  # noqa: E402

REGION_ACHIEVEMENTS = {
    "village_hero": "variables-village",
    "forest_ranger": "loop-forest",
    "forge_master": "function-forge",
    "castle_conqueror": "oop-castle",
    "island_hopper": "async-archipelago",
    "abyss_walker": "algorithms-abyss",
}


def audit(content: Content, total_xp: int) -> None:
    """Report which content-dependent achievements are reachable today."""
    level = level_from_xp(total_xp)
    quests = content.quests
    count = len(quests)
    bosses = sum(1 for quest in quests.values() if quest["kind"] == "boss")
    rewards = {q.get("reward_item") for q in quests.values() if q.get("reward_item")}
    populated = [r for r in content.region_order if content.quests_in_order(r)]

    checks = [
        ("level_5", level >= 5, f"max level {level}"),
        ("level_10", level >= 10, f"max level {level}"),
        ("level_15", level >= 15, f"max level {level}"),
        ("level_20", level >= 20, f"max level {level} from {total_xp} XP (needs {xp_for_level(20)} XP)"),
        ("boss_slayer", bosses >= 1, f"{bosses} bosses"),
        ("boss_collector", bosses >= 10, f"{bosses} bosses"),
        ("boss_master", bosses >= 1, f"{bosses} bosses"),
        ("ten_quests", count >= 10, f"{count} quests"),
        ("fifty_quests", count >= 50, f"{count} quests"),
        ("hundred_quests", count >= 100, f"{count} quests"),
        ("two_hundred_quests", count >= 200, f"{count} quests"),
        ("all_quests", count >= 1, f"{count} quests"),
        ("first_try_5", count >= 5, f"{count} quests"),
        ("first_try_10", count >= 10, f"{count} quests"),
        ("persistent", count >= 1, f"{count} quests"),
        ("hintless_10", count >= 10, f"{count} quests"),
        ("collector_10", len(rewards) >= 10, f"{len(rewards)} distinct reward items"),
        ("collector_20", len(rewards) >= 20, f"{len(rewards)} distinct reward items"),
        ("all_regions", len(populated) == len(content.region_order),
         f"{len(populated)}/{len(content.region_order)} regions populated"),
    ]
    for achievement_id, region_id in REGION_ACHIEVEMENTS.items():
        have = len(content.quests_in_order(region_id))
        target = content.regions[region_id].get("target_quests", 0)
        checks.append((achievement_id, have >= target, f"{have}/{target} quests in {region_id}"))

    print("\nachievement audit (content-dependent)")
    width = max(len(name) for name, _, _ in checks)
    for name, ok, detail in checks:
        print(f"  {name:{width}}  {'ok ' if ok else 'BLOCKED'}  {detail}")


def main() -> int:
    content = Content(ROOT / "content")
    print(f"{'region':24} {'quests':>9} {'bosses':>6} {'tests':>6} {'hidden':>6} {'hints':>6} {'wrong':>6} {'xp':>7}")
    print("-" * 84)
    totals = dict(quests=0, bosses=0, tests=0, hidden=0, hints=0, wrong=0, xp=0)
    for region_id in content.region_order:
        quests = content.quests_in_order(region_id)
        row = dict(
            quests=len(quests),
            bosses=sum(1 for q in quests if q["kind"] == "boss"),
            tests=sum(len(q["tests"]) for q in quests),
            hidden=sum(sum(1 for t in q["tests"] if t.get("hidden")) for q in quests),
            hints=sum(len(q["hints"]) for q in quests),
            wrong=sum(len(q["wrong_answers"]) for q in quests),
            xp=sum(q["xp"] for q in quests),
        )
        for key in totals:
            totals[key] += row[key]
        target = content.regions[region_id].get("target_quests", 0)
        print(
            f"{region_id:24} {row['quests']:>4}/{target:<4} {row['bosses']:>6} {row['tests']:>6} "
            f"{row['hidden']:>6} {row['hints']:>6} {row['wrong']:>6} {row['xp']:>7}"
        )
    print("-" * 84)
    print(
        f"{'TOTAL':24} {totals['quests']:>4}/400  {totals['bosses']:>6} {totals['tests']:>6} "
        f"{totals['hidden']:>6} {totals['hints']:>6} {totals['wrong']:>6} {totals['xp']:>7}"
    )
    used_items = {q.get("reward_item") for q in content.quests.values() if q.get("reward_item")}
    unused_items = sorted(set(content.items) - used_items)
    complete_regions = sum(
        1
        for region_id in content.region_order
        if len(content.quests_in_order(region_id)) >= content.regions[region_id].get("target_quests", 0)
    )
    print(
        f"\nitems: {len(content.items)} ({len(used_items)} used) | achievements: {len(content.achievements)} | "
        f"regions complete: {complete_regions}/{len(content.region_order)} | "
        f"structural errors: {len(content.errors)} | warnings: {len(content.warnings)}"
    )
    print(
        f"total XP available: {totals['xp']} -> max level {level_from_xp(totals['xp'])} "
        f"(level_20 achievement {'reachable' if level_from_xp(totals['xp']) >= 20 else 'NOT reachable yet'})"
    )
    if unused_items:
        print(f"unused reward items: {', '.join(unused_items)}")
    if "--audit" in sys.argv:
        audit(content, totals["xp"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
