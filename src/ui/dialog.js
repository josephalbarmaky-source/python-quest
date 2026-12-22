function focusableElements(dialog) {
  return [
    ...dialog.querySelectorAll(
      "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
    ),
  ];
}

export function openDialog(
  host,
  {
    title,
    description,
    content = null,
    confirmLabel = null,
    cancelLabel = "Cancel",
    trigger = host.ownerDocument.activeElement,
    onConfirm = null,
    onCancel = null,
    destructive = false,
  } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const overlay = document.createElement("div");
  overlay.className = "dialog-backdrop";
  const dialog = document.createElement("section");
  dialog.className = destructive
    ? "dialog-card destructive-dialog"
    : "dialog-card";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "dialog-title");
  const heading = document.createElement("h2");
  heading.id = "dialog-title";
  heading.textContent = title;
  const message = document.createElement("p");
  message.textContent = description;
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "secondary-button";
  cancelButton.textContent = cancelLabel;
  actions.append(cancelButton);
  let confirmButton = null;
  if (confirmLabel) {
    confirmButton = document.createElement("button");
    confirmButton.type = "button";
    confirmButton.className = destructive ? "danger-button" : "primary-button";
    confirmButton.textContent = confirmLabel;
    actions.append(confirmButton);
  }
  dialog.append(heading, message);
  if (content) {
    dialog.append(content);
  }
  dialog.append(actions);
  overlay.append(dialog);

  function close(reason) {
    document.removeEventListener("keydown", onKeyDown);
    overlay.remove();
    if (reason === "confirm") {
      onConfirm?.();
    } else {
      onCancel?.();
    }
    trigger?.focus?.();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close("cancel");
      return;
    }
    if (event.key !== "Tab") {
      return;
    }
    const controls = focusableElements(dialog);
    if (controls.length === 0) {
      event.preventDefault();
      return;
    }
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  cancelButton.addEventListener("click", () => close("cancel"));
  confirmButton?.addEventListener("click", () => close("confirm"));
  host.replaceChildren(overlay);
  document.addEventListener("keydown", onKeyDown);
  cancelButton.focus();

  return { element: dialog, cancelButton, confirmButton, close };
}

export function openDestructiveDialog(host, options = {}) {
  return openDialog(host, {
    title: "Reset all progress?",
    description:
      "This removes your saved progress, drafts, notes, snapshots, hints, attempts, Trail Tokens, and badges from this browser. It does not clear unrelated browser data.",
    confirmLabel: "Reset all progress",
    destructive: true,
    ...options,
  });
}
