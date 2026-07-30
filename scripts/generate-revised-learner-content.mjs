import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(
  root,
  "docs/curriculum/python-quest-revised-beginner-curriculum.md",
);
const outputPath = resolve(
  root,
  "src/curriculum/v2/revised-learner-content.js",
);
const mappingPath = resolve(
  root,
  "docs/curriculum/python-quest-source-mapping.md",
);

const COMPATIBILITY_NOTES = Object.freeze({
  11: "Example and starter use a clear name prompt; the deterministic name fixture is unchanged.",
  12: "Example and starter use a clear name prompt; the deterministic name fixture is unchanged.",
  13: "Example and starter use a clear numeric-token prompt; visible and hidden numeric fixtures are unchanged.",
  14: "Example and starter use a clear trail-word prompt; visible and hidden word fixtures are unchanged.",
  15: "Example and starter use a clear age prompt; visible and hidden numeric fixtures are unchanged.",
  16: "Example and starter use a clear readiness prompt; visible and hidden answer fixtures are unchanged.",
  17: "Example and starter use a clear score prompt; visible and hidden numeric fixtures are unchanged.",
  18: "Example and starter use clear name and age prompts; visible and hidden two-answer fixtures are unchanged.",
  39: "Starter uses a permitted membership expression instead of the unavailable Boolean literal.",
  43: "Starter supplies a valid function body and an intentionally wrong output.",
  44: "Starter supplies a valid parameterized function body and an intentionally wrong greeting.",
  45: "Starter removes the source's invalid no-argument call.",
  46: "Starter supplies a valid return statement with an intentionally wrong result.",
  47: "Starter supplies a valid default argument with an intentionally wrong default value.",
  48: "Starter defines the called function so it fails through grading rather than a runtime error.",
  49: "The source's broken example remains intentional; starter is a safe wrong calculation.",
  50: "Starter supplies a valid exception-handler body with an intentionally wrong fallback.",
  51: "Example, starter, validation, and reference use a named conversion value so the handler can be checked precisely.",
  52: "Starter supplies a complete safe-conversion path with an intentionally wrong fallback value.",
  54: "Starter supplies a complete zero guard with an intentionally wrong fallback value.",
  55: "Starter supplies a valid file-write body with an intentionally wrong visible result.",
  56: "Starter supplies a valid file-write body with an intentionally wrong visible result.",
  57: "Starter supplies a valid file-write body while leaving the required output incomplete.",
  59: "Starter avoids an incomplete with-block; expected output preserves the source's doubled line endings after runner normalization.",
  64: "Example and reference use integer division instead of an unavailable float literal while still demonstrating ceil.",
  70: "Starter supplies a complete function body with an intentionally wrong result.",
  74: "Starter uses a valid class attribute instead of pass and prints an intentionally wrong result.",
  75: "Starter supplies a valid __init__ body and an intentionally wrong result.",
  76: "Starter supplies a valid attribute assignment with an intentionally wrong stored value.",
  78: "Starter supplies a valid two-attribute class with an intentionally wrong role.",
  79: "Starter supplies a valid method return with an intentionally wrong result.",
  80: "Starter supplies a valid method return with an intentionally wrong greeting.",
  81: "Starter supplies a valid method return with an intentionally wrong label.",
  82: "Starter supplies a valid state update with an intentionally wrong increment.",
  84: "Starter supplies valid method bodies with an intentionally wrong total.",
  85: "Starter supplies a valid function body with an intentionally wrong parse result.",
  88: "The existing file policy is extended to permit the source's report-writing example and reference solution.",
  89: "The existing file policy is extended to permit the source's final report-writing example and reference solution.",
});

function normalizeMarkdown(value) {
  return value.replaceAll("\\_", "_").replace(/\r/g, "").trim();
}

