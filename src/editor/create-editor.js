import {
  history,
  historyKeymap,
  defaultKeymap,
  undo,
} from "@codemirror/commands";
import {
  closeBrackets,
  closeBracketsKeymap,
  insertBracket,
} from "@codemirror/autocomplete";
import { search, searchKeymap } from "@codemirror/search";
import { Compartment, EditorState } from "@codemirror/state";
import {
  HighlightStyle,
  bracketMatching,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { python } from "@codemirror/lang-python";
import { tags } from "@lezer/highlight";
import {
  EditorView,
  drawSelection,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
} from "@codemirror/view";
import { CSP_NONCE } from "../app/security.js";
import { spacedKey } from "./code-keys.js";
import { createEditorKeymap } from "./keymap.js";

const editorTheme = EditorView.theme({
  "&": {
    height: "100%",
    backgroundColor: "var(--editor)",
    color: "var(--editor-text)",
    fontSize: "var(--code-size)",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-code)", lineHeight: "1.5" },
  ".cm-content": { padding: "8px 0", caretColor: "var(--editor-cursor)" },
  ".cm-gutters": {
    border: "none",
    backgroundColor: "var(--editor)",
    color: "var(--editor-line-number)",
  },
  ".cm-lineNumbers .cm-gutterElement": {
    minWidth: "42px",
    padding: "0 14px 0 8px",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "transparent",
    color: "var(--editor-text)",
  },
  ".cm-activeLine": {
    backgroundColor: "transparent",
    boxShadow: "inset 0 0 0 1px var(--editor-line)",
  },
  ".cm-cursor": {
    borderLeftColor: "var(--editor-cursor)",
    borderLeftWidth: "2px",
  },
  "&.cm-focused .cm-matchingBracket": {
    backgroundColor: "transparent",
    outline: "1px solid var(--editor-line-number)",
  },
  ".cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
    { backgroundColor: "var(--editor-selection)" },
  ".cm-panels": {
    backgroundColor: "var(--chrome)",
    color: "var(--text)",
    borderColor: "var(--border)",
  },
});

// The token groups VS Code's Dark+ and Light+ themes colour in Python.
const syntaxColors = HighlightStyle.define([
  {
    tag: [tags.controlKeyword, tags.moduleKeyword, tags.operatorKeyword],
    color: "var(--syntax-control)",
  },
  {
    tag: [
      tags.definitionKeyword,
      tags.keyword,
      tags.bool,
      tags.null,
      tags.self,
      tags.special(tags.brace),
    ],
    color: "var(--syntax-keyword)",
  },
  {
    tag: [tags.string, tags.special(tags.string)],
    color: "var(--syntax-string)",
  },
  { tag: tags.number, color: "var(--syntax-number)" },
  { tag: tags.comment, color: "var(--syntax-comment)" },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.definition(tags.variableName)),
      tags.function(tags.propertyName),
    ],
    color: "var(--syntax-function)",
  },
  {
    tag: [tags.className, tags.definition(tags.className)],
    color: "var(--syntax-class)",
  },
  {
    tag: [tags.variableName, tags.propertyName],
    color: "var(--syntax-variable)",
  },
]);

// Phone keyboards turn straight quotes and dashes into typographic ones, which
// Python cannot read. They are put back as they are typed.
const TYPED = {
  "“": '"',
  "”": '"',
  "„": '"',
  "‘": "'",
  "’": "'",
  "—": "--",
  "–": "-",
  "…": "...",
};
const plainTyping = EditorView.inputHandler.of((view, from, to, text) => {
  const plain = TYPED[text];
  if (!plain || view.state.readOnly) return false;
  const { main } = view.state.selection;
  const paired =
    from === main.from && to === main.to
      ? insertBracket(view.state, plain)
      : null;
  view.dispatch(
    paired ?? {
      changes: { from, to, insert: plain },
      selection: { anchor: from + plain.length },
      userEvent: "input.type",
    },
  );
  return true;
});

