#!/usr/bin/env bash
# Run the full local test suite with CPU-friendly sequential execution.
# The shared laptop rule: at most 3 test commands at once, always time-limited.
set -euo pipefail
cd "$(dirname "$0")/.."

LIMIT="${LIMIT:-600}"
run() {
  perl -e 'alarm shift; exec @ARGV' "$LIMIT" "$@"
}

echo "== Python test suite =="
run python3 -m unittest discover -s tests -t . "$@"

echo "== JavaScript test suite =="
run node --test --test-concurrency=2 tests/js/*.test.mjs

if [[ "${CONTENT_GATE:-0}" == "1" ]]; then
  echo "== Content gate =="
  run python3 tools/validate_content.py --jobs 2 --timeout 3
fi

if [[ "${FINAL_GATE:-0}" == "1" ]]; then
  echo "== Final content gate (all 400 quests, complete regions) =="
  run python3 tools/validate_content.py --jobs 2 --timeout 3 --require-total 400 --warnings-as-errors
fi

echo "All suites finished."
