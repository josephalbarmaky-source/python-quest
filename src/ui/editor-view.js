function ensureHintButton(elements) {
  let button = elements.hintsHost.querySelector("[data-action='show-hint']");
  if (!button) {
    button = elements.hintsHost.ownerDocument.createElement("button");
    button.type = "button";
    button.className = "secondary-button hint-button";
    button.dataset.action = "show-hint";
    elements.hintsHost.append(button);
  }
  return button;
}

function ensureRetryButton(elements) {
  if (!elements.controlsHost) {
    return null;
  }
  let button = elements.controlsHost.querySelector(
    "[data-action='retry-runtime']",
  );
  if (!button) {
    button = elements.controlsHost.ownerDocument.createElement("button");
    button.type = "button";
    button.className = "secondary-button retry-runtime";
    button.dataset.action = "retry-runtime";
    button.textContent = "Retry Python";
    elements.controlsHost.append(button);
  }
  return button;
}

export function renderEditorControls(
  elements,
  {
    runtimeStatus = "idle",
    canReset = false,
    canPrevious = false,
    canNext = false,
    revealedHints = 0,
    onRun = null,
    onStop = null,
    onReset = null,
    onPrevious = null,
    onNext = null,
    onShowHint = null,
    onRetry = null,
  } = {},
) {
  const running = runtimeStatus === "running";
  const ready = runtimeStatus === "ready";
  const failed = runtimeStatus === "failed";
  elements.runButton.textContent = running ? "Stop" : "Run";
  elements.runButton.disabled = !running && !ready;
  elements.runButton.onclick = running ? onStop : onRun;
  elements.resetButton.disabled = !canReset || running;
  elements.resetButton.onclick = onReset;
  elements.previousButton.disabled = !canPrevious || running;
  elements.previousButton.onclick = onPrevious;
  elements.nextButton.disabled = !canNext || running;
  elements.nextButton.onclick = onNext;

  const hintButton = ensureHintButton(elements);
  hintButton.textContent = revealedHints >= 3 ? "All hints shown" : "Show hint";
  hintButton.disabled = revealedHints >= 3 || running;
  hintButton.onclick = onShowHint;

  const retryButton = ensureRetryButton(elements);
  if (retryButton) {
    retryButton.hidden = !failed;
    retryButton.onclick = onRetry;
  }

  return { hintButton, retryButton };
}
