// Static integrity checks for the browser app: no broken import paths, no dead
// modules, no missing assets referenced from index.html.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const JS_ROOT = join(ROOT, "server/static/js");

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const files = walk(JS_ROOT).filter((file) => file.endsWith(".js"));

test("index.html references existing local assets", () => {
  const html = readFileSync(join(ROOT, "server/static/index.html"), "utf8");
  const refs = [...html.matchAll(/(?:src|href)="(\/static\/[^"]+)"/g)].map((match) => match[1]);
  assert.ok(refs.length >= 2, "expected a stylesheet and a module script");
  for (const ref of refs) {
    const path = join(ROOT, "server/static", ref.replace("/static/", ""));
    assert.ok(existsSync(path), `${ref} should exist`);
  }
});

test("every relative import resolves", () => {
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/from\s+["'](\.[^"']+)["']/g)) {
      const target = resolve(dirname(file), match[1]);
      assert.ok(existsSync(target), `${file} imports missing ${match[1]}`);
    }
  }
});

test("every module is reachable from app.js", () => {
  const seen = new Set();
  const visit = (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/from\s+["'](\.[^"']+)["']/g)) {
      const target = resolve(dirname(file), match[1]);
      if (existsSync(target)) visit(target);
    }
  };
  visit(join(JS_ROOT, "app.js"));
  const unreachable = files.filter((file) => !seen.has(file)).map((file) => file.replace(ROOT + "/", ""));
  assert.deepEqual(unreachable, [], "dead modules should be imported or removed");
});

test("the stylesheet has balanced braces", () => {
  const css = readFileSync(join(ROOT, "server/static/css/style.css"), "utf8");
  const open = (css.match(/{/g) || []).length;
  const close = (css.match(/}/g) || []).length;
  assert.equal(open, close);
  assert.ok(open > 100, "theme should be substantial");
});
