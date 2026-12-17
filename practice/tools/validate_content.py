#!/usr/bin/env python3
"""The content gate.

For every quest it checks that

* the reference solution passes every test,
* the starter code does *not* already pass,
* every listed wrong answer fails at least one test.

Combined with the structural checks in server/content.py this is what keeps
400 hand-authored quests honest. Run it after every content wave:

    python3 tools/validate_content.py --jobs 4
"""

from __future__ import annotations

import argparse
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from server.content import Content, ContentError  # noqa: E402
from server.grader import grade_quest  # noqa: E402


def runtime_checks(quest: dict, timeout: float) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    qid = quest["id"]

    result = grade_quest(quest, quest["solution"], timeout=timeout)
    if not result["passed"]:
        detail = "; ".join(
            f"{r['name']}: {r['status']} {r['message'][:160]}"
            for r in result["results"]
            if r["status"] != "passed"
        )[:600]
        errors.append(f"{qid}: reference solution failed -> {detail}")

    starter = quest.get("starter_code", "")
    if starter.strip():
        starter_result = grade_quest(quest, starter, timeout=timeout)
        if starter_result["passed"]:
            errors.append(f"{qid}: starter code already passes every test")

    for index, wrong in enumerate(quest.get("wrong_answers", []), start=1):
        verdict = grade_quest(quest, wrong["code"], timeout=timeout)
        if verdict["passed"]:
            errors.append(
                f"{qid}: wrong answer {index} passes every test "
                f"(claimed reason: {wrong.get('reason', '')[:120]!r})"
            )
        elif any(r["status"] == "timeout" for r in verdict["results"]):
            warnings.append(f"{qid}: wrong answer {index} times out instead of failing")
        elif all(
            r["status"] == "error" and "SyntaxError" in r["message"]
            for r in verdict["results"]
        ):
            warnings.append(f"{qid}: wrong answer {index} is only a syntax error")
    return errors, warnings


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Validate Python Quest content.")
    parser.add_argument("--content", type=Path, default=ROOT / "content")
    parser.add_argument("--quest", action="append", default=[], help="only this quest id (repeatable)")
    parser.add_argument("--region", action="append", default=[], help="only quests of this region (repeatable)")
    parser.add_argument("--jobs", type=int, default=4, help="parallel quest checks (default 4)")
    parser.add_argument("--timeout", type=float, default=3.0, help="per-test timeout in seconds")
    parser.add_argument("--no-runtime", action="store_true", help="structural checks only")
    parser.add_argument("--require-total", type=int, default=0, help="fail unless at least N quests exist")
    parser.add_argument("--warnings-as-errors", action="store_true")
    parser.add_argument("--quiet", action="store_true")
    args = parser.parse_args(argv)

    started = time.perf_counter()
    try:
        content = Content(args.content)
    except ContentError as exc:
        print(f"content error: {exc}", file=sys.stderr)
        return 1

    errors = list(content.errors)
    warnings = list(content.warnings)

    if args.require_total:
        # The final gate demands complete regions: no order gaps, real bosses.
        for warning in list(warnings):
            if any(
                marker in warning
                for marker in ("orders are not contiguous", "final quest must be a boss", "needs at least one boss")
            ):
                errors.append(warning)
                warnings.remove(warning)

    selected = list(content.quests.values())
    if args.quest:
        wanted = set(args.quest)
        selected = [q for q in selected if q["id"] in wanted]
        missing = wanted - {q["id"] for q in selected}
        errors += [f"unknown quest id {qid!r}" for qid in sorted(missing)]
    if args.region:
        wanted_regions = set(args.region)
        selected = [q for q in selected if q["region"] in wanted_regions]

    if args.require_total and len(content.quests) < args.require_total:
        errors.append(
            f"only {len(content.quests)} quests exist, need at least {args.require_total}"
        )

    if errors:
        for error in errors[:40]:
            print(f"ERROR  {error}", file=sys.stderr)
        if len(errors) > 40:
            print(f"... and {len(errors) - 40} more errors", file=sys.stderr)
        return 1

    runtime_errors: list[str] = []
    runtime_warnings: list[str] = []
    if not args.no_runtime and selected:
        done = 0
        with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as pool:
            futures = {
                pool.submit(runtime_checks, quest, args.timeout): quest
                for quest in selected
            }
            for future in as_completed(futures):
                quest = futures[future]
                done += 1
                try:
                    quest_errors, quest_warnings = future.result()
                except Exception as exc:  # noqa: BLE001 - report, keep going
                    quest_errors = [f"{quest['id']}: validator crashed: {exc!r}"]
                    quest_warnings = []
                runtime_errors += quest_errors
                runtime_warnings += quest_warnings
                if not args.quiet and not quest_errors and done % 10 == 0:
                    print(f"  ... {done}/{len(selected)} quests checked", file=sys.stderr)

    for error in runtime_errors:
        print(f"ERROR  {error}", file=sys.stderr)
    for warning in warnings + runtime_warnings:
        print(f"WARN   {warning}", file=sys.stderr)

    duration = time.perf_counter() - started
    failed = bool(runtime_errors) or (args.warnings_as_errors and bool(warnings + runtime_warnings))
    print(
        f"\n{len(selected)} quests checked in {duration:.1f}s | "
        f"{len(runtime_errors)} errors | {len(warnings) + len(runtime_warnings)} warnings",
        file=sys.stderr,
    )
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
