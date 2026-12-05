// Builds the deployable site into build/: public/ is copied as-is, src/*.ts compiles to build/js/, and the
// site's content is rendered into index.html so it's in the page source (for search engines and link previews).
import { spawnSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

export const root = fileURLToPath(new URL("..", import.meta.url));
export const out = `${root}build`;
export const tsc = createRequire(import.meta.url).resolve("typescript/bin/tsc");

export async function build(): Promise<void> {
  rmSync(out, { recursive: true, force: true });
  cpSync(`${root}public`, out, { recursive: true });
  const { status } = spawnSync(process.execPath, [tsc, "-p", root], { stdio: "inherit" });
  if (status !== 0) process.exit(status ?? 1);
  await prerender();
  bustCaches(Date.now().toString(36));
}

// Fill index.html's empty sidebar, nav and content with the same HTML main.ts would render, using the
// modules tsc just compiled. The email is left out (main.ts adds it in the browser) to keep it from scrapers.
async function prerender(): Promise<void> {
  const load = (module: string) => import(pathToFileURL(`${out}/js/${module}`).href);
  const [{ PROFILE }, { renderSidebar }, { renderNav, renderPages }] = await Promise.all([
    load("content.js"), load("render/sidebar.js"), load("render/site.js"),
  ]);
  const fill: Record<string, string> = {
    '<aside class="sidebar" id="sidebar"></aside>': `<aside class="sidebar" id="sidebar">${renderSidebar(PROFILE)}</aside>`,
    '<nav class="nav" id="nav" aria-label="Sections"></nav>': `<nav class="nav" id="nav" aria-label="Sections">${renderNav()}</nav>`,
    '<main class="content" id="content"></main>': `<main class="content" id="content">${renderPages()}</main>`,
  };
  const path = `${out}/index.html`;
  let html = readFileSync(path, "utf8");
  for (const [empty, filled] of Object.entries(fill)) {
    if (!html.includes(empty)) throw new Error(`index.html is missing ${empty}`);
    html = html.replace(empty, () => filled);  // a function, so "$" in the content isn't read as a pattern
  }
  writeFileSync(path, html);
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
  await build();
  console.log("Built site in build/");
}
