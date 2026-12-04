// Builds the deployable site into build/: public/ is copied as-is, src/*.ts compiles to build/js/.
import { spawnSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";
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
}

if (import.meta.url === `file://${process.argv[1]}`) {
  build();
  console.log("Built site in build/");
}
