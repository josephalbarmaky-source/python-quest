"""Content loading, schema validation and public views.

The content directory is the source of truth: world.json describes the
regions, quests live in content/quests/<region>/<id>.json, and items and
achievements have their own catalogues.

Structural validation lives here so the server, the authoring tool and the
test-suite all share exactly the same rules. Runtime validation (does the
reference solution pass? do wrong answers fail?) lives in
tools/validate_content.py because it needs the grader.
"""

from __future__ import annotations

import ast
import json
import re
from pathlib import Path

SCHEMA_VERSION = 1

REQUIRED_QUEST_FIELDS = {
    "schema": int,
    "id": str,
    "region": str,
    "order": int,
    "kind": str,
    "title": str,
    "concepts": list,
    "difficulty": int,
    "xp": int,
    "lore": str,
    "brief": str,
    "starter_code": str,
    "hints": list,
    "solution": str,
    "tests": list,
    "wrong_answers": list,
}

KINDS = {"quest", "boss"}
REGION_PREFIX = re.compile(r"^[a-z]{2}$")
QUEST_ID = re.compile(r"^[a-z]{2}-\d{3}$")

# Modules a quest solution may never import: they could reach outside the
# throw-away grading directory or mess with the process.
BLOCKED_IMPORTS = {
    "ctypes",
    "importlib",
    "multiprocessing",
    "os",
    "pathlib",
    "resource",
    "shutil",
    "signal",
    "socket",
    "subprocess",
    "sys",
    "tempfile",
}

MAX_QUEST_CHARS = 20_000


class ContentError(Exception):
    """Raised when content on disk is not usable."""


def _load_json(path: Path):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except json.JSONDecodeError as exc:
        raise ContentError(f"{path}: invalid JSON: {exc}") from exc


def _imports_in(source: str) -> set[str]:
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return set()
    found: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                found.add(alias.name.split(".")[0])
        elif isinstance(node, ast.ImportFrom) and node.module and node.level == 0:
            found.add(node.module.split(".")[0])
    return found


def _compiles(source: str) -> bool:
    try:
        compile(source, "<content>", "exec")
        return True
    except (SyntaxError, ValueError):
        return False


def validate_world(world: dict) -> list[str]:
    errors: list[str] = []
    if not isinstance(world, dict):
        return ["world.json must be a JSON object"]
    if world.get("schema") != SCHEMA_VERSION:
        errors.append(f"world.schema must be {SCHEMA_VERSION}")
    for field in ("title", "subtitle"):
        if not isinstance(world.get(field), str) or not world[field].strip():
            errors.append(f"world.{field} must be a non-empty string")
    regions = world.get("regions")
    if not isinstance(regions, list) or not regions:
        return errors + ["world.regions must be a non-empty list"]
    seen_ids: set[str] = set()
    seen_prefixes: set[str] = set()
    for index, region in enumerate(regions):
        where = f"world.regions[{index}]"
        if not isinstance(region, dict):
            errors.append(f"{where} must be an object")
            continue
        rid = region.get("id")
        if not isinstance(rid, str) or not re.match(r"^[a-z][a-z0-9-]+$", rid):
            errors.append(f"{where}.id must be a kebab-case string")
        elif rid in seen_ids:
            errors.append(f"{where}.id {rid!r} is duplicated")
        else:
            seen_ids.add(rid)
        prefix = region.get("prefix")
        if not isinstance(prefix, str) or not REGION_PREFIX.match(prefix):
            errors.append(f"{where}.prefix must be two lowercase letters")
        elif prefix in seen_prefixes:
            errors.append(f"{where}.prefix {prefix!r} is duplicated")
        else:
            seen_prefixes.add(prefix)
        for field in ("name", "blurb", "level_label", "icon", "color"):
            if not isinstance(region.get(field), str) or not region[field].strip():
                errors.append(f"{where}.{field} must be a non-empty string")
        if not isinstance(region.get("difficulty"), int) or not 1 <= region["difficulty"] <= 5:
            errors.append(f"{where}.difficulty must be an int 1..5")
        if not isinstance(region.get("target_quests"), int) or region["target_quests"] < 1:
            errors.append(f"{where}.target_quests must be a positive int")
        position = region.get("position")
        if (
            not isinstance(position, dict)
            or not all(isinstance(position.get(axis), (int, float)) for axis in ("x", "y"))
        ):
            errors.append(f"{where}.position must be {{x: number, y: number}}")
    start = world.get("start_region")
    if start not in seen_ids:
        errors.append("world.start_region must reference an existing region")
    return errors


