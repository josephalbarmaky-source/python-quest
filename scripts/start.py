"""Build the local course, serve it and the practice RPG, and stop them together."""
from __future__ import annotations

import argparse
import os
import signal
import socket
import subprocess
import sys
import tempfile
import threading
import time
import webbrowser
from contextlib import contextmanager
from http.client import HTTPConnection
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RPG = ROOT / "practice"
VITE = ROOT / "node_modules/vite/bin/vite.js"
HOST = "127.0.0.1"
COURSE_PORT = 14173
RPG_PORT = 8765

sys.path.insert(0, str(RPG))
from server.app import STATIC_ROOT, QuestRequestHandler, create_server
from server.content import Content, ContentError
from server.saves import SaveManager


class PairedHandler(QuestRequestHandler):
    """Enable the course link only in the launcher-owned practice server."""

    def _static(self, path):
        if path not in ("/", "/index.html", "/static/index.html"):
            return super()._static(path)
        page = (STATIC_ROOT / "index.html").read_bytes()
        page = page.replace(b'aria-label="Course" hidden', b'aria-label="Course"')
        page = page.replace(b'data-course-link', f'href="{self.server.course_url}"'.encode())
        self._send(200, page, "text/html; charset=utf-8")


def check_port(port):
    try:
        with socket.create_server((HOST, port)):
            pass
    except OSError as exc:
        raise RuntimeError(
            f"Port {port} is unavailable. Check for an open Trailcraft window. "
            "Use Control+C in that Terminal window to stop Trailcraft before restarting."
        ) from exc


@contextmanager
def vite(command, directory, practice_port, *options, count=None):
    # Run Vite directly so a wrapper cannot leave a preview child behind.
    env = dict(os.environ, VITE_TRAILCRAFT_PRACTICE_PORT=str(practice_port), NODE_ENV="production")
    if count is not None:
        env["VITE_TRAILCRAFT_QUESTS"] = str(count)
    env.pop("PYQUEST_SKIP_STATIC_COPY", None)
    args = ["node", VITE, command, "--outDir", directory, "--logLevel", "error", *options]
    child = subprocess.Popen(args, cwd=ROOT, env=env)
    try:
        yield child
    finally:
        if child.poll() is None:
            child.terminate()
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()


def wait_for_preview(child, directory, port):
    expected = (Path(directory) / "index.html").read_bytes()
    deadline = time.monotonic() + 15
    while child.poll() is None and time.monotonic() < deadline:
        connection = HTTPConnection(HOST, port, timeout=1)
        try:
            connection.request("GET", "/")
            response = connection.getresponse()
            if response.status == 200 and response.read() == expected:
                return
        except OSError:
            pass
        finally:
            connection.close()
        time.sleep(0.1)
    raise RuntimeError(f"Could not start the course on port {port}.")


def run(args):
    if not VITE.is_file():
        raise RuntimeError(f"Missing dependencies. Run npm ci in {ROOT} first.")
    if not (1 <= args.port <= 65535 and 1 <= args.practice_port <= 65535):
        raise RuntimeError("Choose port numbers from 1 to 65535.")
    if args.port == args.practice_port:
        raise RuntimeError("Choose two different ports for the course and the RPG.")
    course_url = f"http://{HOST}:{args.port}/"
    check_port(args.port)
    check_port(args.practice_port)
    content = Content(RPG / "content")
    content.validate()
    work = ROOT / "work"
    work.mkdir(exist_ok=True)
    # Keep the local-only link out of the normal dist/ build.
    with tempfile.TemporaryDirectory(dir=work, prefix="preview-") as directory:
        print("Building the latest Trailcraft course…", flush=True)
        with vite("build", directory, args.practice_port, count=len(content.quests)) as build:
            if build.wait() != 0:
                raise RuntimeError("The course build failed. See the messages above.")
        with create_server(HOST, args.practice_port, content, SaveManager(args.saves)) as server:
            server.RequestHandlerClass = PairedHandler
            server.course_url = course_url
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                with vite("preview", directory, args.practice_port, "--host", HOST, "--port",
                          str(args.port), "--strictPort") as preview:
                    wait_for_preview(preview, directory, args.port)
                    print(f"Trailcraft · Python Quest   {course_url}")
                    print(f"Practice · {len(content.quests)} quests   http://{HOST}:{args.practice_port}/")
                    if args.port != 4173:
                        print("Older saves stay on port 4173. Use Settings to export them there and import them here.")
                    print("Keep this window open. Press Control+C to stop both apps.", flush=True)
                    if not args.no_browser:
                        webbrowser.open(course_url)
                    if preview.wait() != 0:
                        raise RuntimeError("Course preview stopped unexpectedly.")
            finally:
                server.shutdown()
                thread.join()


def stop(signum, frame):
    raise KeyboardInterrupt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=COURSE_PORT,
                        help="course port (default 14173, use 4173 for older browser saves if free)")
    parser.add_argument("--practice-port", type=int, default=RPG_PORT,
                        help="practice RPG port (default 8765)")
    parser.add_argument("--no-browser", action="store_true", help="print links without opening a tab")
    parser.add_argument("--saves", type=Path, default=RPG / "saves", help="practice save directory")
    args = parser.parse_args()
    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGHUP, stop)
    try:
        run(args)
    except KeyboardInterrupt:
        print("\nTrailcraft stopped.")
    except (OSError, RuntimeError, ContentError) as exc:
        print(f"Trailcraft could not start. {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
