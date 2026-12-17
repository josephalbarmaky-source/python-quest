import { describe, expect, test } from "vitest";

import {
  getLevel,
  levels,
  validations,
} from "../../tests/fixtures/legacy/curriculum/v2/catalog.js";

describe("archived 100-level Trailcraft curriculum", () => {
  test("makes every staged v2 level available through the archived catalog", () => {
    expect(levels).toHaveLength(100);
    expect(validations).toHaveLength(100);
    expect(getLevel(89).title).toBe("Final Checkpoint: Quest Pack Tracker");
    expect(getLevel(100).title).toBe(
      "Final Checkpoint: Trail Report Automation",
    );
  });
});
