import { el, button, iconButton } from "./dom.js";
import { SYMBOL_KEYS } from "../editor/code-keys.js";

// Two rows of tap keys above the code: words from the mission, then symbols.
export function createKeyBar(host, { onInsert, onUndo }) {
  const d = host.ownerDocument;
  const words = el(d, "div", "", "key-row");
  const symbols = el(d, "div", "", "key-row");
  // Keeps the phone keyboard open while a key is tapped.
  host.addEventListener("mousedown", (event) => event.preventDefault());
  const key = ({ label, name, insert = label }, className) => {
    const node = button(d, label, () => onInsert(insert), className);
    node.setAttribute("aria-label", `Insert ${name ?? label}`);
    return node;
  };
  symbols.append(
    iconButton(d, "undo", "Undo", onUndo, "code-key"),
    ...SYMBOL_KEYS.map((item) => key(item, "code-key")),
  );
  host.replaceChildren(words, symbols);
  let shown = "";
  return {
    setWords(items) {
      const signature = JSON.stringify(items);
      if (signature === shown) return;
      shown = signature;
      words.replaceChildren(
        ...items.map((item) => key(item, "code-key is-word")),
      );
      words.scrollLeft = 0;
    },
  };
}
