import { toggleTabFocusMode } from "@codemirror/commands";
import { keymap } from "@codemirror/view";

export function insertFourSpaces(view) {
  view.dispatch(view.state.replaceSelection("    "));
  return true;
}

export function removeFourSpaces(view) {
  const { doc, selection } = view.state;
  const startLine = doc.lineAt(selection.main.from).number;
  const endLine = doc.lineAt(selection.main.to).number;
  const changes = [];
  for (let lineNumber = startLine; lineNumber <= endLine; lineNumber += 1) {
    const line = doc.line(lineNumber);
    const indentation = line.text.match(/^ {1,4}/)?.[0];
    if (indentation) {
      changes.push({ from: line.from, to: line.from + indentation.length });
    }
  }
  if (changes.length > 0) {
    view.dispatch({ changes });
  }
  return true;
}

export function createEditorKeymap({ onRun, onTabFocusModeChange }) {
  let tabFocusMode = false;
  return keymap.of([
    {
      key: "Mod-Enter",
      run: () => {
        onRun?.();
        return true;
      },
    },
    { key: "Tab", run: insertFourSpaces },
    { key: "Shift-Tab", run: removeFourSpaces },
    {
      key: "Ctrl-m",
      run: (view) => {
        toggleTabFocusMode(view);
        tabFocusMode = !tabFocusMode;
        onTabFocusModeChange?.(tabFocusMode);
        return true;
      },
    },
  ]);
}
