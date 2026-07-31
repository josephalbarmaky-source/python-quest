import { MAX_NOTE_LENGTH } from "../persistence/defaults.js";
import { openDialog } from "./dialog.js";

function element(document, tagName, properties = {}, children = []) {
  const node = document.createElement(tagName);
  Object.assign(node, properties);
  node.append(...children);
  return node;
}

function resource(document, title, body) {
  return element(document, "article", { className: "study-resource" }, [
    element(document, "h3", { textContent: title }),
    element(document, "p", { textContent: body }),
  ]);
}

export function openStudyShelf(host, { trigger } = {}) {
  const { document } = host.ownerDocument.defaultView;
  const content = element(document, "div", { className: "platform-content" }, [
    element(document, "p", {
      className: "platform-eyebrow",
      textContent: "Foundation pilot · Unit 4",
    }),
    element(document, "h3", { textContent: "Repetition" }),
    resource(
      document,
      "range(stop)",
      "range(3) visits 0, 1, and 2. The stopping boundary is not included.",
    ),
    resource(
      document,
      "range(start, stop)",
      "The first value chooses where counting starts. range(1, 5) visits 1, 2, 3, and 4.",
    ),
    resource(
      document,
      "Accumulator pattern",
      "Start a total before the loop, update it once per visit, and print it after the loop.",
    ),
    element(document, "p", {
      className: "platform-boundary",
      textContent:
        "The Study Shelf is intentionally piloting one unit in the Foundation Release.",
    }),
  ]);
  return openDialog(host, {
    title: "Study Shelf",
    description:
      "Review compact explanations without leaving your current mission.",
    content,
    cancelLabel: "Back to Learn",
    trigger,
  });
}

export function openNotes(host, { level, note = null, trigger, onSave } = {}) {
  const { document } = host.ownerDocument.defaultView;
  const content = element(document, "div", {
    className: "platform-content notes-content",
  });
  const label = element(document, "label", {
    htmlFor: "level-note",
    textContent: `Notes for Level ${level.id}: ${level.title}`,
  });
  const textarea = element(document, "textarea", {
    id: "level-note",
    className: "level-note",
    maxLength: MAX_NOTE_LENGTH,
    rows: 10,
    value: note?.text ?? "",
  });
  const count = element(document, "p", {
    className: "note-count",
    ariaLive: "polite",
    textContent: `${textarea.value.length}/${MAX_NOTE_LENGTH}`,
  });
  textarea.addEventListener("input", () => {
    count.textContent = `${textarea.value.length}/${MAX_NOTE_LENGTH}`;
  });
  content.append(label, textarea, count);
  const dialog = openDialog(host, {
    title: "Notes",
    description:
      "These notes stay in this browser with your Trailcraft progress.",
    content,
    confirmLabel: "Save note",
    cancelLabel: "Cancel",
    trigger,
    onConfirm: () => onSave?.(textarea.value),
  });
  textarea.focus();
  return dialog;
}

export function openMastery(host, { mastery, trigger } = {}) {
  const { document } = host.ownerDocument.defaultView;
  const metrics = [
    ["Levels completed", mastery.completed],
    ["Levels attempted", mastery.attempted],
    ["Total runs", mastery.attempts],
    ["Hints revealed", mastery.hintsUsed],
  ];
  const content = element(
    document,
    "dl",
    { className: "platform-metrics" },
    metrics.flatMap(([label, value]) => [
      element(document, "dt", { textContent: label }),
      element(document, "dd", { textContent: String(value) }),
    ]),
  );
  return openDialog(host, {
    title: "Mastery",
    description:
      "A local activity summary. It describes practice; it does not rank you.",
    content,
    cancelLabel: "Back to Learn",
    trigger,
  });
}

export function openPortfolio(host, { projects, trigger } = {}) {
  const { document } = host.ownerDocument.defaultView;
  const content = element(document, "div", {
    className: "platform-content portfolio-content",
  });
  if (projects.length === 0) {
    content.append(
      element(document, "p", {
        textContent:
          "Completed project snapshots will appear here automatically.",
      }),
    );
  } else {
    for (const project of projects) {
      content.append(
        element(document, "article", { className: "portfolio-project" }, [
          element(document, "h3", {
            textContent: `Level ${project.levelId}: ${project.title}`,
          }),
          element(document, "p", {
            textContent: `Revision ${project.revision} · saved locally`,
          }),
          element(document, "pre", {
            className: "portfolio-code",
            tabIndex: 0,
            textContent: project.code,
          }),
        ]),
      );
    }
  }
  return openDialog(host, {
    title: "Portfolio",
    description:
      "Your passing project snapshots, collected from local progress.",
    content,
    cancelLabel: "Back to Learn",
    trigger,
  });
}
