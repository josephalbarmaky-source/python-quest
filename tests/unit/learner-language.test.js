import { describe, expect, test } from "vitest";
import { collectLearnerFields } from "../../src/curriculum/learner-language.js";

describe("collectLearnerFields", () => {
  test("collects every learner-facing field in stable reading order", () => {
    const fields = collectLearnerFields({
      title: "Open a File Safely",
      objective: "Open one virtual file with a safe heading.",
      lesson: {
        what: "A safe heading opens and closes the file for you.",
        symbols: [
          { code: "with", meaning: "Starts the safely managed block." },
          { code: "open", meaning: "Opens the named virtual file." },
        ],
        example: {
          code: 'with open("notes.txt", "w") as file:\n    print(file)',
          stdout: "<file>",
          stderr: "Example error.",
          explanation:
            "The first line opens the file; the indented line uses it.",
        },
        why: "The file closes even when later work stops.",
      },
      challenge: {
        brief: "Open the mission file safely.",
        allowedTools: ["with", "open"],
        successCriteria: ["Use the supplied filename.", "Keep work indented."],
        constraints: ["Internal With matcher."],
        starter: {
          kind: "inline",
          code: '# Open "mission.txt".\n',
          fromLevelId: null,
          append: "\n# Keep this appended comment.",
        },
        visibleCaseId: "visible",
        validationId: "level-55",
        hints: ["Begin with with.", "Call open next.", "End with a colon."],
        feedback: {
          "File not opened": "Use open with the supplied filename.",
        },
        success: "The file is ready.",
      },
      reward: { xp: 30, badgeId: "File Keeper" },
    });

    expect(fields).toEqual([
      { path: "title", text: "Open a File Safely" },
      {
        path: "objective",
        text: "Open one virtual file with a safe heading.",
      },
      {
        path: "lesson.what",
        text: "A safe heading opens and closes the file for you.",
      },
      { path: "lesson.symbols[0].code", text: "with" },
      {
        path: "lesson.symbols[0].meaning",
        text: "Starts the safely managed block.",
      },
      { path: "lesson.symbols[1].code", text: "open" },
      {
        path: "lesson.symbols[1].meaning",
        text: "Opens the named virtual file.",
      },
      {
        path: "lesson.example.code",
        text: 'with open("notes.txt", "w") as file:\n    print(file)',
      },
      { path: "lesson.example.stdout", text: "<file>" },
      { path: "lesson.example.stderr", text: "Example error." },
      {
        path: "lesson.example.explanation",
        text: "The first line opens the file; the indented line uses it.",
      },
      {
        path: "lesson.why",
        text: "The file closes even when later work stops.",
      },
      {
        path: "challenge.brief",
        text: "Open the mission file safely.",
      },
      { path: "challenge.allowedTools[0]", text: "with" },
      { path: "challenge.allowedTools[1]", text: "open" },
      {
        path: "challenge.successCriteria[0]",
        text: "Use the supplied filename.",
      },
      {
        path: "challenge.successCriteria[1]",
        text: "Keep work indented.",
      },
      {
        path: "challenge.starter.code",
        text: '# Open "mission.txt".\n',
      },
      {
        path: "challenge.starter.append",
        text: "\n# Keep this appended comment.",
      },
      { path: "challenge.hints[0]", text: "Begin with with." },
      { path: "challenge.hints[1]", text: "Call open next." },
      { path: "challenge.hints[2]", text: "End with a colon." },
      {
        path: "challenge.feedback[0].label",
        text: "File not opened",
      },
      {
        path: "challenge.feedback[0].message",
        text: "Use open with the supplied filename.",
      },
      { path: "challenge.success", text: "The file is ready." },
      { path: "reward.xp", text: "30" },
      { path: "reward.badgeId", text: "File Keeper" },
    ]);
  });

  test("does not expose internal constraints, validation IDs, or null badges", () => {
    const fields = collectLearnerFields({
      title: "A lesson",
      objective: "Try one thing.",
      lesson: {
        what: "Learn it.",
        symbols: [{ code: "x", meaning: "A code piece." }],
        example: {
          code: "x",
          stdout: "",
          explanation: "The line uses the piece.",
        },
        why: "It helps.",
      },
      challenge: {
        brief: "Try it.",
        allowedTools: [],
        successCriteria: ["Use the piece."],
        constraints: ["AST matcher internals"],
        starter: {
          kind: "inline",
          code: "x",
          fromLevelId: null,
          append: "",
        },
        visibleCaseId: "visible",
        validationId: "internal-validation",
        hints: ["One.", "Two.", "Three."],
        feedback: { "Try again": "Check the piece." },
        success: "Complete.",
      },
      reward: { xp: 10, badgeId: null },
    });

    const text = fields.map((field) => field.text).join("\n");
    expect(text).not.toContain("AST matcher internals");
    expect(text).not.toContain("internal-validation");
    expect(fields.some(({ path }) => path === "reward.badgeId")).toBe(false);
  });
});
