import { readFile } from "node:fs/promises";
import { describe, expect, test } from "vitest";

import {
  baseLevels,
  baseValidations,
  levels,
  validations,
} from "../../src/curriculum/v2/index.js";
import { revisedLearnerContent } from "../../src/curriculum/v2/revised-learner-content.js";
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

describe("revised learner content", () => {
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
      Array.from({ length: 89 }, (_, index) => index + 1),
    );
  });

  test("changes only allowlisted learner content and leaves every validation record intact", () => {
    expect(levels.map(internalLevelContract)).toEqual(
      baseLevels.map(internalLevelContract),
    );
    expect(validations).toEqual(baseValidations);
  });

  test("keeps a generated 89-row source mapping beside the vendored curriculum", async () => {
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
    expect(mapping.match(/^\| \d+ \|/gm)).toHaveLength(89);
  });
});
