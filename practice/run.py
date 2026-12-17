#!/usr/bin/env python3
"""One-command start for Python Quest.

    python3 run.py

Serves the game at http://127.0.0.1:8765 (or the next free port) and opens the
browser. No dependencies, no build step.
"""

from __future__ import annotations

import argparse
import sys
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from server.app import create_server  # noqa: E402
from server.content import Content, ContentError  # noqa: E402
from server.saves import SaveManager  # noqa: E402

BANNER = r"""
   ____        _   _                 ___                  _
  |  _ \ _   _| |_| |__   ___  _ __ / _ \ _   _  ___  ___| |_
  | |_) | | | | __| '_ \ / _ \| '_ \ | | | | | |/ _ \/ __| __|
  |  __/| |_| | |_| | | | (_) | | | | |_| | |_| |  __/\__ \ |_
  |_|    \__, |\__|_| |_|\___/|_| |_|\__\_\\__,_|\___||___/\__|
         |___/          a cozy RPG that teaches Python
"""


def parse_args(argv):
    parser = argparse.ArgumentParser(description="Start the Python Quest server.")
    parser.add_argument("--port", type=int, default=8765, help="port to bind (default 8765; 0 = random)")
    parser.add_argument("--host", default="127.0.0.1", help="interface to bind (default 127.0.0.1)")
    parser.add_argument("--content", type=Path, default=ROOT / "content", help="content directory")
    parser.add_argument("--saves", type=Path, default=ROOT / "saves", help="save directory")
    parser.add_argument("--no-browser", action="store_true", help="do not open a browser")
    parser.add_argument("--quiet", action="store_true", help="suppress request logging")
    return parser.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    print(BANNER)
    try:
        content = Content(args.content)
        content.validate()
    except ContentError as exc:
        print(f"Content error:\n{exc}", file=sys.stderr)
        return 1

    saves = SaveManager(args.saves)
    server = None
    port = args.port
    candidates = [port] if port == 0 else range(port, port + 50)
    for candidate in candidates:
        try:
            server = create_server(args.host, candidate, content, saves, quiet=args.quiet)
            break
        except OSError:
            continue
    if server is None:
        print(f"Could not find a free port starting at {args.port}.", file=sys.stderr)
        return 1

    actual_port = server.server_address[1]
    url = f"http://{args.host}:{actual_port}/"
    print(f"  {len(content.quests)} quests across {len(content.region_order)} regions are ready.")
    print(f"  ➜  Playing at {url}")
    print("  Press Ctrl+C to stop.\n")

    if not args.no_browser:
        threading.Timer(0.4, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Farewell, adventurer.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
