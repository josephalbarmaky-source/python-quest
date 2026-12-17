"""Child-process entry point for the quest grader.

This module is never imported by the server: it is executed as a standalone
script inside a hardened subprocess::

    python3 -P -s -B runner.py <result-fd>

The job (player code + one test case) arrives as JSON on stdin. The verdict is
written as JSON to a dedicated result pipe (fd 3 supplied by the parent), never
to stdout/stderr, so the player's own output can never spoof the verdict.

Keep this file dependency-free and standalone.
"""

import builtins
import contextlib
import io
import json
import os
import sys
import time
import traceback

MAX_CAPTURE = 8000
MAX_MESSAGE = 2000
MAX_VERDICT = 60000


def _apply_limits():
    """Cap CPU, memory, file size, fds and core dumps for the whole subtree.

    The hard limits equal the soft limits, so player code cannot raise them
    back. The parent's wall-clock timeout is shorter than the CPU limit, so
    runaway loops are reported as timeouts rather than signals.
    """
    try:
        import resource
    except ImportError:  # pragma: no cover - not on this platform
        return

    def limit(kind, soft, hard=None):
        try:
            hard = soft if hard is None else hard
            current_soft, current_hard = resource.getrlimit(kind)
            if current_hard != resource.RLIM_INFINITY:
                hard = min(hard, current_hard)
                soft = min(soft, hard)
            resource.setrlimit(kind, (soft, hard))
        except (ValueError, OSError):
            pass

    if hasattr(resource, "RLIMIT_CPU"):
        limit(resource.RLIMIT_CPU, 5, 6)
    if hasattr(resource, "RLIMIT_AS"):
        limit(resource.RLIMIT_AS, 256 * 1024 * 1024)
    if hasattr(resource, "RLIMIT_FSIZE"):
        limit(resource.RLIMIT_FSIZE, 1024 * 1024)
    if hasattr(resource, "RLIMIT_NOFILE"):
        limit(resource.RLIMIT_NOFILE, 32)
    if hasattr(resource, "RLIMIT_CORE"):
        limit(resource.RLIMIT_CORE, 0)


def _truncate(text, limit):
    text = str(text)
    if len(text) <= limit:
        return text
    return text[:limit] + f"\n... [{len(text) - limit} characters truncated]"


def _describe_exception(exc):
    """A short, kind message that points at the player's own line if possible."""
    line = None
    tb = exc.__traceback__
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == "<your code>":
            line = tb.tb_lineno
        tb = tb.tb_next
    message = str(exc)
    if len(message) > MAX_MESSAGE:
        message = message[:MAX_MESSAGE] + "..."
    if type(exc).__name__ == "AssertionError" and not message:
        message = "assertion failed"
    where = f" (line {line})" if line else ""
    return f"{type(exc).__name__}: {message}{where}"


def _make_helpers(player_output):
    """The tiny test API available to quest test code."""

    def eq(actual, expected, message=None):
        if actual != expected:
            raise AssertionError(
                message or f"expected {expected!r}, got {actual!r}"
            )

    def ne(actual, unexpected, message=None):
        if actual == unexpected:
            raise AssertionError(
                message or f"expected a value different from {unexpected!r}"
            )

    def check(condition, message="check failed"):
        if not condition:
            raise AssertionError(message)

    def approx(actual, expected, tolerance=1e-9, message=None):
        try:
            close = abs(actual - expected) <= tolerance
        except TypeError:
            close = actual == expected
        if not close:
            raise AssertionError(
                message or f"expected approximately {expected!r}, got {actual!r}"
            )

    def contains(haystack, needle, message=None):
        if needle not in haystack:
            raise AssertionError(
                message or f"expected {needle!r} to appear in {haystack!r}"
            )

    def raises(exc_type, fn, *args, **kwargs):
        try:
            fn(*args, **kwargs)
        except exc_type as exc:
            return exc
        except BaseException as exc:  # noqa: BLE001 - report what happened instead
            raise AssertionError(
                f"expected {exc_type.__name__}, got {type(exc).__name__}: {exc}"
            ) from None
        raise AssertionError(f"expected {exc_type.__name__}, nothing was raised")

    @contextlib.contextmanager
    def fake_input(*values):
        """Temporarily replace input() with a scripted list of answers."""
        answers = iter(values)
        original = builtins.input

        def scripted(prompt=""):
            try:
                return next(answers)
            except StopIteration:
                raise EOFError("no more scripted input") from None

        builtins.input = scripted
        try:
            yield
        finally:
            builtins.input = original

    return {
        "captured": player_output,
        "eq": eq,
        "ne": ne,
        "check": check,
        "approx": approx,
        "contains": contains,
        "raises": raises,
        "fake_input": fake_input,
    }


def _verdict(status, message="", output="", duration_ms=0):
    return {
        "status": status,
        "message": _truncate(message, MAX_MESSAGE),
        "stdout": _truncate(output, MAX_CAPTURE),
        "duration_ms": duration_ms,
    }


def run_job(job):
    player_code = job.get("code", "")
    test_code = job.get("test_code", "")
    started = time.perf_counter()

    try:
        compiled_player = compile(player_code, "<your code>", "exec")
    except SyntaxError as exc:
        line = f" (line {exc.lineno})" if exc.lineno else ""
        return _verdict("error", f"SyntaxError: {exc.msg}{line}", "", _elapsed(started))

    try:
        compiled_test = compile(test_code, "<test>", "exec")
    except SyntaxError as exc:
        return _verdict(
            "error",
            f"Quest test is broken: SyntaxError: {exc.msg} (line {exc.lineno})",
            "",
            _elapsed(started),
        )

    captured = io.StringIO()
    player_output = ""
    namespace = {"__name__": "__main__", "__builtins__": builtins}
    try:
        with contextlib.redirect_stdout(captured):
            try:
                exec(compiled_player, namespace)
            finally:
                # Snapshot the player's output before any test code runs so a
                # chatty test can never be blamed on (or leaked into) it.
                player_output = captured.getvalue()
            namespace.update(_make_helpers(player_output))
            exec(compiled_test, namespace)
    except AssertionError as exc:
        return _verdict(
            "failed", str(exc) or "assertion failed", player_output, _elapsed(started)
        )
    except BaseException as exc:  # noqa: BLE001 - SystemExit, MemoryError, ...
        return _verdict("error", _describe_exception(exc), player_output, _elapsed(started))
    return _verdict("passed", "", player_output, _elapsed(started))


def _elapsed(started):
    return int((time.perf_counter() - started) * 1000)


def main():
    # The parent tells us which inherited fd carries the verdict. Take
    # ownership of it, then make the plumbing invisible to the player's code.
    result_fd = int(sys.argv[1])
    job = json.load(sys.stdin)
    saved_fd = os.dup(result_fd)
    os.close(result_fd)
    _apply_limits()
    sys.argv[:] = ["quest"]
    verdict = run_job(job)
    payload = json.dumps(verdict).encode("utf-8")[:MAX_VERDICT]
    with os.fdopen(saved_fd, "wb") as result:
        result.write(payload)


if __name__ == "__main__":
    main()
