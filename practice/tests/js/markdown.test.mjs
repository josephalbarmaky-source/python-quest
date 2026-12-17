import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, renderMarkdown } from "../../server/static/js/markdown.js";

test("escapeHtml escapes dangerous characters", () => {
  assert.equal(escapeHtml(`<script>alert("x")</script>`), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  assert.equal(escapeHtml("a & b 'c'"), "a &amp; b &#39;c&#39;");
});

test("renders paragraphs", () => {
  const html = renderMarkdown("one\ntwo\n\nthree");
  assert.match(html, /<p>one<br>two<\/p>/);
  assert.match(html, /<p>three<\/p>/);
});

test("renders inline code and emphasis", () => {
  const html = renderMarkdown("Use `print()` and **be bold** or *italic*.");
  assert.match(html, /<code>print\(\)<\/code>/);
  assert.match(html, /<strong>be bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
});

test("renders fenced code blocks verbatim", () => {
  const html = renderMarkdown("Look:\n\n```python\nprint('<hi>')\n```\n\nDone.");
  assert.match(html, /<pre class="md-code"><code>print\(&#39;&lt;hi&gt;&#39;\)<\/code><\/pre>/);
  assert.match(html, /<p>Look:<\/p>/);
  assert.match(html, /<p>Done\.<\/p>/);
});

test("renders unordered and ordered lists", () => {
  const html = renderMarkdown("- one\n- two\n\n1. first\n2. second");
  assert.match(html, /<ul>\s*<li>one<\/li>\s*<li>two<\/li>\s*<\/ul>/);
  assert.match(html, /<ol>\s*<li>first<\/li>\s*<li>second<\/li>\s*<\/ol>/);
});

test("never lets raw html through", () => {
  const html = renderMarkdown("<img src=x onerror=alert(1)>");
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;img"));
});

test("hostile payloads never become raw tags", () => {
  const payloads = [
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>",
    "```\n<script>alert(1)</script>\n```",
    "`<b>bold?</b>`",
    "**<i>italic?</i>**",
    "- <svg onload=alert(1)>",
    "> <iframe src=javascript:alert(1)>",
  ];
  for (const payload of payloads) {
    const html = renderMarkdown(payload);
    assert.ok(!/<script|<img|<svg|<iframe|<b>|<i>/i.test(html), `${payload} produced ${html}`);
  }
});

test("empty input", () => {
  assert.equal(renderMarkdown(""), "");
  assert.equal(renderMarkdown(null), "");
});
