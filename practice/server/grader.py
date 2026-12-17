"""The quest grader (parent side).

Every test case runs in its own hardened ``python3`` subprocess:

* isolated interpreter (``-P -s``), no bytecode (``-B``), deterministic hashing
* throw-away working directory and a minimal environment
* wall-clock timeout, process-group kill, CPU/memory/file-size/fd limits
* the verdict travels over a dedicated pipe, so player output cannot fake it
* bounded concurrency so a shared laptop is never overwhelmed

This protects against accidents (infinite loops, runaway allocations, output
spam), which is what a local teaching game needs. It is not a hostile-code
sandbox; see docs/ARCHITECTURE.md.
"""

from __future__ import annotations

import json
import os
import signal
import subprocess
import sys
import tempfile
import threading
import time

RUNNER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "runner.py")

DEFAULT_TIMEOUT = 3.0
DEFAULT_MAX_TOTAL = 10.0
MAX_CODE_CHARS = 20_000
MAX_VERDICT_BYTES = 60_000
MAX_CONCURRENT_GRADES = 4

_SEMAPHORE = threading.BoundedSemaphore(MAX_CONCURRENT_GRADES)

_TIMEOUT_STATUSES = {"timeout"}


def _kill_group(proc: subprocess.Popen) -> None:
    try:
        os.killpg(os.getpgid(proc.pid), signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        try:
            proc.kill()
        except OSError:
            pass


def _environment(workdir: str) -> dict:
    return {
        "PATH": os.environ.get("PATH", "/usr/bin:/bin"),
        "HOME": workdir,
        "TMPDIR": workdir,
        "LANG": "C.UTF-8",
        "LC_ALL": "C.UTF-8",
        # Deterministic hashing (sets/dicts of strings) across grading runs.
        "PYTHONHASHSEED": "0",
    }


def _result(proc: subprocess.Popen, stderr_path: str, timed_out: bool, timeout: float,
            duration_ms: int) -> dict:
    if timed_out:
        return {
            "status": "timeout",
            "message": (
                f"Time limit exceeded ({timeout:g}s). Is there an infinite loop, "
                "or is the code waiting on something?"
            ),
            "stdout": "",
            "duration_ms": duration_ms,
        }

    stderr_tail = ""
    try:
        if os.path.exists(stderr_path) and os.path.getsize(stderr_path):
            with open(stderr_path, "rb") as fh:
                fh.seek(max(0, os.path.getsize(stderr_path) - 2000))
                stderr_tail = fh.read().decode("utf-8", "replace").strip()
    except OSError:
        pass

    if proc.returncode != 0 and proc.returncode is not None:
        code = proc.returncode
        if code < 0:
            detail = f"your code was killed by signal {-code}"
        else:
            detail = f"your code exited with code {code}"
        return {
            "status": "error",
            "message": f"The test runner stopped unexpectedly: {detail}.",
            "stdout": stderr_tail[-1000:],
            "duration_ms": duration_ms,
        }
    return {
        "status": "error",
        "message": "The test runner produced no verdict.",
        "stdout": stderr_tail[-1000:],
        "duration_ms": duration_ms,
    }


def run_test(code: str, test_code: str, timeout: float = DEFAULT_TIMEOUT) -> dict:
    """Run a single test case and return its verdict dict."""
    started = time.perf_counter()
    with tempfile.TemporaryDirectory(prefix="pyquest-") as workdir:
        env = _environment(workdir)
        stderr_path = os.path.join(workdir, "stderr.log")
        result_r, result_w = os.pipe()
        chunks: list[bytes] = []

        def drain() -> None:
            try:
                while True:
                    chunk = os.read(result_r, 65536)
                    if not chunk:
                        break
                    chunks.append(chunk)
            except OSError:
                pass

        reader = threading.Thread(target=drain, daemon=True)
        reader.start()

        stderr_file = open(stderr_path, "wb")
        try:
            proc = subprocess.Popen(
                [sys.executable, "-P", "-s", "-B", RUNNER, str(result_w)],
                stdin=subprocess.PIPE,
                stdout=subprocess.DEVNULL,
                stderr=stderr_file,
                cwd=workdir,
                env=env,
                pass_fds=(result_w,),
                start_new_session=True,
            )
        finally:
            os.close(result_w)
            stderr_file.close()

        payload = json.dumps({"code": code, "test_code": test_code}).encode("utf-8")
        timed_out = False
        try:
            proc.communicate(payload, timeout=timeout)
        except subprocess.TimeoutExpired:
            timed_out = True
            _kill_group(proc)
            try:
                proc.communicate(timeout=2)
            except subprocess.TimeoutExpired:
                proc.kill()
                try:
                    proc.wait(timeout=2)
                except subprocess.TimeoutExpired:
                    pass

        reader.join(timeout=2)
        try:
            os.close(result_r)
        except OSError:
            pass

        duration_ms = int((time.perf_counter() - started) * 1000)
        raw = b"".join(chunks)[:MAX_VERDICT_BYTES]
        if timed_out:
            return _result(proc, stderr_path, True, timeout, duration_ms)
        if not raw:
            return _result(proc, stderr_path, False, timeout, duration_ms)
        try:
            verdict = json.loads(raw.decode("utf-8", "replace"))
        except (ValueError, UnicodeDecodeError):
            return {
                "status": "error",
                "message": "The test runner produced an unreadable verdict.",
                "stdout": "",
                "duration_ms": duration_ms,
            }
        verdict.setdefault("status", "error")
        verdict.setdefault("message", "")
        verdict.setdefault("stdout", "")
        verdict["duration_ms"] = duration_ms
        return verdict


def _sanitize_message(status: str, message: str) -> str:
    if status in _TIMEOUT_STATUSES:
        return message
    if status == "failed":
        return "Hidden test failed. Double-check edge cases and the exact return value."
    if status == "error":
        # Keep the exception type, drop anything that could reveal the test.
        first = message.split(":", 1)[0].strip() or "error"
        return f"Hidden test crashed with {first}."
    return message


def grade_quest(quest: dict, code: str, timeout: float = DEFAULT_TIMEOUT,
                max_total: float = DEFAULT_MAX_TOTAL) -> dict:
    """Grade ``code`` against every test in ``quest``.

    Returns a public, JSON-friendly dict. Never raises for bad player code.
    """
    started = time.perf_counter()
    quest_id = quest.get("id", "?")
    tests = list(quest.get("tests", []))

    def aggregate(results: list[dict]) -> dict:
        passed_count = sum(1 for r in results if r["status"] == "passed")
        return {
            "quest_id": quest_id,
            "passed": bool(results) and passed_count == len(results),
            "total": len(results),
            "passed_count": passed_count,
            "results": results,
            "duration_ms": int((time.perf_counter() - started) * 1000),
        }

    if not isinstance(code, str) or not code.strip():
        return aggregate([]) | {
            "passed": False,
            "total": len(tests),
            "results": [
                {
                    "name": t.get("name", f"test {i + 1}"),
                    "hidden": bool(t.get("hidden")),
                    "status": "error",
                    "message": "Write some code first.",
                    "stdout": "",
                    "duration_ms": 0,
                }
                for i, t in enumerate(tests)
            ],
            "message": "empty submission",
        }
    if len(code) > MAX_CODE_CHARS:
        return aggregate([]) | {
            "passed": False,
            "total": len(tests),
            "results": [],
            "message": f"Submission is too long ({len(code)} > {MAX_CODE_CHARS} characters).",
        }
    try:
        compile(code, "<your code>", "exec")
    except SyntaxError as exc:
        line = f" (line {exc.lineno})" if exc.lineno else ""
        return aggregate([]) | {
            "passed": False,
            "total": len(tests),
            "results": [
                {
                    "name": t.get("name", f"test {i + 1}"),
                    "hidden": bool(t.get("hidden")),
                    "status": "error",
                    "message": f"SyntaxError: {exc.msg}{line}",
                    "stdout": "",
                    "duration_ms": 0,
                }
                for i, t in enumerate(tests)
            ],
            "message": "syntax error",
        }

    results: list[dict] = []
    deadline = started + max_total
    with _SEMAPHORE:
        for index, test in enumerate(tests):
            remaining = deadline - time.perf_counter()
            if remaining <= 0.05:
                results.append(
                    {
                        "name": test.get("name", f"test {index + 1}"),
                        "hidden": bool(test.get("hidden")),
                        "status": "timeout",
                        "message": "Overall grading time limit exceeded.",
                        "stdout": "",
                        "duration_ms": 0,
                    }
                )
                continue
            verdict = run_test(
                code, test.get("code", ""), timeout=min(timeout, remaining)
            )
            hidden = bool(test.get("hidden"))
            message = verdict.get("message", "")
            if hidden:
                message = _sanitize_message(verdict["status"], message)
            results.append(
                {
                    "name": test.get("name", f"test {index + 1}"),
                    "hidden": hidden,
                    "status": verdict["status"],
                    "message": message,
                    "stdout": verdict.get("stdout", ""),
                    "duration_ms": verdict.get("duration_ms", 0),
                }
            )
    return aggregate(results)
