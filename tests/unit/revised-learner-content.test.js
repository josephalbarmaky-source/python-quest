import { readFile } from "node:fs/promises";
import { describe, expect, test } from "vitest";

import {
  baseLevels,
  baseValidations,
  levels,
  validations,
} from "../../tests/fixtures/legacy/curriculum/v2/index.js";
import { revisedLearnerContent } from "../../tests/fixtures/legacy/curriculum/v2/revised-learner-content.js";
import {
  parseCurriculumMarkdown,
  renderSourceMapping,
} from "../../scripts/generate-revised-learner-content.mjs";

function internalLevelContract(level) {
  return {
    id: level.id,
    slug: level.slug,
    unitId: level.unitId,
    kind: level.kind,
    permittedThroughLevel: level.permittedThroughLevel,
    introducedConcepts: level.introducedConcepts,
    challenge: {
      allowedTools: level.challenge.allowedTools,
      constraints: level.challenge.constraints,
      starter: {
        kind: level.challenge.starter.kind,
        fromLevelId: level.challenge.starter.fromLevelId,
      },
      visibleCaseId: level.challenge.visibleCaseId,
      validationId: level.challenge.validationId,
      feedback: level.challenge.feedback,
    },
    reward: level.reward,
    estimatedMinutes: level.estimatedMinutes,
  };
}

function normalizedPython(code) {
  return code
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => line.trim() && !line.trimStart().startsWith("#"))
    .join("\n");
}

describe("revised learner content", () => {
  test("requires every curriculum symbol to explain what it does", () => {
    const markdown = `## Level 1: Explain a symbol

### Objective

Learn what input does.

### Teaching

input asks the learner for text.

### Symbols

- \`input()\`
`;

    expect(() => parseCurriculumMarkdown(markdown)).toThrow(
      "Level 1 symbol `input()` needs a beginner-friendly explanation.",
    );
  });

  test("rejects a blank curriculum symbol explanation", () => {
    const blankDefinition = "- `input()` —";
    const markdown = `## Level 1: Explain a symbol

### Objective

Learn what input does.

### Teaching

input asks the learner for text.

### Symbols

${blankDefinition}
`;

    expect(() => parseCurriculumMarkdown(markdown)).toThrow(
      "Level 1 symbol `input()` needs a beginner-friendly explanation.",
    );
  });

  test("keeps every part of a symbol explanation after its first dash", () => {
    const markdown = `## Level 1: Explain a symbol

### Objective

Learn what input does.

### Teaching

input asks the learner for text.

### Symbols

- \`input()\` — Pauses for a reply — then gives that reply back as text.
`;

    expect(parseCurriculumMarkdown(markdown)[0].lesson.symbols).toEqual([
      {
        code: "input()",
        meaning: "Pauses for a reply — then gives that reply back as text.",
      },
    ]);
  });

  test("contains no generic symbol placeholder copy", () => {
    const genericMeaning = "A code shape to use in this mission.";
    const genericSymbols = revisedLearnerContent.flatMap((level) =>
      level.lesson.symbols.filter(({ meaning }) => meaning === genericMeaning),
    );

    expect(genericSymbols).toEqual([]);
  });

  test("uses worked examples that are not copy-paste challenge solutions", async () => {
    for (const level of revisedLearnerContent) {
      const reference = await readFile(
        new URL(
          `../fixtures/v2/reference-solutions/level-${String(level.id).padStart(2, "0")}.py`,
          import.meta.url,
        ),
        "utf8",
      );

      expect(
        normalizedPython(level.lesson.example.code),
        `Level ${level.id} repeats its reference solution`,
      ).not.toBe(normalizedPython(reference));
    }
  });

  test("gives Level 15 a small and/or example before its input challenge", () => {
    expect(revisedLearnerContent[14].lesson.example).toEqual({
      code: [
        "score = 8",
        'checked_in = "yes"',
        'print(score >= 5 and checked_in == "yes")',
        'print(score < 5 or checked_in != "yes")',
      ].join("\n"),
      stdout: "True\nFalse",
      stderr: "",
      explanation:
        "and needs both checks; or needs at least one. Here only the first combined question succeeds.",
    });
  });

  test("bridges range(stop) to range(start, stop) before the accumulator challenge", () => {
    const [level21, level22, level23] = revisedLearnerContent.slice(20, 23);

    expect(level21.lesson.what).toContain(
      "`range(3)` produces `0`, `1`, and `2`",
    );
    expect(level21.lesson.example.code).toContain("range(2)");
    expect(level21.challenge.brief).toContain("range(3)");

    expect(level22.title).toBe("Choose Where a Range Starts and Stops");
    expect(level22.lesson.what).toContain(
      "`range(1, 5)` produces `1`, `2`, `3`, and `4`",
    );
    expect(level22.lesson.what).toContain(
      "first value is where counting starts",
    );
    expect(level22.lesson.what).toContain(
      "second value is the stopping boundary",
    );
    expect(level22.lesson.what).toContain("not included");
    expect(level22.lesson.example.code).not.toContain("range(1, 5)");
    expect(level22.challenge.brief).not.toContain("range(1, 5)");

    expect(level23.challenge.successCriteria).toContain(
      "Use a `for` loop with `range(1, 5)`.",
    );
    expect(level23.lesson.example.code).not.toContain("range(1, 5)");
  });

  test("matches every ordered level in the vendored curriculum source", async () => {
    const markdown = await readFile(
      new URL(
        "../../docs/curriculum/python-quest-revised-beginner-curriculum.md",
        import.meta.url,
      ),
      "utf8",
    );

    expect(parseCurriculumMarkdown(markdown)).toEqual(revisedLearnerContent);
    expect(revisedLearnerContent.map(({ id }) => id)).toEqual(
      Array.from({ length: 100 }, (_, index) => index + 1),
    );
  });

  test("changes only allowlisted learner content and leaves every validation record intact", () => {
    expect(levels.map(internalLevelContract)).toEqual(
      baseLevels.map(internalLevelContract),
    );
    expect(validations).toEqual(baseValidations);
  });

  test("keeps a generated 100-row source mapping beside the vendored curriculum", async () => {
    const [markdown, mapping] = await Promise.all([
      readFile(
        new URL(
          "../../docs/curriculum/python-quest-revised-beginner-curriculum.md",
          import.meta.url,
        ),
        "utf8",
      ),
      readFile(
        new URL(
          "../../docs/curriculum/python-quest-source-mapping.md",
          import.meta.url,
        ),
        "utf8",
      ),
    ]);

    expect(mapping).toBe(
      renderSourceMapping(parseCurriculumMarkdown(markdown)),
    );
    expect(mapping.match(/^\| \d+ \|/gm)).toHaveLength(100);
  });
});
