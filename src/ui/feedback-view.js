function appendText(document, parent, tagName, text, className = "") {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  element.textContent = text;
  parent.append(element);
  return element;
}

export function renderFeedback(
  host,
  {
    status = "idle",
    message = "",
    expected = null,
    actual = null,
    failureCode = null,
    storageWarning = null,
    firstPassXp = null,
    canRunAgain = true,
    canAdvance = true,
    codeChanged = false,
    onRunAgain = null,
    onShowHint = null,
    technicalError = null,
  } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const fragment = document.createDocumentFragment();
  if (codeChanged)
    appendText(
      document,
      fragment,
      "p",
      "These results are from your last run. Your code has changed; run it again to check the changes.",
      "run-state-note",
    );
  if (storageWarning) {
    appendText(document, fragment, "p", storageWarning, "storage-warning");
  }
  if (status === "passed") {
    const success = document.createElement("section");
    success.className = "feedback-card success-feedback";
    appendText(document, success, "p", message || "All checks passed.");
    if (firstPassXp !== null) {
      appendText(
        document,
        success,
        "p",
        `${firstPassXp} Trail Tokens earned on this first completion.`,
      );
    }
    if (canAdvance)
      appendText(document, success, "p", "Choose Next when you are ready.");
    fragment.append(success);
  }
  if (status === "failed") {
    const failure = document.createElement("section");
    failure.className = "feedback-card failure-feedback";
    if (typeof failureCode === "string" && failureCode) {
      failure.dataset.failureCode = failureCode;
    }
    appendText(
      document,
      failure,
      "p",
      message || "This run needs one more change.",
    );
    if (expected !== null) {
      appendText(document, failure, "p", `Expected: ${expected}`);
    }
    if (actual !== null) {
      appendText(document, failure, "p", `Actual: ${actual}`);
    }
    const actions = document.createElement("div");
    const again = document.createElement("button");
    again.type = "button";
    again.className = "secondary-button";
    again.textContent = "Run again";
    again.disabled = !canRunAgain;
    again.onclick = onRunAgain;
    const hint = document.createElement("button");
    hint.type = "button";
    hint.className = "secondary-button";
    hint.textContent = "Show hint";
    hint.onclick = onShowHint;
    actions.append(again, hint);
    failure.append(actions);
    if (technicalError) {
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Technical details";
      const detailText = [
        `${technicalError.type}: ${technicalError.message}`,
        technicalError.traceback,
      ]
        .filter(Boolean)
        .join("\n");
      const detail = document.createElement("pre");
      detail.textContent = detailText;
      details.append(summary, detail);
      failure.append(details);
    }
    fragment.append(failure);
  }
  host.replaceChildren(fragment);
}
