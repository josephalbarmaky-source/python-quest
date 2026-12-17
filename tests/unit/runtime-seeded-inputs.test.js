/* @vitest-environment jsdom */
import { expect, test } from "vitest";
import { getLevel } from "../../src/curriculum/index.js";
import { renderLesson } from "../../src/ui/lesson-view.js";

test.each(["learn", "practice", "task"])(
  "%s displays virtual file input as literal text",
  (stage) => {
    const level = structuredClone(getLevel("files/read"));
    const contents =
      '<img src=x onerror="alert(1)">\n<script>steal()</script>\nsecond row\n';
    const seedFiles = { "sample.txt": contents };
    if (stage === "learn") level.lesson.example.seedFiles = seedFiles;
    else if (stage === "practice") level.practice.example.seedFiles = seedFiles;
    else level.challenge.samples[0].seedFiles = seedFiles;
    const host = document.createElement("div");
    renderLesson(host, level, { stage });
    expect(host.textContent).toContain("Starting file: sample.txt");
    expect(
      [...host.querySelectorAll("pre")].some(
        (pre) => pre.textContent === contents,
      ),
    ).toBe(true);
    expect(host.querySelector("img,script")).toBeNull();
  },
);

test("the assessed file-read task exposes the actual seeded source text", () => {
  const host = document.createElement("div");
  renderLesson(host, getLevel("files/read"), { stage: "task" });
  expect(host.textContent).toContain("Starting file: note.txt");
  expect(
    [...host.querySelectorAll("pre")].some(
      (pre) => pre.textContent === "Check water\nCheck map\n",
    ),
  ).toBe(true);
});
