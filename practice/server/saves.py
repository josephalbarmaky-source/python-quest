"""JSON save slots on disk, written atomically.

Saves are deliberately plain JSON: easy to inspect, easy to back up, easy to
test. Progression is only ever applied by the server after it graded a
submission itself, so a save file is a record, not an authority.
"""

from __future__ import annotations

import contextlib
import json
import os
import threading
from pathlib import Path

from . import progression

MAX_SAVE_BYTES = 2 * 1024 * 1024


class SaveError(Exception):
    pass


class InvalidSlot(SaveError):
    pass


class SaveNotFound(SaveError):
    pass


class SaveExists(SaveError):
    pass


class SaveManager:
    def __init__(self, directory: str | Path, slots: int = 3):
        self.directory = Path(directory)
        self.slots = slots
        self._lock = threading.Lock()
        self._slot_locks = {slot: threading.Lock() for slot in range(1, slots + 1)}
        self.directory.mkdir(parents=True, exist_ok=True)

    @contextlib.contextmanager
    def transaction(self, slot: int):
        """Serialize a read-modify-write on one slot (e.g. grading + rewards)."""
        self._path(slot)  # validate slot before touching the lock table
        with self._slot_locks[slot]:
            yield

    # ------------------------------------------------------------------ paths
    def _path(self, slot: int) -> Path:
        if isinstance(slot, bool) or not isinstance(slot, int) or not 1 <= slot <= self.slots:
            raise InvalidSlot(f"slot must be an integer 1..{self.slots}")
        return self.directory / f"slot-{slot}.json"

    def exists(self, slot: int) -> bool:
        return self._path(slot).exists()

    # ------------------------------------------------------------------- read
    def load(self, slot: int) -> dict | None:
        path = self._path(slot)
        with self._lock:
            if not path.exists():
                return None
            if path.stat().st_size > MAX_SAVE_BYTES:
                raise SaveError(f"save slot {slot} is too large")
            try:
                with open(path, encoding="utf-8") as fh:
                    raw = json.load(fh)
            except json.JSONDecodeError as exc:
                raise SaveError(f"save slot {slot} is corrupted: {exc}") from exc
        return progression.normalize_save(raw)

    def require(self, slot: int) -> dict:
        save = self.load(slot)
        if save is None:
            raise SaveNotFound(f"save slot {slot} is empty")
        return save

    def list_slots(self, world: dict) -> list[dict]:
        slots = []
        for slot in range(1, self.slots + 1):
            try:
                save = self.load(slot)
            except SaveError:
                slots.append({"slot": slot, "exists": True, "corrupted": True})
                continue
            if save is None:
                slots.append({"slot": slot, "exists": False})
            else:
                slots.append(
                    {
                        "slot": slot,
                        "exists": True,
                        "summary": progression.save_summary(save, world),
                    }
                )
        return slots

    # ------------------------------------------------------------------ write
    def create(self, slot: int, name: str = "Adventurer", overwrite: bool = False) -> dict:
        path = self._path(slot)
        with self._lock:
            if path.exists() and not overwrite:
                raise SaveExists(f"save slot {slot} already exists")
            save = progression.new_save(name)
            self._write_locked(path, save)
            return save

    def update(self, slot: int, save: dict) -> dict:
        path = self._path(slot)
        with self._lock:
            if not path.exists():
                raise SaveNotFound(f"save slot {slot} is empty")
            save = progression.normalize_save(save)
            self._write_locked(path, save)
            return save

    def reset(self, slot: int) -> bool:
        path = self._path(slot)
        with self._lock:
            if not path.exists():
                return False
            path.unlink()
            return True

    def _write_locked(self, path: Path, save: dict) -> None:
        payload = json.dumps(save, indent=2, sort_keys=True).encode("utf-8")
        if len(payload) > MAX_SAVE_BYTES:
            raise SaveError("save is too large")
        temp = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
        try:
            with open(temp, "wb") as fh:
                fh.write(payload)
                fh.flush()
                os.fsync(fh.fileno())
            os.replace(temp, path)
        finally:
            if temp.exists():
                temp.unlink(missing_ok=True)
