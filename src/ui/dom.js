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
export function icon(document, name) {
  const paths = {
    home: "m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8",
    search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6",
    flame:
      "M12 2c2 6-3 6-1 10 2-1 3-3 3-5 4 3 6 6 5 10-1 4-5 6-9 5-4-1-6-5-5-9 0-3 3-5 4-8-1 4 0 5 1 6 2-4 3-6 2-9Z",
    trophy:
      "M7 3h10v7a5 5 0 0 1-10 0V3Zm0 2H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 3v6m-5 0h10",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
    calendar: "M4 5h16v16H4V5Zm3-3v6m10-6v6M4 10h16m-12 4h2m4 0h2m-8 4h2m4 0h2",
    target: "M20 11a8 8 0 1 1-7-7m-1 4a4 4 0 1 0 4 4m-4 0 9-9m-5 0h5v5",
    play: "m8 4 12 8-12 8V4Z",
    learn: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16",
    trail: "m3 19 6-12 4 7 3-5 5 10H3ZM9 7V3h5l-2 2 2 2H9",
    shelf: "M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3V4Zm9 2v15",
    notes: "M5 3h10l4 4v14H5V3Zm10 0v5h4M8 12h8m-8 4h6",
    mastery: "M4 13h3v8H4v-8Zm7-9h3v17h-3V4Zm7 5h3v12h-3V9Z",
    portfolio: "M9 6V3h6v3M3 6h18v15H3V6Zm0 6 9 3 9-3m-9 0v4",
    settings:
      "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2-5h4l1 3 3 1 3 3v4l-3 1-1 3-3 3h-4l-1-3-3-1-3-3v-4l3-1 1-3 3-3Z",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    check: "m5 12 4 4L19 6",
    lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5V10Zm7 4v3",
    spark: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z",
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", paths[name] ?? paths.spark);
  svg.append(path);
  return svg;
}
