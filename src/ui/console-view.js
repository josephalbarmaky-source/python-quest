function textElement(document, tagName, text) {
  const element = document.createElement(tagName);
  element.textContent = text;
  return element;
}

export function renderConsole(
  elements,
  {
    inputs = [],
    stdout = "",
    stderr = "",
    error = null,
    hiddenChecking = false,
  } = {},
) {
  const { document } = elements.consoleHost.ownerDocument.defaultView;
  elements.stdout.textContent = stdout || "(no output)";
  const hideErrorOutput = error !== null || !stderr;
  elements.stderr.textContent = hideErrorOutput ? "" : stderr;
  elements.stderr.hidden = hideErrorOutput;
  elements.stderrLabel.hidden = hideErrorOutput;
  elements.inputTranscript.replaceChildren();
  elements.inputTranscript.hidden = inputs.length === 0;
  for (const input of inputs) {
    const row = document.createElement("div");
    row.className = "input-row";
    row.append(
      textElement(document, "span", `Prompt: ${input.prompt}`),
      textElement(document, "span", `Answer: ${input.answer}`),
    );
    elements.inputTranscript.append(row);
  }
  elements.consoleHost
    .querySelectorAll(".console-progress, .console-error")
    .forEach((element) => element.remove());
  if (hiddenChecking) {
    const progress = textElement(
      document,
      "p",
      "Example passed. Checking another input...",
    );
    progress.className = "console-progress";
    elements.consoleHost.append(progress);
  }
}
