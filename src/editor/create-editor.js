import { history, historyKeymap, defaultKeymap } from "@codemirror/commands";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { search, searchKeymap } from "@codemirror/search";
import { Compartment, EditorState } from "@codemirror/state";
import {
  bracketMatching,
  defaultHighlightStyle,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { python } from "@codemirror/lang-python";
import {
  EditorView,
  drawSelection,
  lineNumbers,
  highlightActiveLine,
  keymap,
} from "@codemirror/view";
import { CSP_NONCE } from "../app/security.js";
import { createEditorKeymap } from "./keymap.js";

const editorTheme = EditorView.theme({
  "&": {
    minHeight: "260px",
    border: "1px solid var(--editor-border)",
    backgroundColor: "var(--editor-surface)",
    color: "var(--editor-content)",
  },
  ".cm-content": {
    fontFamily: '"IBM Plex Mono", monospace',
    padding: "12px 0",
  },
  ".cm-content span": {
    color: "var(--editor-syntax)",
  },
  ".cm-gutters": {
    borderRight: "1px solid var(--editor-border)",
    backgroundColor: "var(--editor-gutter)",
    color: "var(--editor-gutter-text)",
  },
  ".cm-activeLine": { backgroundColor: "var(--editor-active-line)" },
  ".cm-cursor": { borderLeftColor: "var(--editor-cursor)" },
  ".cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
    {
      backgroundColor: "var(--editor-selection)",
    },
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
      bracketMatching(),
      syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
      highlightActiveLine(),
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