def validate_catalogues(items_doc: dict, achievements_doc: dict) -> list[str]:
    errors: list[str] = []
    item_ids: set[str] = set()
    for index, item in enumerate(items_doc.get("items", [])):
        where = f"items[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{where} must be an object")
            continue
        iid = item.get("id")
        if not isinstance(iid, str) or not re.match(r"^[a-z][a-z0-9-]+$", iid):
            errors.append(f"{where}.id must be kebab-case")
        elif iid in item_ids:
            errors.append(f"{where}.id {iid!r} is duplicated")
        else:
            item_ids.add(iid)
        for field in ("name", "icon", "description", "rarity"):
            if not isinstance(item.get(field), str) or not item[field].strip():
                errors.append(f"{where}.{field} must be a non-empty string")
        if item.get("rarity") not in {"common", "uncommon", "rare", "epic", "legendary"}:
            errors.append(f"{where}.rarity is invalid")
    achievement_ids: set[str] = set()
    for index, achievement in enumerate(achievements_doc.get("achievements", [])):
        where = f"achievements[{index}]"
        if not isinstance(achievement, dict):
            errors.append(f"{where} must be an object")
            continue
        aid = achievement.get("id")
        if not isinstance(aid, str) or not re.match(r"^[a-z][a-z0-9_]+$", aid):
            errors.append(f"{where}.id must be snake_case")
        elif aid in achievement_ids:
            errors.append(f"{where}.id {aid!r} is duplicated")
        else:
            achievement_ids.add(aid)
        for field in ("name", "icon", "tier", "description"):
            if not isinstance(achievement.get(field), str) or not achievement[field].strip():
                errors.append(f"{where}.{field} must be a non-empty string")
    return errors


