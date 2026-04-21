import { build } from "esbuild";
import { execSync } from "node:child_process";
import { rmSync, mkdirSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

const shared = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "browser",
  target: ["es2020"],
  sourcemap: true,
};

// Browser IIFE (auto-runs embed). This is what CDN users load via <script>.
await build({
  ...shared,
  outfile: "dist/thelematime.min.js",
  format: "iife",
  globalName: "ThelemaTime",
  minify: true,
  entryPoints: ["src/browser.ts"],
});

// ESM for bundlers
await build({
  ...shared,
  outfile: "dist/thelematime.mjs",
  format: "esm",
});

// CJS for Node consumers
await build({
  ...shared,
  outfile: "dist/thelematime.cjs",
  format: "cjs",
});

// Type declarations
execSync("tsc --emitDeclarationOnly --declaration --outDir dist", { stdio: "inherit" });

console.log("Build complete.");
