import { el } from "./dom.js";

const HEADINGS = {
  expected: "Expected output",
  output: "Your output",
};

function heading(d, text, help = "") {
  const node = el(d, "div", "", "result-heading");
  node.append(el(d, "h2", text, "result-title"));
  if (help) node.append(el(d, "p", help, "result-help"));
  return node;
}

function textBlock(d, text, label, className = "") {
  const node = el(d, "pre", text, `result-text ${className}`.trim());
  node.tabIndex = 0;
  node.setAttribute("role", "region");
  node.setAttribute("aria-label", label);
  return node;
}

function fileBlocks(d, files, note = "") {
  return Object.entries(files).flatMap(([path, contents]) => [
    el(d, "p", `${path}${note}`, "result-file"),
    textBlock(d, contents, `Contents of ${path}`),
  ]);
}

function normalized(text) {
  return text
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/^\n+|\n+$/g, "");
}

// Marks the lines that differ, so a missing space or label is easy to spot.
function comparedOutput(d, actual, expected) {
  const block = textBlock(d, "", HEADINGS.output);
  const wanted = normalized(expected).split("\n");
  const lines = normalized(actual).split("\n");
  lines.forEach((line, index) => {
    const same = line === wanted[index];
    const node = el(d, "span", line, same ? "" : "is-different");
    if (!same) node.title = "This line is different from the expected output";
    block.append(node, index < lines.length - 1 ? "\n" : "");
  });
  return block;
}

export function renderExpected(elements, { sample, forInput = "" }) {
  const d = elements.expectedColumn.ownerDocument;
  elements.filesColumn.hidden = !Object.keys(sample.seedFiles ?? {}).length;
  elements.filesColumn.replaceChildren(
    heading(d, "Files", "Already there"),
    ...fileBlocks(d, sample.seedFiles ?? {}),
  );
  elements.expectedColumn.replaceChildren(
    heading(d, HEADINGS.expected, forInput),
    textBlock(d, sample.stdout, HEADINGS.expected),
    ...fileBlocks(d, sample.outputFiles ?? {}, " should contain"),
  );
}

export function renderOutput(
  elements,
  {
    stdout = "",
    prompts = [],
    error = null,
    expected = null,
    file = null,
    running = false,
    hasRun = false,
    stale = false,
  } = {},
) {
  const d = elements.outputColumn.ownerDocument;
  const nodes = [
    heading(d, HEADINGS.output, hasRun && stale ? "From your last run" : ""),
  ];
  if (running) nodes.push(el(d, "p", "Running…", "result-empty"));
  else if (!hasRun)
    nodes.push(el(d, "p", "Select Run to see it here.", "result-empty"));
  else {
    // Prompts are shown the way a terminal would, but they are never graded.
    if (prompts.length)
      nodes.push(el(d, "p", prompts.join("\n"), "result-prompts"));
    if (stdout)
      nodes.push(
        expected === null
          ? textBlock(d, stdout, HEADINGS.output)
          : comparedOutput(d, stdout, expected),
      );
    else if (!error)
      nodes.push(el(d, "p", "Your program printed nothing.", "result-empty"));
    if (file)
      nodes.push(
        el(d, "p", `${file.path} contains`, "result-file"),
        file.contents === null
          ? el(d, "p", "The file was not created.", "result-empty")
          : textBlock(d, file.contents, `Contents of ${file.path}`),
      );
    if (error)
      nodes.push(
        textBlock(
          d,
          error.traceback?.trim() || `${error.type}: ${error.message}`,
          "Python error",
          "result-error",
        ),
      );
  }
  elements.outputColumn.replaceChildren(...nodes);
}
