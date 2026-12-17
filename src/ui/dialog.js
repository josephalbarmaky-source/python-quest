import { MAX_INPUT_VALUES } from "../runtime/protocol.js";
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

export function openInputDialog(
  host,
  {
    count,
    requests = [],
    trigger = host.ownerDocument.activeElement,
    onSubmit = null,
    onCancel = null,
  } = {},
) {
  if (!Number.isInteger(count) || count < 1 || count > MAX_INPUT_VALUES) {
    throw new TypeError(
      `count must be an integer between 1 and ${MAX_INPUT_VALUES}`,
    );
  }
  const { document } = host.ownerDocument.defaultView;
  const content = document.createElement("div");
  content.className = "input-dialog-fields";
  const fields = Array.from({ length: count }, (_, index) => {
    const request = requests[index] ?? {};
    const group = document.createElement("div");
    group.className = "input-dialog-field";
    const label = document.createElement("label");
    label.textContent = request.label || `Answer ${index + 1}`;
    const field = document.createElement("input");
    field.type = "text";
    field.name = `input-answer-${index + 1}`;
    field.id = `input-answer-${index + 1}`;
    field.autocomplete = "off";
    label.htmlFor = field.id;
    group.append(label);
    if (request.prompt) {
      const prompt = document.createElement("p");
      prompt.className = "input-dialog-prompt";
      prompt.id = `input-prompt-${index + 1}`;
      prompt.textContent = request.prompt;
      field.setAttribute("aria-describedby", prompt.id);
      group.append(prompt);
    }
    group.append(field);
    content.append(group);
    return field;
  });
  const dialog = openDialog(host, {
    title: "Your program is waiting for input",
    description:
      count === 1
        ? "Type one answer for this run."
        : `Type ${count} answers in the order your program asks for them.`,
    content,
    confirmLabel: "Run with these answers",
    trigger,
    onConfirm: () => onSubmit?.(fields.map((field) => field.value)),
    onCancel,
  });
  dialog.element.classList.add("input-dialog");
  fields[0].focus();
  return { ...dialog, fields };
}

function radioGroup(document, { legend, name, value, choices, onChange }) {
  const fieldset = document.createElement("fieldset");
  fieldset.className = "settings-group";
  const heading = document.createElement("legend");
  heading.textContent = legend;
  fieldset.append(heading);
  for (const choice of choices) {
    const label = document.createElement("label");
    label.className = "settings-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = name;
    input.value = choice.value;
    input.checked = value === choice.value;
    input.addEventListener("change", () => {
      if (input.checked) {
        onChange?.(choice.value);
      }
    });
    label.append(input, document.createTextNode(choice.label));
    fieldset.append(label);
  }
  return fieldset;
}

export function openSettingsDialog(
  host,
  {
    settings,
    trigger = host.ownerDocument.activeElement,
    onChange = null,
    onReset = null,
  } = {},
) {
  const { document } = host.ownerDocument.defaultView;
  const content = document.createElement("div");
  content.className = "settings-content";
  content.append(
    radioGroup(document, {
      legend: "Theme",
      name: "theme",
      value: settings.theme,
      choices: [
        { value: "dark", label: "Dark" },
        { value: "light", label: "Light" },
        { value: "decoder", label: "Blue-green" },
      ],
      onChange: (theme) => onChange?.({ theme }),
    }),
    radioGroup(document, {
      legend: "Motion",
      name: "motion",
      value: settings.motion,
      choices: [
        { value: "system", label: "Follow system" },
        { value: "full", label: "Full motion" },
        { value: "reduced", label: "Reduced motion" },
      ],
      onChange: (motion) => onChange?.({ motion }),
    }),
    radioGroup(document, {
      legend: "Text size",
      name: "fontScale",
      value: settings.fontScale,
      choices: [
        { value: "normal", label: "Normal" },
        { value: "large", label: "Large (115%)" },
      ],
      onChange: (fontScale) => onChange?.({ fontScale }),
    }),
  );
  const zoom = document.createElement("p");
  zoom.textContent =
    "Browser zoom remains available in addition to this text setting.";
  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.className = "danger-button settings-reset";
  resetButton.textContent = "Reset all progress";
  content.append(zoom, resetButton);

  const dialog = openDialog(host, {
    title: "Settings",
    description: "Changes apply immediately and stay in this browser.",
    content,
    cancelLabel: "Close",
    trigger,
  });
  resetButton.addEventListener("click", () => {
    dialog.close("cancel");
    onReset?.();
  });
  return dialog;
}
