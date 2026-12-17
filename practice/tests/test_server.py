"""Integration tests for the HTTP server over a real socket."""

import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from server.app import create_server
from server.content import Content
from server.saves import SaveManager

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"


class ServerIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.content = Content(CONTENT)
        cls.saves = SaveManager(Path(cls.tmp.name) / "saves")
        cls.server = create_server("127.0.0.1", 0, cls.content, cls.saves, quiet=True)
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=5)
        cls.tmp.cleanup()

    # ------------------------------------------------------------------ helper
    def setUp(self):
        for slot in range(1, self.saves.slots + 1):
            self.saves.reset(slot)

    def request(self, method, path, body=None, raw=None, headers=None):
        url = f"http://127.0.0.1:{self.port}{path}"
        data = raw
        if data is None and body is not None:
            data = json.dumps(body).encode("utf-8")
        request = urllib.request.Request(
            url, data=data, method=method, headers=headers or {"Content-Type": "application/json"}
        )
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                return response.status, response.headers, response.read()
        except urllib.error.HTTPError as exc:
            return exc.code, exc.headers, exc.read()

    def json_request(self, method, path, body=None):
        status, headers, payload = self.request(method, path, body=body)
        self.assertEqual(headers.get_content_type(), "application/json")
        return status, json.loads(payload)

    # -------------------------------------------------------------------- tests
    def test_health(self):
        status, payload = self.json_request("GET", "/api/health")
        self.assertEqual(status, 200)
        self.assertTrue(payload["ok"])
        self.assertEqual(payload["quests"], len(self.content.quests))

    def test_world(self):
        status, payload = self.json_request("GET", "/api/world")
        self.assertEqual(status, 200)
        self.assertEqual(payload["title"], "Python Quest")
        self.assertEqual(len(payload["regions"]), 6)

    def test_public_quest(self):
        status, payload = self.json_request("GET", "/api/quests/vv-001")
        self.assertEqual(status, 200)
        self.assertEqual(payload["id"], "vv-001")
        self.assertNotIn("solution", payload)
        self.assertTrue(payload["tests"])

    def test_unknown_quest(self):
        status, payload = self.json_request("GET", "/api/quests/zz-999")
        self.assertEqual(status, 404)
        self.assertIn("error", payload)

    def test_index_and_static(self):
        status, headers, payload = self.request("GET", "/")
        self.assertEqual(status, 200)
        self.assertEqual(headers.get_content_type(), "text/html")
        self.assertIn(b"<html", payload.lower())

    def test_missing_static(self):
        status, _, _ = self.request("GET", "/static/nope.css")
        self.assertEqual(status, 404)

    def test_static_content_types(self):
        status, headers, _ = self.request("GET", "/static/css/style.css")
        self.assertEqual(status, 200)
        self.assertEqual(headers.get_content_type(), "text/css")
        status, headers, _ = self.request("GET", "/static/js/app.js")
        self.assertEqual(status, 200)
        self.assertEqual(headers.get_content_type(), "text/javascript")

    def test_body_too_large(self):
        status, _, payload = self.request(
            "POST",
            "/api/grade",
            raw=b'{"quest_id": "vv-001"}' + b" " * 1_000_001,
            headers={"Content-Type": "application/json"},
        )
        self.assertEqual(status, 413)
        self.assertIn("error", json.loads(payload))

    def test_static_traversal_is_blocked(self):
        status, _, _ = self.request("GET", "/static/%2e%2e/app.py")
        self.assertEqual(status, 404)

    def test_save_lifecycle(self):
        status, payload = self.json_request("GET", "/api/saves")
        self.assertEqual(status, 200)
        self.assertEqual(payload["slots_total"], 3)

        status, payload = self.json_request("POST", "/api/saves/1", {"name": "Ada"})
        self.assertEqual(status, 201)
        self.assertEqual(payload["save"]["player"]["name"], "Ada")

        status, payload = self.json_request("POST", "/api/saves/1", {"name": "Grace"})
        self.assertEqual(status, 409)

        status, payload = self.json_request("GET", "/api/saves/1")
        self.assertEqual(status, 200)
        self.assertEqual(payload["save"]["player"]["name"], "Ada")

        status, payload = self.json_request("GET", "/api/saves/2")
        self.assertEqual(status, 404)

        status, payload = self.json_request("DELETE", "/api/saves/1")
        self.assertEqual(status, 200)
        self.assertTrue(payload["reset"])
        status, _ = self.json_request("GET", "/api/saves/1")
        self.assertEqual(status, 404)

    def test_invalid_slot(self):
        for path in ("/api/saves/0", "/api/saves/9", "/api/saves/abc"):
            status, payload = self.json_request("GET", path)
            self.assertEqual(status, 400, path)
            self.assertIn("error", payload)

    def test_grade_without_save(self):
        quest = self.content.get_quest("vv-001")
        status, payload = self.json_request(
            "POST", "/api/grade", {"quest_id": "vv-001", "code": quest["solution"]}
        )
        self.assertEqual(status, 200)
        self.assertTrue(payload["passed"])
        self.assertNotIn("save", payload)
        self.assertNotIn("rewards", payload)

    def test_grade_with_slot_awards_once(self):
        self.saves.create(2, "Grace")
        quest = self.content.get_quest("vv-001")
        status, payload = self.json_request(
            "POST",
            "/api/grade",
            {"quest_id": "vv-001", "code": quest["solution"], "slot": 2, "hints_used": 0},
        )
        self.assertEqual(status, 200)
        self.assertTrue(payload["passed"])
        self.assertTrue(payload["rewards"]["applied"])
        self.assertEqual(payload["save"]["xp"], quest["xp"])
        self.assertIn("first_steps", payload["save"]["achievements"])

        status, payload = self.json_request(
            "POST",
            "/api/grade",
            {"quest_id": "vv-001", "code": quest["solution"], "slot": 2},
        )
        self.assertTrue(payload["rewards"]["replay"])
        self.assertEqual(payload["save"]["xp"], quest["xp"])

    def test_grade_failure_records_attempt(self):
        self.saves.create(3, "Tester")
        status, payload = self.json_request(
            "POST",
            "/api/grade",
            {"quest_id": "vv-001", "code": "print('nope')", "slot": 3},
        )
        self.assertEqual(status, 200)
        self.assertFalse(payload["passed"])
        self.assertFalse(payload["rewards"]["applied"])
        self.assertEqual(payload["save"]["attempts"]["vv-001"], 1)
        self.assertEqual(payload["save"]["xp"], 0)

    def test_grade_unknown_quest(self):
        status, payload = self.json_request(
            "POST", "/api/grade", {"quest_id": "zz-999", "code": "x = 1"}
        )
        self.assertEqual(status, 404)

    def test_grade_requires_code(self):
        status, payload = self.json_request("POST", "/api/grade", {"quest_id": "vv-001"})
        self.assertEqual(status, 400)
        self.assertIn("code", payload["error"])

    def test_invalid_json_body(self):
        status, _, payload = self.request(
            "POST", "/api/grade", raw=b"{not json", headers={"Content-Type": "application/json"}
        )
        self.assertEqual(status, 400)
        self.assertIn("error", json.loads(payload))

    def test_unknown_api_route(self):
        status, payload = self.json_request("GET", "/api/nope")
        self.assertEqual(status, 404)

    def test_head_request_has_no_body(self):
        status, headers, payload = self.request("HEAD", "/")
        self.assertEqual(status, 200)
        self.assertEqual(payload, b"")
        self.assertGreater(int(headers["Content-Length"]), 0)

    def test_save_can_be_overwritten(self):
        self.saves.create(1, "Ada")
        status, payload = self.json_request(
            "POST", "/api/saves/1", {"name": "Grace", "overwrite": True}
        )
        self.assertEqual(status, 201)
        self.assertEqual(payload["save"]["player"]["name"], "Grace")

    def test_hints_used_are_recorded(self):
        self.saves.create(1, "Ada")
        quest = self.content.get_quest("vv-001")
        status, payload = self.json_request(
            "POST",
            "/api/grade",
            {"quest_id": "vv-001", "code": quest["solution"], "slot": 1, "hints_used": 2},
        )
        self.assertEqual(status, 200)
        self.assertEqual(payload["save"]["stats"]["hints_used"], 2)

    def test_concurrent_grades_do_not_lose_attempts(self):
        self.saves.create(1, "Ada")
        quest = self.content.get_quest("vv-001")
        payload = {"quest_id": "vv-001", "code": quest["solution"], "slot": 1}
        with ThreadPoolExecutor(max_workers=2) as pool:
            futures = [pool.submit(self.json_request, "POST", "/api/grade", payload) for _ in range(2)]
            statuses = [future.result()[0] for future in futures]
        self.assertEqual(statuses, [200, 200])
        save = self.saves.load(1)
        self.assertEqual(save["attempts"]["vv-001"], 2)
        self.assertEqual(save["xp"], quest["xp"], "XP must be awarded exactly once")


if __name__ == "__main__":
    unittest.main()