def validate_quest(quest: dict, region: dict | None, item_ids: set[str]) -> tuple[list[str], list[str]]:
    """Validate one quest structurally. Returns (errors, warnings)."""
    errors: list[str] = []
    warnings: list[str] = []
    if not isinstance(quest, dict):
        return ["quest must be a JSON object"], []

    qid = quest.get("id", "<missing id>")

    for field, expected in REQUIRED_QUEST_FIELDS.items():
        if field not in quest:
            errors.append(f"{qid}: missing required field {field!r}")
        elif not isinstance(quest[field], expected):
            errors.append(f"{qid}: field {field!r} must be {expected.__name__}")

    if quest.get("schema") != SCHEMA_VERSION:
        errors.append(f"{qid}: schema must be {SCHEMA_VERSION}")
    if not isinstance(qid, str) or not QUEST_ID.match(qid):
        errors.append(f"{qid}: id must look like 'vv-001'")
    if region is not None:
        if quest.get("region") != region["id"]:
            errors.append(f"{qid}: region must be {region['id']!r}")
        if isinstance(qid, str) and not qid.startswith(region["prefix"] + "-"):
            errors.append(f"{qid}: id must start with {region['prefix']!r}-")
    if quest.get("kind") not in KINDS:
        errors.append(f"{qid}: kind must be one of {sorted(KINDS)}")
    if not isinstance(quest.get("order"), int) or quest.get("order", 0) < 1:
        errors.append(f"{qid}: order must be a positive int")
    if not isinstance(quest.get("difficulty"), int) or not 1 <= quest.get("difficulty", 0) <= 5:
        errors.append(f"{qid}: difficulty must be an int 1..5")
    title = quest.get("title", "")
    if isinstance(title, str) and not title.strip():
        errors.append(f"{qid}: title must not be empty")
    if isinstance(title, str) and len(title) > 100:
        errors.append(f"{qid}: title is too long (max 100)")
    concepts = quest.get("concepts", [])
    if isinstance(concepts, list):
        if not concepts or len(concepts) > 6:
            errors.append(f"{qid}: concepts must have 1..6 entries")
        for concept in concepts:
            if not isinstance(concept, str) or not concept.strip():
                errors.append(f"{qid}: concepts must be non-empty strings")

    for field, limit in (("lore", 4000), ("brief", 2000), ("starter_code", MAX_QUEST_CHARS), ("solution", MAX_QUEST_CHARS)):
        value = quest.get(field)
        if isinstance(value, str):
            if not value.strip():
                errors.append(f"{qid}: {field} must not be empty")
            if len(value) > limit:
                errors.append(f"{qid}: {field} is too long ({len(value)} > {limit})")

    if isinstance(quest.get("starter_code"), str) and quest.get("starter_code") == quest.get("solution"):
        errors.append(f"{qid}: starter_code must not already be the solution")

    hints = quest.get("hints", [])
    if isinstance(hints, list):
        for index, hint in enumerate(hints):
            if not isinstance(hint, str) or not hint.strip():
                errors.append(f"{qid}: hint {index + 1} must be a non-empty string")
            elif len(hint) > 800:
                errors.append(f"{qid}: hint {index + 1} is too long (max 800)")

    tests = quest.get("tests", [])
    if isinstance(tests, list):
        names: set[str] = set()
        for index, test in enumerate(tests):
            where = f"{qid}: test {index + 1}"
            if not isinstance(test, dict):
                errors.append(f"{where} must be an object")
                continue
            name = test.get("name")
            if not isinstance(name, str) or not name.strip():
                errors.append(f"{where} needs a non-empty name")
            elif name in names:
                errors.append(f"{where} name {name!r} is duplicated")
            else:
                names.add(name)
            code = test.get("code")
            if not isinstance(code, str) or not code.strip():
                errors.append(f"{where} needs non-empty code")
            elif not _compiles(code):
                errors.append(f"{where} does not compile")
            elif code.count("contains(") >= 2 and " and " in code:
                warnings.append(
                    f"{where} chains contains() with and: contains returns None on success, "
                    "so later calls are skipped (use check(... in ...) instead)"
                )
            if "hidden" in test and not isinstance(test["hidden"], bool):
                errors.append(f"{where}.hidden must be a bool")

    wrong_answers = quest.get("wrong_answers", [])
    if isinstance(wrong_answers, list):
        for index, wrong in enumerate(wrong_answers):
            where = f"{qid}: wrong answer {index + 1}"
            if not isinstance(wrong, dict):
                errors.append(f"{where} must be an object")
                continue
            code = wrong.get("code")
            if not isinstance(code, str) or not code.strip():
                errors.append(f"{where} needs non-empty code")
            elif not _compiles(code):
                errors.append(f"{where} does not compile")
            elif code == quest.get("solution"):
                errors.append(f"{where} is identical to the solution")
            reason = wrong.get("reason")
            if not isinstance(reason, str) or not reason.strip():
                errors.append(f"{where} needs a reason")

    reward = quest.get("reward_item")
    if reward is not None:
        if not isinstance(reward, str):
            errors.append(f"{qid}: reward_item must be a string")
        elif reward not in item_ids:
            errors.append(f"{qid}: reward_item {reward!r} is not in items.json")

    for source_field in ("solution",):
        source = quest.get(source_field)
        if isinstance(source, str):
            if not _compiles(source):
                errors.append(f"{qid}: {source_field} does not compile")
            for module in sorted(_imports_in(source) & BLOCKED_IMPORTS):
                errors.append(f"{qid}: {source_field} imports forbidden module {module!r}")

    # Per-kind depth requirements.
    is_boss = quest.get("kind") == "boss"
    if is_boss and isinstance(title, str) and title.startswith("BOSS:"):
        warnings.append(f"{qid}: title should not repeat the 'BOSS:' tag (the UI shows it)")
    if isinstance(tests, list):
        minimum = 8 if is_boss else 4
        if len(tests) < minimum:
            errors.append(f"{qid}: needs at least {minimum} tests, has {len(tests)}")
        hidden = sum(1 for t in tests if isinstance(t, dict) and t.get("hidden"))
        minimum_hidden = 4 if is_boss else 2
        if hidden < minimum_hidden:
            errors.append(f"{qid}: needs at least {minimum_hidden} hidden tests, has {hidden}")
        if len(tests) < 6 and not is_boss:
            warnings.append(f"{qid}: only {len(tests)} tests; consider more")
    if isinstance(hints, list):
        minimum_hints = 3 if is_boss else 2
        if len(hints) < minimum_hints:
            errors.append(f"{qid}: needs at least {minimum_hints} hints, has {len(hints)}")
        elif len(hints) < 3:
            warnings.append(f"{qid}: only {len(hints)} hints; consider a third")
    if isinstance(wrong_answers, list):
        minimum_wrong = 3 if is_boss else 2
        if len(wrong_answers) < minimum_wrong:
            errors.append(
                f"{qid}: needs at least {minimum_wrong} wrong answers, has {len(wrong_answers)}"
            )

    xp = quest.get("xp")
    if isinstance(xp, int):
        lo, hi = (50, 500) if is_boss else (5, 200)
        if not lo <= xp <= hi:
            errors.append(f"{qid}: xp must be {lo}..{hi} for a {quest.get('kind')}")
        elif xp % 5:
            warnings.append(f"{qid}: xp {xp} is not a multiple of 5")
    return errors, warnings


