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
    onRun = null,
    onStop = null,
    onReset = null,
    onPrevious = null,
    onNext = null,
    onRetry = null,
  } = {},
) {
  const running = runtimeStatus === "running";
  const navigationDisabled = running || runtimeStatus === "stopping";
  const ready = runtimeStatus === "ready";
  const failed = runtimeStatus === "failed";
  elements.runButton.textContent = running ? "Stop" : "Run";
  elements.runButton.disabled = !running && !ready;
  elements.runButton.onclick = running ? onStop : onRun;
  elements.resetButton.disabled = !canReset || navigationDisabled;
  elements.resetButton.onclick = onReset;
  elements.previousButton.disabled = !canPrevious || navigationDisabled;
  elements.previousButton.onclick = onPrevious;
  elements.nextButton.disabled = !canNext || navigationDisabled;
  elements.nextButton.onclick = onNext;

  const retryButton = ensureRetryButton(elements);
  if (retryButton) {
    retryButton.hidden = !failed;
    retryButton.onclick = onRetry;
  }

  return { retryButton };
}
