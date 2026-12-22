import { el, button, icon } from "./dom.js";

// One line above the results: what happened, and the one thing to do next.
export function renderFeedback(
  host,
  {
    status = "idle",
    message = "",
    detail = "",
    failureCode = null,
    firstPassXp = null,
    badge = null,
    codeChanged = false,
    nextLabel = null,
    onNext = null,
    onShowHint = null,
    onAskChat = null,
    onBack = null,
  } = {},
) {
  const d = host.ownerDocument;
  host.dataset.status = status;
  if (failureCode) host.dataset.failureCode = failureCode;
  else delete host.dataset.failureCode;
  if (status === "idle") {
    host.replaceChildren();
    return;
  }
  const copy = el(d, "div", "", "feedback-copy");
  copy.append(el(d, "strong", message));
  const notes = [
    detail,
    firstPassXp === null ? "" : `You earned ${firstPassXp} tokens.`,
    badge ? `New badge: ${badge}!` : "",
    codeChanged ? "Your code has changed since this run." : "",
  ].filter(Boolean);
  if (notes.length) copy.append(el(d, "span", notes.join(" ")));
  const actions = el(d, "div", "", "feedback-actions");
  if (onShowHint) actions.append(button(d, "Show a hint", onShowHint));
  if (onAskChat) actions.append(button(d, "Ask the chat", onAskChat));
  if (onBack)
    actions.append(
      button(d, "Back to my code", onBack, "primary-button phone-only"),
    );
  if (nextLabel && onNext) {
    const next = button(d, "", onNext, "primary-button");
    next.dataset.action = "feedback-next";
    next.append(el(d, "span", nextLabel), icon(d, "next"));
    actions.append(next);
  }
  host.replaceChildren(
    icon(d, { passed: "pass", failed: "error" }[status] ?? "info"),
    copy,
    actions,
  );
}
