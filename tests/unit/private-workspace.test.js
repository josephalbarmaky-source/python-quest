import { expect, test } from "vitest";
import config from "../../vite.config.js";

test("the course dev server excludes private workspace and learner data", () => {
  for (const pattern of [
    "**/Recovery/**",
    "**/*saved-work*.json",
    "**/.trailcraft/**",
    "**/practice/saves/**",
  ]) {
    expect(config.server.fs?.deny ?? []).toContain(pattern);
  }
  expect(config.server.strictPort).toBe(true);
  expect(config.preview.strictPort).toBe(true);
});
