import { describe, expect, test } from "vitest";

import { getLevel, levels, validations } from "../../src/curriculum/index.js";

describe("live 100-level Trailcraft curriculum", () => {
  test("makes every staged v2 level available through the live catalog", () => {
    expect(levels).toHaveLength(100);
    expect(validations).toHaveLength(100);
    expect(getLevel(89).title).toBe("Final Checkpoint: Quest Pack Tracker");
    expect(getLevel(100).title).toBe(
      "Final Checkpoint: Trail Report Automation",
    );
  });
});
