import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { CSP_NONCE } from "./src/app/security.js";

const require = createRequire(import.meta.url);
const pyodidePackagePath = dirname(require.resolve("pyodide/package.json"));
const shouldCopyPyodide =
  process.env.NODE_ENV !== "test" &&
  process.env.PYQUEST_SKIP_STATIC_COPY !== "1";

export const PYODIDE_VERSION = "314.0.3";
export const PYODIDE_ASSETS = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

const csp = `default-src 'self';\n  script-src 'self' 'wasm-unsafe-eval';\n  worker-src 'self';\n  connect-src 'self';\n  style-src 'self' '${`'`}${CSP_NONCE}${`'`}`;
const defaultCsp = `${csp};\n  font-src 'self';\n  img-src 'self' data:;\n  object-src 'none';\n  base-uri 'none';\n  frame-ancestors 'none';\n  form-action 'none'`.replaceAll(
  "\n",
  " ",
);

export default defineConfig({
  build: {
    assetsDir: "assets",
  },
  plugins: [
    ...(shouldCopyPyodide
      ? [
          viteStaticCopy({
            targets: PYODIDE_ASSETS.map((asset) => ({
              src: join(pyodidePackagePath, asset),
              dest: "assets/pyodide",
              rename: { stripBase: true },
            })),
          }),
        ]
      : []),
  ],
  server: {
    host: "127.0.0.1",
    port: 4173,
    headers: {
      "Content-Security-Policy": defaultCsp,
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    headers: {
      "Content-Security-Policy": defaultCsp,
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  },
});
