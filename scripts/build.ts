// Builds the deployable site into build/: public/ is copied as-is, src/*.ts compiles to build/js/.
import { spawnSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("..", import.meta.url));
export const out = `${root}build`;
export const tsc = createRequire(import.meta.url).resolve("typescript/bin/tsc");

export function build(): void {
  rmSync(out, { recursive: true, force: true });
  cpSync(`${root}public`, out, { recursive: true });
  const { status } = spawnSync(process.execPath, [tsc, "-p", root], { stdio: "inherit" });
  if (status !== 0) process.exit(status ?? 1);
  bustCaches(Date.now().toString(36));
}

// GitHub Pages caches CSS/JS for hours, so stamp every local .css/.js URL with ?v=<build id>
// (in the HTML and in the compiled modules' imports) and each deploy is fetched fresh.
function bustCaches(version: string): void {
  const stamp = (text: string, pattern: RegExp): string => text.replace(pattern, `$1$2?v=${version}$3`);
  for (const file of readdirSync(out, { recursive: true, encoding: "utf8" })) {
    const path = `${out}/${file}`;
    if (file.endsWith(".html")) {
      writeFileSync(path, stamp(readFileSync(path, "utf8"), /((?:href|src)=")((?!https?:|\/\/)[^"?]+\.(?:css|js))(")/g));
    } else if (file.endsWith(".js")) {
      writeFileSync(path, stamp(readFileSync(path, "utf8"), /((?:from\s*|import\s*\(\s*)["'])(\.{1,2}\/[^"'?]+\.js)(["'])/g));
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  build();
  console.log("Built site in build/");
}
