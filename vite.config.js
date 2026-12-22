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

function normalizedModuleId(id) {
  return id.replaceAll("\\", "/");
}

function appChunkName(id) {
  const moduleId = normalizedModuleId(id);
  if (
    moduleId.includes("/node_modules/@codemirror/") ||
    moduleId.includes("/node_modules/@lezer/") ||
    moduleId.includes("/node_modules/codemirror/") ||
    moduleId.includes("/node_modules/style-mod/")
  ) {
    return "codemirror";
  }
  return undefined;
}

function workerChunkName(id) {
  return normalizedModuleId(id).includes("/node_modules/pyodide/")
    ? "pyodide"
    : undefined;
}

export const PYODIDE_VERSION = "314.0.3";
export const PYODIDE_ASSETS = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

// The chat may reach a model server on this computer, and nothing else.
const LOCAL_MODEL_SOURCES = "http://127.0.0.1:* http://localhost:*";
const csp = `default-src 'self';\n  script-src 'self' 'wasm-unsafe-eval';\n  worker-src 'self';\n  connect-src 'self' ${LOCAL_MODEL_SOURCES};\n  style-src 'self' 'nonce-${CSP_NONCE}'`;
const defaultCsp =
  `${csp};\n  font-src 'self';\n  img-src 'self' data:;\n  object-src 'none';\n  base-uri 'none';\n  frame-ancestors 'none';\n  form-action 'none'`.replaceAll(
    "\n",
    " ",
  );

export default defineConfig({
  test: {
    exclude: [
      "**/node_modules/**",
      "tests/browser/**",
      "practice/**",
      "Recovery/**",
    ],
  },
  build: {
    assetsDir: "assets",
    manifest: true,
    rolldownOptions: {
      output: {
        manualChunks: appChunkName,
      },
    },
  },
  worker: {
    format: "es",
    rolldownOptions: {
      output: {
        manualChunks: workerChunkName,
      },
    },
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
    strictPort: true,
    fs: {
      // Keep the Vite defaults alongside local-only project data.
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem,key,p12,pfx,cer,der}",
        ".npmrc",
        ".yarnrc.yml",
        "**/.git/**",
        "**/Recovery/**",
        "**/*saved-work*.json",
        "**/.trailcraft/**",
        "**/practice/saves/**",
      ],
    },
    hmr: process.env.TRAILCRAFT_QA_STABLE === "1" ? false : undefined,
    host: "127.0.0.1",
    port: 14173,
    headers: {
      "Content-Security-Policy": defaultCsp,
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Cache-Control": "no-store",
    },
  },
  preview: {
    strictPort: true,
    host: "127.0.0.1",
    port: 14173,
    headers: {
      "Content-Security-Policy": defaultCsp,
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Cache-Control": "no-store",
    },
  },
});
