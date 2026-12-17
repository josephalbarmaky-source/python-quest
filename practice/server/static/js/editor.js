// Code editor behaviour: line numbers, tab indentation, auto-indent, run shortcut.
// `applyTab` is pure so it can be unit-tested in Node.

export const INDENT = "    ";

export function applyTab(value, start, end, dedent = false) {
  const lineStart = value.lastIndexOf("\n", start - 1) + 1;
  let lineEnd = value.indexOf("\n", end);
  if (lineEnd === -1) lineEnd = value.length;
  const block = value.slice(lineStart, lineEnd);
  const lines = block.split("\n");

  let changed = lines.map((line) => {
    if (dedent) {
      if (line.startsWith(INDENT)) return line.slice(INDENT.length);
      if (line.startsWith("\t")) return line.slice(1);
      const spaces = line.match(/^ +/);
      return spaces ? line.slice(Math.min(spaces[0].length, INDENT.length)) : line;
    }
    return INDENT + line;
  });

  if (start === end && !dedent) {
    // No selection: insert indentation at the caret instead of indenting a line.
    return {
      value: value.slice(0, start) + INDENT + value.slice(end),
      start: start + INDENT.length,
      end: start + INDENT.length,
    };
  }

  const next = changed.join("\n");
  return {
    value: value.slice(0, lineStart) + next + value.slice(lineEnd),
    start: lineStart,
    end: lineStart + next.length,
  };
}

export function autoIndent(value, caret) {
  const lineStart = value.lastIndexOf("\n", caret - 1) + 1;
  const line = value.slice(lineStart, caret);
  const leading = line.match(/^[ \t]*/)[0];
  const extra = /[:,\[({]\s*$/.test(line) ? INDENT : "";
  return leading + extra;
}

export function attachEditor(textarea, gutter, { onRun } = {}) {
  const updateGutter = () => {
    const lines = textarea.value.split("\n").length;
    gutter.textContent = Array.from({ length: lines }, (_, index) => index + 1).join("\n");
    gutter.scrollTop = textarea.scrollTop;
  };

  textarea.addEventListener("input", updateGutter);
  textarea.addEventListener("scroll", () => {
    gutter.scrollTop = textarea.scrollTop;
  });
  textarea.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (onRun) onRun();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const result = applyTab(
        textarea.value,
        textarea.selectionStart,
        textarea.selectionEnd,
        event.shiftKey,
      );
      textarea.value = result.value;
      textarea.setSelectionRange(result.start, result.end);
      updateGutter();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const caret = textarea.selectionStart;
      const indent = autoIndent(textarea.value, caret);
      const insertion = "\n" + indent;
      textarea.value =
        textarea.value.slice(0, caret) + insertion + textarea.value.slice(textarea.selectionEnd);
      const position = caret + insertion.length;
      textarea.setSelectionRange(position, position);
      updateGutter();
    }
  });
  updateGutter();
  return { updateGutter };
}
