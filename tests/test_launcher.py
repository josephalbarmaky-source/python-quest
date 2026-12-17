"""Run with python3 tests/test_launcher.py using temporary local ports."""
import errno
import json
import socket
import subprocess
import tempfile
import time
import unittest
from contextlib import nullcontext
from http.client import HTTPConnection
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COMMAND = ROOT / "Start Trailcraft.command"
HOST = "127.0.0.1"


def fetch(port, path="/"):
    conn = HTTPConnection(HOST, port, timeout=1)
    try:
        conn.request("GET", path)
        response = conn.getresponse()
        return response.headers, response.read()
    finally:
        conn.close()


class LauncherTest(unittest.TestCase):
    def setUp(self):
        self.assertTrue(COMMAND.is_file(), "Missing double-click launcher")
        with socket.create_server((HOST, 0)) as first, socket.create_server((HOST, 0)) as second:
            self.course = first.getsockname()[1]
            self.practice = second.getsockname()[1]
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.cwd = Path(tmp.name)
        self.args = [COMMAND, "--no-browser", "--saves", self.cwd / "saves",
                     "--port", str(self.course), "--practice-port", str(self.practice)]

    def test_occupied_ports_never_fall_forward(self):
        for port in (self.course, self.practice):
            with self.subTest(port=port), socket.create_server((HOST, port)) as socket_owner:
                result = subprocess.run(self.args, cwd=self.cwd, capture_output=True,
                                        text=True, timeout=12)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn(f"Port {port} is unavailable", result.stderr)
                with socket.create_connection((HOST, port), timeout=1):
                    socket_owner.accept()[0].close()

    def test_default_course_uses_dedicated_port(self):
        try:
            occupied = socket.create_server((HOST, 14173))
        except OSError as exc:
            if exc.errno != errno.EADDRINUSE:
                raise
            occupied = nullcontext()  # Already occupied by an existing app.
        with occupied:
            result = subprocess.run([COMMAND, "--no-browser", "--saves", self.cwd / "saves"],
                                    cwd=self.cwd, text=True, capture_output=True, timeout=12)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("Port 14173 is unavailable", result.stderr)

    def test_starts_both_and_releases_ports_on_termination(self):
        with subprocess.Popen(self.args, cwd=self.cwd) as proc:
            try:
                deadline = time.monotonic() + 30
                while time.monotonic() < deadline:
                    self.assertIsNone(proc.poll(), "Launcher stopped before readiness")
                    try:
                        headers, body = fetch(self.course)
                        break
                    except OSError:
                        time.sleep(0.1)
                else:
                    self.fail("Course was never ready")
                self.assertIn(b"<title>Trailcraft</title>", body)
                self.assertIn("wasm-unsafe-eval", headers["Content-Security-Policy"])
                self.assertEqual(headers["Cross-Origin-Embedder-Policy"], "require-corp")
                self.assertEqual(json.loads(fetch(self.practice, "/api/health")[1])["quests"], 320)
                page = fetch(self.practice)[1]
                self.assertIn(f'href="http://127.0.0.1:{self.course}/"'.encode(), page)
                self.assertNotIn(b'aria-label="Course" hidden', page)
            finally:
                proc.terminate()
                proc.wait(timeout=8)
        for port in (self.course, self.practice):
            with socket.create_server((HOST, port)):
                pass


if __name__ == "__main__":
    unittest.main()
