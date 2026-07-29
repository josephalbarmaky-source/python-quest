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
    hints = [],
    revealedHints = 0,
    storageWarning = null,
    firstPassXp = null,
    canRunAgain = true,
    onRunAgain = null,
    onShowHint = null,
  } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const fragment = document.createDocumentFragment();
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
        `${firstPassXp} XP awarded on this first completion.`,
      );
    }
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
    fragment.append(failure);
  }
  if (hints.length > 0) {
    const hintSection = document.createElement("section");
    hintSection.className = "feedback-hints";
    appendText(document, hintSection, "h3", "Hints");
    const list = document.createElement("ol");
    for (const hint of hints.slice(
      0,
      Math.min(3, Math.max(0, revealedHints)),
    )) {
      appendText(document, list, "li", hint);
    }
    hintSection.append(list);
    fragment.append(hintSection);
  }
  host.replaceChildren(fragment);
}
