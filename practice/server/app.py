"""The Python Quest HTTP server: static frontend + JSON API.

Runs on 127.0.0.1 with the standard library only. The grade endpoint is the
only place progression is ever awarded: the server grades the submitted code
itself and then applies the reward to the requested save slot.
"""

from __future__ import annotations

import json
import mimetypes
import sys
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from . import grader, progression
from .content import Content, ContentError
from .saves import InvalidSlot, SaveError, SaveExists, SaveManager, SaveNotFound

MAX_BODY_BYTES = 1_000_000
STATIC_ROOT = (Path(__file__).parent / "static").resolve()

MIME_OVERRIDES = {
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".md": "text/markdown; charset=utf-8",
}


class QuestHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

    def __init__(self, address, content: Content, saves: SaveManager, quiet: bool = True):
        super().__init__(address, QuestRequestHandler)
        self.content = content
        self.saves = saves
        self.world_index = content.world_index()
        self.quiet = quiet


class QuestRequestHandler(BaseHTTPRequestHandler):
    server: QuestHTTPServer
    protocol_version = "HTTP/1.1"
    MAX_DISCARD_BYTES = 8 * 1024 * 1024

    # ------------------------------------------------------------------ logging
    def log_message(self, fmt, *args):  # noqa: A003 - stdlib signature
        if not getattr(self.server, "quiet", True):
            sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    # ------------------------------------------------------------------ helpers
    def _send(self, status: int, body: bytes, content_type: str,
              extra: dict | None = None) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-store")
        for key, value in (extra or {}).items():
            self.send_header(key, value)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self._send(status, body, "application/json; charset=utf-8")

    def _error(self, status: int, message: str) -> None:
        self._json(status, {"error": message, "status": status})

    def _discard_body(self, length: int) -> None:
        """Drain a rejected body so the client reads our 413 instead of a broken pipe."""
        remaining = min(length, self.MAX_DISCARD_BYTES)
        while remaining > 0:
            chunk = self.rfile.read(min(remaining, 65536))
            if not chunk:
                break
            remaining -= len(chunk)
        if length > self.MAX_DISCARD_BYTES:
            self.close_connection = True

    def _read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            self._error(400, "invalid Content-Length")
            return None
        if length < 0:
            self._error(400, "invalid Content-Length")
            return None
        if length > MAX_BODY_BYTES:
            self._discard_body(length)
            self._error(413, "request body too large")
            return None
        raw = self.rfile.read(length) if length else b""
        if not raw:
            return {}
        try:
            parsed = json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._error(400, "body must be valid JSON")
            return None
        if not isinstance(parsed, dict):
            self._error(400, "body must be a JSON object")
            return None
        return parsed

    def _slot(self, segment: str) -> int | None:
        try:
            slot = int(segment)
        except (TypeError, ValueError):
            self._error(400, "save slot must be an integer")
            return None
        try:
            # Validate range without touching disk.
            if not 1 <= slot <= self.server.saves.slots:
                raise InvalidSlot(f"slot must be an integer 1..{self.server.saves.slots}")
        except InvalidSlot as exc:
            self._error(400, str(exc))
            return None
        return slot

    # ------------------------------------------------------------------ routing
    def do_GET(self):  # noqa: N802 - stdlib naming
        self._dispatch("GET")

    def do_HEAD(self):  # noqa: N802
        self._dispatch("GET")

    def do_POST(self):  # noqa: N802
        self._dispatch("POST")

    def do_DELETE(self):  # noqa: N802
        self._dispatch("DELETE")

    def _dispatch(self, method: str) -> None:
        parsed = urlparse(self.path)
        path = parsed.path
        try:
            if path.startswith("/api/"):
                self._api(method, path)
            elif method == "GET":
                self._static(path)
            else:
                self._error(405, "method not allowed")
        except (SaveError, InvalidSlot) as exc:
            self._error(400, str(exc))
        except BrokenPipeError:
            pass
        except Exception:  # noqa: BLE001 - never crash the server thread silently
            traceback.print_exc(file=sys.stderr)
            self._error(500, "internal server error")

    # --------------------------------------------------------------------- API
    def _api(self, method: str, path: str) -> None:
        parts = [part for part in path.strip("/").split("/") if part]
        if parts[:1] != ["api"]:
            self._error(404, "not found")
            return
        parts = parts[1:]

        if parts == ["health"] and method == "GET":
            self._json(200, {"ok": True, "quests": len(self.server.content.quests)})
            return

        if parts == ["world"] and method == "GET":
            self._json(200, self.server.content.public_world())
            return

        if len(parts) == 2 and parts[0] == "quests" and method == "GET":
            quest = self.server.content.public_quest(parts[1])
            if quest is None:
                self._error(404, f"unknown quest {parts[1]!r}")
            else:
                self._json(200, quest)
            return

        if parts == ["grade"] and method == "POST":
            self._grade()
            return

        if parts == ["saves"] and method == "GET":
            slots = self.server.saves.list_slots(self.server.world_index)
            self._json(200, {"slots": slots, "slots_total": self.server.saves.slots})
            return

        if len(parts) == 2 and parts[0] == "saves":
            slot = self._slot(parts[1])
            if slot is None:
                return
            if method == "GET":
                save = self.server.saves.load(slot)
                if save is None:
                    self._error(404, f"save slot {slot} is empty")
                else:
                    self._json(
                        200,
                        {
                            "slot": slot,
                            "save": save,
                            "summary": progression.save_summary(
                                save, self.server.world_index
                            ),
                        },
                    )
            elif method == "POST":
                body = self._read_json()
                if body is None:
                    return
                name = body.get("name", "Adventurer")
                overwrite = bool(body.get("overwrite", False))
                try:
                    save = self.server.saves.create(slot, name, overwrite=overwrite)
                except SaveExists:
                    self._error(409, f"save slot {slot} already exists")
                    return
                except ValueError as exc:
                    self._error(400, str(exc))
                    return
                self._json(
                    201,
                    {
                        "slot": slot,
                        "save": save,
                        "summary": progression.save_summary(
                            save, self.server.world_index
                        ),
                    },
                )
            elif method == "DELETE":
                removed = self.server.saves.reset(slot)
                if not removed:
                    self._error(404, f"save slot {slot} is empty")
                else:
                    self._json(200, {"slot": slot, "reset": True})
            else:
                self._error(405, "method not allowed")
            return

        self._error(404, "not found")

    def _grade(self) -> None:
        body = self._read_json()
        if body is None:
            return
        quest_id = body.get("quest_id")
        code = body.get("code")
        if not isinstance(quest_id, str) or not quest_id:
            self._error(400, "quest_id is required")
            return
        if not isinstance(code, str):
            self._error(400, "code is required")
            return
        quest = self.server.content.get_quest(quest_id)
        if quest is None:
            self._error(404, f"unknown quest {quest_id!r}")
            return

        slot = body.get("slot")
        if slot is not None and (isinstance(slot, bool) or not isinstance(slot, int)):
            self._error(400, "slot must be an integer")
            return
        hints_used = body.get("hints_used", 0)
        if isinstance(hints_used, bool) or not isinstance(hints_used, int):
            hints_used = 0
        hints_used = max(0, min(hints_used, 100))

        if slot is None:
            result = grader.grade_quest(quest, code)
            self._json(200, dict(result))
            return

        try:
            with self.server.saves.transaction(slot):
                save = self.server.saves.require(slot)
                result = grader.grade_quest(quest, code)
                rewards = progression.apply_completion(
                    save,
                    quest,
                    result,
                    self.server.world_index,
                    hints_used=hints_used,
                )
                self.server.saves.update(slot, save)
        except SaveNotFound as exc:
            self._error(404, str(exc))
            return

        response = dict(result)
        response["rewards"] = rewards
        response["save"] = save
        response["save_summary"] = progression.save_summary(
            save, self.server.world_index
        )
        self._json(200, response)

    # ------------------------------------------------------------------ static
    def _static(self, path: str) -> None:
        if path in ("/", "/index.html"):
            target = STATIC_ROOT / "index.html"
        elif path.startswith("/static/"):
            relative = path[len("/static/"):]
            target = (STATIC_ROOT / relative).resolve()
            if not target.is_relative_to(STATIC_ROOT):
                self._error(404, "not found")
                return
        else:
            self._error(404, "not found")
            return
        if not target.is_file():
            self._error(404, "not found")
            return
        try:
            body = target.read_bytes()
        except OSError:
            self._error(404, "not found")
            return
        suffix = target.suffix.lower()
        content_type = MIME_OVERRIDES.get(suffix) or mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        self._send(200, body, content_type)


def create_server(host: str, port: int, content: Content, saves: SaveManager,
                  quiet: bool = True) -> QuestHTTPServer:
    return QuestHTTPServer((host, port), content, saves, quiet=quiet)