function sectionsByHeading(body) {
  const headings = [...body.matchAll(/^### (.+)$/gm)];
  return new Map(
    headings.map((match, index) => [
      match[1],
      body
        .slice(match.index + match[0].length, headings[index + 1]?.index)
        .replace(/\n---\s*$/, "")
        .trim(),
    ]),
  );
}

function firstPythonCode(value) {
  return value.match(/```python\n([\s\S]*?)\n```/)?.[1] ?? "";
}

function firstTextCode(value, label) {
  const expression = new RegExp(
    `\\*\\*${label}(?: \\([^\\n]*\\))?:\\*\\*\\n+\`\`\`text\\n([\\s\\S]*?)\\n\`\`\``,
  );
  return value.match(expression)?.[1] ?? "";
}

function bullets(value) {
  return [...value.matchAll(/^- (.+)$/gm)].map((match) => match[1]);
}

function symbols(value, levelId) {
  return bullets(value).map((entry) => {
    const separator = entry.match(/^(.*?)\s+—\s*(.*)$/);
    const rawCode = separator?.[1].trim() ?? entry.trim();
    const rawMeaning = separator?.[2].trim() ?? "";
    const code = rawCode.replace(/^`|`$/g, "");
    if (!rawMeaning) {
      throw new Error(
        `Level ${levelId} symbol \`${code}\` needs a beginner-friendly explanation.`,
      );
    }
    return {
      code,
      meaning: rawMeaning,
    };
  });
}

function threeHints(rawHints) {
  if (rawHints.length >= 3) {
    return [rawHints[0], rawHints[1], rawHints.slice(2).join(" ")];
  }
  const progressiveFallbacks = [
    "Compare your code with the worked example one line at a time.",
    "Run the program and compare every output line with the example.",
  ];
  return [...rawHints, ...progressiveFallbacks].slice(0, 3);
}

export function parseCurriculumMarkdown(markdown) {
  return markdown
    .split(/^## Level /m)
    .slice(1)
    .map((block) => {
      const match = block.match(/^(\d+): (.+)\n([\s\S]*)$/);
      if (!match) {
        throw new Error("Each curriculum level needs a numbered heading.");
      }
      const [, rawId, rawTitle, body] = match;
      const sections = sectionsByHeading(body);
      const teaching = sections.get("Teaching") ?? "";
      const [what, why = ""] = teaching.split(/\n\n\*\*Why it matters:\*\* /);
      const exampleSection =
        [...sections.entries()].find(([heading]) =>
          heading.startsWith("Example"),
        )?.[1] ?? "";
      const exampleExplanation = exampleSection
        .replace(/```python\n[\s\S]*?\n```\n?/, "")
        .replace(
          /\*\*(Output|Error output)(?: \([^\n]*\))?:\*\*\n+```text\n[\s\S]*?\n```\n?/,
          "",
        )
        .trim();

      return {
        id: Number(rawId),
        title: normalizeMarkdown(rawTitle),
        objective: normalizeMarkdown(sections.get("Objective") ?? ""),
        lesson: {
          what: normalizeMarkdown(what),
          symbols: symbols(sections.get("Symbols") ?? "", Number(rawId)),
          example: {
            code: normalizeMarkdown(firstPythonCode(exampleSection)),
            stdout: normalizeMarkdown(firstTextCode(exampleSection, "Output")),
            stderr: normalizeMarkdown(
              firstTextCode(exampleSection, "Error output"),
            ),
            explanation:
              normalizeMarkdown(exampleExplanation) ||
              "The example shows the expected result for this mission.",
          },
          why: normalizeMarkdown(why),
        },
        challenge: {
          brief: normalizeMarkdown(sections.get("Learner challenge") ?? ""),
          successCriteria: bullets(sections.get("Success criteria") ?? "").map(
            normalizeMarkdown,
          ),
          starter: normalizeMarkdown(
            firstPythonCode(sections.get("Starter code") ?? ""),
          ),
          hints: threeHints(bullets(sections.get("Hints") ?? "")).map(
            normalizeMarkdown,
          ),
          success: normalizeMarkdown(sections.get("Completion message") ?? ""),
        },
      };
    });
}

export function renderContentModule(content) {
  return `// Generated from docs/curriculum/python-quest-revised-beginner-curriculum.md.\n// Run npm run generate:curriculum after updating that source.\n\n// prettier-ignore\nexport const revisedLearnerContent = Object.freeze(${JSON.stringify(content, null, 2)});\n`;
}

export function renderSourceMapping(content) {
  const rows = content.map(({ id, title }) => {
    const note = COMPATIBILITY_NOTES[id];
    const status = note
      ? `Source learner content with documented compatibility mapping: ${note}`
      : "Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged.";
    return `| ${id} | ${title.replaceAll("|", "\\|")} | ${status} |`;
  });

  return `# Python Quest source curriculum mapping\n\nThis generated record maps the vendored rewritten curriculum to the 89-level Python Quest catalog. Every row retains its existing level ID and unit order. Learner-facing fields come from \`python-quest-revised-beginner-curriculum.md\`; validation IDs, rewards, progression, and deterministic input fixtures remain on their original records unless a compatibility note below says otherwise.\n\nThe source file is vendored byte-for-byte from the supplied curriculum. Run \`npm run generate:curriculum\` after changing it.\n\n| Level | Source title | Mapping |\n| ---: | --- | --- |\n${rows.join("\n")}\n\n## Compatibility rules\n\n- Compatibility mappings keep the source's learning goal but replace starter code that would otherwise be a syntax, unavailable-capability, or runtime failure. Those replacements fail through the authored checker instead.\n- Level 49 intentionally remains the sole broken-example runtime display.\n- Level 51 couples its named \`ValueError\` requirement to a targeted validator, reference solution, and starter.\n- Level 59 couples its line-ending behavior to the checker, reference solution, and near-miss fixture.\n- Levels 88–89 retain all existing IDs and rewards; only their existing validation policy is widened to permit their source-authored file writes.\n`;
}

export async function generate() {
  const markdown = await readFile(sourcePath, "utf8");
  const content = parseCurriculumMarkdown(markdown);
  if (content.length !== 89 || content.at(-1)?.id !== 89) {
    throw new Error("Expected exactly the ordered Levels 1 through 89.");
  }
  await writeFile(outputPath, renderContentModule(content), "utf8");
  await writeFile(mappingPath, renderSourceMapping(content), "utf8");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await generate();
}