export function createEditor(
  parent,
  {
    code = "",
    onChange = null,
    onDraftChange = null,
    onRun = null,
    onPositionChange = null,
    onTabFocusModeChange = null,
    onTabFocusExit = null,
    debounceMs = 400,
  } = {},
) {
  const readOnly = new Compartment();
  const editable = new Compartment();
  const wrapping = new Compartment();
  let suppressChanges = false;
  let pendingCode = null;
  let timer = null;
  let tabFocusMode = false;

  function clearTimer() {
    if (timer !== null) {
      globalThis.clearTimeout(timer);
      timer = null;
    }
  }

  function flush() {
    clearTimer();
    if (pendingCode !== null) {
      const draft = pendingCode;
      pendingCode = null;
      onDraftChange?.(draft);
    }
  }

  function scheduleDraft(nextCode) {
    onChange?.(nextCode);
    pendingCode = nextCode;
    clearTimer();
    if (onDraftChange) {
      timer = globalThis.setTimeout(flush, debounceMs);
    }
  }

  function reportPosition(editorState) {
    const head = editorState.selection.main.head;
    const line = editorState.doc.lineAt(head);
    onPositionChange?.({
      line: line.number,
      column: head - line.from + 1,
    });
  }

  const state = EditorState.create({
    doc: code,
    extensions: [
      lineNumbers(),
      drawSelection(),
      history(),
      search(),
      python(),
      indentUnit.of("    "),
      closeBrackets(),
      plainTyping,
      wrapping.of([]),
      bracketMatching(),
      syntaxHighlighting(syntaxColors),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      editorTheme,
      EditorView.cspNonce.of(CSP_NONCE),
      EditorView.contentAttributes.of({
        "aria-label": "Python code editor",
      }),
      readOnly.of(EditorState.readOnly.of(false)),
      editable.of(EditorView.editable.of(true)),
      createEditorKeymap({
        onRun,
        onTabFocusModeChange: (enabled) => {
          tabFocusMode = enabled;
          onTabFocusModeChange?.(enabled);
        },
      }),
      keymap.of([
        ...closeBracketsKeymap,
        ...defaultKeymap,
        ...historyKeymap,
        ...searchKeymap,
      ]),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && !suppressChanges) {
          scheduleDraft(update.state.doc.toString());
        }
        if (update.selectionSet || update.docChanged) {
          reportPosition(update.state);
        }
      }),
    ],
  });
  const view = new EditorView({ state, parent });
  reportPosition(view.state);
  const redirectScrollFocus = () => view.contentDOM.focus();
  const handleCrossBrowserKeys = (event) => {
    if (
      event.key === "Enter" &&
      (event.metaKey || event.ctrlKey) &&
      !event.altKey &&
      !event.shiftKey
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      view.observer.forceFlush();
      onRun?.();
      return;
    }
    if (tabFocusMode && event.key === "Tab" && !event.shiftKey) {
      if (onTabFocusExit?.() === true) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }
  };
  view.contentDOM.addEventListener("keydown", handleCrossBrowserKeys, true);
  view.scrollDOM.tabIndex = 0;
  view.scrollDOM.addEventListener("focus", redirectScrollFocus);

  return {
    view,
    getCode() {
      return view.state.doc.toString();
    },
    setCode(nextCode) {
      if (
        typeof nextCode !== "string" ||
        nextCode === view.state.doc.toString()
      ) {
        return;
      }
      suppressChanges = true;
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: nextCode },
      });
      suppressChanges = false;
    },
    // Typed as if from a keyboard, with the cursor left inside a pair.
    insert(key) {
      if (view.state.readOnly) return;
      const { main } = view.state.selection;
      const line = view.state.doc.lineAt(main.from);
      const { insert: text, remove } = spacedKey(
        view.state.sliceDoc(line.from, main.from),
        key,
      );
      const from = main.from - remove;
      const { to } = main;
      const pair = /(\(\)|""|\[\]|\{\})$/.test(text);
      const inside = view.state.sliceDoc(main.from, to);
      const split = pair ? text.length - 1 : text.length;
      view.dispatch({
        changes: {
          from,
          to,
          insert:
            text.slice(0, split) + (pair ? inside : "") + text.slice(split),
        },
        selection: { anchor: from + split + (pair ? inside.length : 0) },
        scrollIntoView: true,
        userEvent: "input.type",
      });
      view.focus();
    },
    undo() {
      undo(view);
      view.focus();
    },
    // Below the starter comment, where the first line of code belongs.
    moveToEnd() {
      view.dispatch({ selection: { anchor: view.state.doc.length } });
    },
    setWrapping(value) {
      view.dispatch({
        effects: wrapping.reconfigure(value ? EditorView.lineWrapping : []),
      });
    },
    setReadOnly(value) {
      const readOnlyValue = value === true;
      view.dispatch({
        effects: [
          readOnly.reconfigure(EditorState.readOnly.of(readOnlyValue)),
          editable.reconfigure(EditorView.editable.of(!readOnlyValue)),
        ],
      });
    },
    flush,
    focus() {
      view.focus();
    },
    destroy() {
      clearTimer();
      view.contentDOM.removeEventListener(
        "keydown",
        handleCrossBrowserKeys,
        true,
      );
      view.scrollDOM.removeEventListener("focus", redirectScrollFocus);
      view.destroy();
    },
  };
}
