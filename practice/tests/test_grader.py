"""Tests for the sandboxed grader."""

import time
import unittest

from server.grader import MAX_CODE_CHARS, grade_quest, run_test


def quest(*tests, quest_id="test-quest"):
    return {"id": quest_id, "tests": list(tests)}


def test(name, code, hidden=False):
    entry = {"name": name, "code": code}
    if hidden:
        entry["hidden"] = True
    return entry


class GraderBasics(unittest.TestCase):
    def test_passing_solution(self):
        result = grade_quest(
            quest(test("adds", "eq(add(2, 3), 5)")),
            "def add(a, b):\n    return a + b\n",
        )
        self.assertTrue(result["passed"])
        self.assertEqual(result["passed_count"], 1)
        self.assertEqual(result["total"], 1)
        self.assertEqual(result["results"][0]["status"], "passed")

    def test_failing_assertion_keeps_message(self):
        result = grade_quest(
            quest(test("adds", "eq(add(2, 3), 5, 'two plus three is five')")),
            "def add(a, b):\n    return a - b\n",
        )
        self.assertFalse(result["passed"])
        verdict = result["results"][0]
        self.assertEqual(verdict["status"], "failed")
        self.assertIn("two plus three is five", verdict["message"])

    def test_hidden_failure_message_is_sanitized(self):
        result = grade_quest(
            quest(test("secret edge", "eq(f(1), 2)", hidden=True)),
            "def f(x):\n    return x\n",
        )
        verdict = result["results"][0]
        self.assertTrue(verdict["hidden"])
        self.assertEqual(verdict["status"], "failed")
        self.assertNotIn("expected 2", verdict["message"])
        self.assertIn("Hidden test failed", verdict["message"])

    def test_syntax_error(self):
        result = grade_quest(quest(test("t", "eq(1, 1)")), "def broken(:\n    pass\n")
        self.assertFalse(result["passed"])
        self.assertEqual(result["results"][0]["status"], "error")
        self.assertIn("SyntaxError", result["results"][0]["message"])

    def test_runtime_error_points_at_player_line(self):
        code = "x = 1\nraise ValueError('boom')\n"
        result = grade_quest(quest(test("t", "eq(1, 1)")), code)
        verdict = result["results"][0]
        self.assertEqual(verdict["status"], "error")
        self.assertIn("ValueError", verdict["message"])
        self.assertIn("line 2", verdict["message"])

    def test_infinite_loop_times_out(self):
        started = time.perf_counter()
        result = grade_quest(
            quest(test("t", "eq(1, 1)")), "while True:\n    pass\n", timeout=0.6
        )
        elapsed = time.perf_counter() - started
        self.assertEqual(result["results"][0]["status"], "timeout")
        self.assertLess(elapsed, 8)

    def test_print_capture(self):
        result = grade_quest(
            quest(test("said hi", "eq(captured.strip(), 'hi')")), "print('hi')\n"
        )
        self.assertTrue(result["passed"])

    def test_namespace_is_shared_with_tests(self):
        result = grade_quest(quest(test("x", "eq(x, 41)")), "x = 41\n")
        self.assertTrue(result["passed"])

    def test_fake_input_helper(self):
        code = "def ask():\n    return input('Name? ')\n"
        test_code = "with fake_input('Ada'):\n    eq(ask(), 'Ada')\n"
        result = grade_quest(quest(test("asks", test_code)), code)
        self.assertTrue(result["passed"], result["results"][0]["message"])

    def test_raises_helper(self):
        code = "def explode():\n    raise ValueError('nope')\n"
        result = grade_quest(quest(test("raises", "raises(ValueError, explode)")), code)
        self.assertTrue(result["passed"])

    def test_approx_helper(self):
        result = grade_quest(quest(test("approx", "approx(0.1 + 0.2, 0.3)")), "x = 1\n")
        self.assertTrue(result["passed"])

    def test_empty_code(self):
        result = grade_quest(quest(test("t", "eq(1, 1)")), "   \n")
        self.assertFalse(result["passed"])
        self.assertEqual(result["results"][0]["status"], "error")
        self.assertIn("Write some code", result["results"][0]["message"])

    def test_too_long_code(self):
        result = grade_quest(quest(test("t", "eq(1, 1)")), "#" * (MAX_CODE_CHARS + 1))
        self.assertFalse(result["passed"])
        self.assertIn("too long", result["message"])

    def test_aggregate_mixed_results(self):
        result = grade_quest(
            quest(
                test("one", "eq(f(1), 1)"),
                test("two", "eq(f(2), 2)"),
                test("three", "eq(f(3), 3)"),
            ),
            "def f(x):\n    return x if x != 2 else 0\n",
        )
        self.assertFalse(result["passed"])
        self.assertEqual(result["passed_count"], 2)
        self.assertEqual(result["total"], 3)

    def test_process_that_exits_without_verdict(self):
        result = grade_quest(
            quest(test("t", "eq(1, 1)")), "import os\nos._exit(0)\n", timeout=2
        )
        self.assertFalse(result["passed"])
        self.assertEqual(result["results"][0]["status"], "error")

    def test_stdout_is_truncated(self):
        result = grade_quest(
            quest(test("t", "eq(True, True)")), "print('x' * 100000)\n"
        )
        self.assertTrue(result["passed"])
        self.assertLess(len(result["results"][0]["stdout"]), 9000)
        self.assertIn("truncated", result["results"][0]["stdout"])

    def test_system_exit_is_an_error_not_a_crash(self):
        result = grade_quest(quest(test("t", "eq(1, 1)")), "raise SystemExit(3)\n")
        self.assertEqual(result["results"][0]["status"], "error")

    def test_run_test_returns_verdict(self):
        verdict = run_test("x = 2\n", "eq(x, 2)")
        self.assertEqual(verdict["status"], "passed")

    def test_hashing_is_deterministic_across_runs(self):
        code = "print(list({'alpha', 'beta', 'gamma', 'delta'}))\n"
        first = grade_quest(quest(test("t", "eq(True, True)")), code)["results"][0]["stdout"]
        second = grade_quest(quest(test("t", "eq(True, True)")), code)["results"][0]["stdout"]
        self.assertEqual(first, second)

    def test_runner_directory_is_not_importable(self):
        test_code = (
            "import importlib.util\n"
            "check(importlib.util.find_spec('grader') is None, "
            "'server modules must not be importable from player code')\n"
        )
        result = grade_quest(quest(test("isolated", test_code)), "x = 1\n")
        self.assertTrue(result["passed"], result["results"][0]["message"])

    def test_file_size_limit(self):
        code = "with open('big.bin', 'wb') as f:\n    f.write(b'x' * (5 * 1024 * 1024))\n"
        result = grade_quest(quest(test("t", "eq(1, 1)")), code, timeout=2)
        self.assertEqual(result["results"][0]["status"], "error")

    def test_overall_time_budget(self):
        q = quest(test("one", "eq(1, 1)"), test("two", "eq(1, 1)"), test("three", "eq(1, 1)"))
        code = "import time\ntime.sleep(0.25)\n"
        result = grade_quest(q, code, timeout=2, max_total=0.4)
        self.assertFalse(result["passed"])
        self.assertTrue(
            any("Overall grading time limit" in r["message"] for r in result["results"]),
            [r["message"] for r in result["results"]],
        )


if __name__ == "__main__":
    unittest.main()
