// A tiny, dependency-free Markdown renderer for quest lore and briefs.
// Everything is escaped first, so the output is safe to inject as HTML.

const ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ESCAPES[character]);
}

const FENCE = /\u0000FENCE(\d+)\u0000/;

export function renderMarkdown(source) {
  if (!source) return "";
  const fences = [];
  let text = escapeHtml(source).replace(/```[a-zA-Z0-9_-]*\n?([\s\S]*?)```/g, (_match, code) => {
    fences.push(`<pre class="md-code"><code>${code.replace(/\n$/, "")}</code></pre>`);
    return `\n\u0000FENCE${fences.length - 1}\u0000\n`;
  });

  text = text
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");

  const html = [];
  let list = null;
  let paragraph = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${paragraph.join("<br>")}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => {
    if (list) {
      html.push(`</${list}>`);
      list = null;
    }
  };

  for (const line of text.split("\n")) {
    const fence = line.match(FENCE);
    if (fence) {
      flushParagraph();
      closeList();
      html.push(fences[Number(fence[1])]);
      continue;
    }
    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }
    if (/^#+\s+/.test(line)) {
      flushParagraph();
      closeList();
      const level = Math.min(4, line.match(/^#+/)[0].length + 1);
      html.push(`<h${level}>${line.replace(/^#+\s+/, "")}</h${level}>`);
      continue;
    }
    const ordered = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      if (list !== "ol") {
        closeList();
        html.push("<ol>");
        list = "ol";
      }
      html.push(`<li>${ordered[1]}</li>`);
      continue;
    }
    const unordered = line.match(/^\s*[-*]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      if (list !== "ul") {
        closeList();
        html.push("<ul>");
        list = "ul";
      }
      html.push(`<li>${unordered[1]}</li>`);
      continue;
    }
    closeList();
    paragraph.push(line);
  }
  flushParagraph();
  closeList();
  return html.join("\n");
}