class Content:
    """Loads and indexes every piece of content under a content root."""

    def __init__(self, root: str | Path):
        self.root = Path(root)
        self.world: dict = {}
        self.items: dict = {}
        self.achievements: dict = {}
        self.regions: dict[str, dict] = {}
        self.region_order: list[str] = []
        self.quests: dict[str, dict] = {}
        self.quests_by_region: dict[str, list[dict]] = {}
        self.errors: list[str] = []
        self.warnings: list[str] = []
        self._load()

    # ------------------------------------------------------------------ load
    def _load(self) -> None:
        self.world = _load_json(self.root / "world.json")
        items_doc = _load_json(self.root / "items.json")
        achievements_doc = _load_json(self.root / "achievements.json")
        self.items = {item["id"]: item for item in items_doc.get("items", []) if "id" in item}
        self.achievements = {
            a["id"]: a for a in achievements_doc.get("achievements", []) if "id" in a
        }
        self.errors += validate_world(self.world)
        self.errors += validate_catalogues(items_doc, achievements_doc)

        for region in self.world.get("regions", []):
            if not isinstance(region, dict) or "id" not in region:
                continue
            self.regions[region["id"]] = region
            self.region_order.append(region["id"])
            self.quests_by_region[region["id"]] = []

        for region_id in self.region_order:
            region = self.regions[region_id]
            directory = self.root / "quests" / region_id
            if not directory.is_dir():
                self.errors.append(f"missing quest directory {directory}")
                continue
            for path in sorted(directory.glob("*.json")):
                if path.name.startswith("_"):
                    continue
                try:
                    quest = _load_json(path)
                except ContentError as exc:
                    self.errors.append(str(exc))
                    continue
                qid = quest.get("id", path.stem) if isinstance(quest, dict) else path.stem
                errors, warnings = validate_quest(quest, region, set(self.items))
                self.errors += [f"{path.name}: {e}" for e in errors]
                self.warnings += [f"{path.name}: {w}" for w in warnings]
                if not isinstance(quest, dict):
                    continue
                if qid in self.quests:
                    self.errors.append(f"duplicate quest id {qid!r} ({path})")
                    continue
                self.quests[qid] = quest
                self.quests_by_region[region_id].append(quest)

        for region_id, quests in self.quests_by_region.items():
            quests.sort(key=lambda q: q.get("order", 0))
            orders = [q.get("order") for q in quests]
            expected = list(range(1, len(quests) + 1))
            if orders != expected:
                # A warning while a region is being authored in parallel ranges;
                # tools/validate_content.py turns it into an error for the final gate.
                self.warnings.append(
                    f"{region_id}: quest orders are not contiguous 1..{len(quests)}, got {orders[:8]}..."
                )
            if not quests:
                self.warnings.append(f"{region_id}: no quests yet")
                continue
            target = self.regions[region_id].get("target_quests", 0)
            complete = target > 0 and len(quests) >= target
            has_boss = any(q.get("kind") == "boss" for q in quests)
            if quests[-1].get("kind") != "boss":
                message = f"{region_id}: the final quest must be a boss"
                (self.errors if complete else self.warnings).append(message)
            if not has_boss:
                message = f"{region_id}: needs at least one boss quest"
                (self.errors if complete else self.warnings).append(message)

        seen_rewards: dict[str, str] = {}
        for quest_id, quest in self.quests.items():
            reward = quest.get("reward_item")
            if not reward:
                continue
            if reward in seen_rewards:
                self.warnings.append(
                    f"{quest_id}: reward_item {reward!r} is already awarded by {seen_rewards[reward]}"
                )
            else:
                seen_rewards[reward] = quest_id

    # --------------------------------------------------------------- queries
    def validate(self) -> None:
        if self.errors:
            shown = "\n".join(self.errors[:40])
            more = f"\n... and {len(self.errors) - 40} more" if len(self.errors) > 40 else ""
            raise ContentError(f"Content is invalid:\n{shown}{more}")

    def get_quest(self, quest_id: str) -> dict | None:
        return self.quests.get(quest_id)

    def quests_in_order(self, region_id: str) -> list[dict]:
        return list(self.quests_by_region.get(region_id, []))

    def world_index(self) -> dict:
        """Small content-agnostic index used by the progression rules."""
        return {
            "regions": {
                region_id: [q["id"] for q in self.quests_by_region[region_id]]
                for region_id in self.region_order
            },
            "bosses": [q["id"] for q in self.quests.values() if q.get("kind") == "boss"],
            "total_quests": len(self.quests),
        }

    # ---------------------------------------------------------- public views
    def _quest_card(self, quest: dict) -> dict:
        return {
            "id": quest["id"],
            "order": quest["order"],
            "kind": quest["kind"],
            "title": quest["title"],
            "xp": quest["xp"],
            "concepts": quest["concepts"],
            "difficulty": quest["difficulty"],
            "reward_item": self.items.get(quest.get("reward_item")),
        }

    def public_world(self) -> dict:
        regions = []
        for region_id in self.region_order:
            region = self.regions[region_id]
            quests = self.quests_by_region[region_id]
            regions.append(
                {
                    "id": region["id"],
                    "name": region["name"],
                    "prefix": region["prefix"],
                    "icon": region["icon"],
                    "color": region["color"],
                    "blurb": region["blurb"],
                    "level_label": region["level_label"],
                    "difficulty": region["difficulty"],
                    "position": region["position"],
                    "quest_count": len(quests),
                    "boss_count": sum(1 for q in quests if q.get("kind") == "boss"),
                    "quests": [self._quest_card(q) for q in quests],
                }
            )
        return {
            "title": self.world["title"],
            "subtitle": self.world["subtitle"],
            "start_region": self.world["start_region"],
            "regions": regions,
            "achievements": list(self.achievements.values()),
            "items": list(self.items.values()),
            "total_quests": len(self.quests),
        }

    def public_quest(self, quest_id: str) -> dict | None:
        quest = self.quests.get(quest_id)
        if quest is None:
            return None
        region = self.regions[quest["region"]]
        return {
            "id": quest["id"],
            "region": quest["region"],
            "region_name": region["name"],
            "region_icon": region["icon"],
            "region_color": region["color"],
            "order": quest["order"],
            "kind": quest["kind"],
            "title": quest["title"],
            "concepts": quest["concepts"],
            "difficulty": quest["difficulty"],
            "xp": quest["xp"],
            "lore": quest["lore"],
            "brief": quest["brief"],
            "starter_code": quest["starter_code"],
            "hints": quest["hints"],
            "tests": [
                {"name": t["name"], "hidden": bool(t.get("hidden"))} for t in quest["tests"]
            ],
            "reward_item": self.items.get(quest.get("reward_item")),
        }
