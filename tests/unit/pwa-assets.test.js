import fs from "node:fs";
import { expect, test } from "vitest";

const publicFile = (name) =>
  fs.readFileSync(new URL(`../../public/${name}`, import.meta.url), "utf8");
const publicExists = (name) =>
  fs.existsSync(new URL(`../../public/${name}`, import.meta.url));

test("the manifest is valid and installable", () => {
  const manifest = JSON.parse(publicFile("manifest.webmanifest"));
  expect(manifest.name).toBe("Trailcraft");
  expect(manifest.start_url).toBe("/");
  expect(manifest.display).toBe("standalone");
  expect(manifest.theme_color).toBeTruthy();
  const sizes = manifest.icons.map((icon) => icon.sizes);
  expect(sizes).toContain("192x192");
  expect(sizes).toContain("512x512");
  for (const icon of manifest.icons)
    expect(publicExists(icon.src.replace(/^\//, ""))).toBe(true);
});

test("the shell assets and service worker exist", () => {
  for (const file of ["icon-192.png", "icon-512.png", "favicon.svg", "sw.js"])
    expect(publicExists(file)).toBe(true);
  const worker = publicFile("sw.js");
  expect(worker).toContain('addEventListener("install"');
  expect(worker).toContain('addEventListener("fetch"');
  expect(worker).toContain("caches.match");
});

test("the document links the manifest and registers the worker", () => {
  const html = fs.readFileSync(
    new URL("../../index.html", import.meta.url),
    "utf8",
  );
  expect(html).toContain('rel="manifest"');
  expect(html).toContain('rel="icon"');
  const main = fs.readFileSync(
    new URL("../../src/main.js", import.meta.url),
    "utf8",
  );
  expect(main).toContain("serviceWorker");
  expect(main).toContain("sw.js");
});
