import { describe, expect, test } from "vitest";

import { getLevel, levels, validations } from "../../src/curriculum/index.js";

describe("live 89-level curriculum", () => {
  test("makes every staged v2 level available through the live catalog", () => {
    expect(levels).toHaveLength(89);
    expect(validations).toHaveLength(89);
    expect(getLevel(89).title).toBe("Final Checkpoint: Quest Pack Tracker");
  });
});
