import { ICON_PATHS } from "./icons.js";

export function el(document, tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
export function button(
  document,
  text,
  onClick,
  className = "secondary-button",
) {
  const node = el(document, "button", text, className);
  node.type = "button";
  node.onclick = onClick;
  return node;
}
export function list(document, items, ordered = false) {
  const node = el(document, ordered ? "ol" : "ul");
  for (const text of items) node.append(el(document, "li", text));
  return node;
}
// Turns `code` in authored text into code elements. Text nodes only, so a
// lesson can never inject markup.
export function richText(document, tag, text, className = "") {
  const node = el(document, tag, "", className);
  text.split(/`([^`]+)`/).forEach((part, index) => {
    if (!part) return;
    node.append(
      index % 2 ? el(document, "code", part) : document.createTextNode(part),
    );
  });
  return node;
}
export function icon(document, name) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("icon");
  const path = document.createElementNS(namespace, "path");
  path.setAttribute("fill-rule", "evenodd");
  path.setAttribute("d", ICON_PATHS[name] ?? ICON_PATHS.info);
  svg.append(path);
  return svg;
}
export function iconButton(document, name, label, onClick, className = "") {
  const node = button(
    document,
    "",
    onClick,
    `icon-button${className ? ` ${className}` : ""}`,
  );
  node.setAttribute("aria-label", label);
  node.title = label;
  node.append(icon(document, name));
  return node;
}
