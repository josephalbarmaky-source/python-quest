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
  elements.stderr.textContent = stderr;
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
  if (error) {
    const errorHost = textElement(
      document,
      "section",
      `${error.type}: ${error.message}`,
    );
    errorHost.className = "console-error";
    errorHost.setAttribute("role", "alert");
    const details = document.createElement("details");
    const summary = textElement(document, "summary", "Technical details");
    details.append(
      summary,
      textElement(document, "pre", error.traceback || ""),
    );
    errorHost.append(details);
    elements.consoleHost.append(errorHost);
  }
}
