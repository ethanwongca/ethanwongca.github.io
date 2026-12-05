// Local preview at http://localhost:3000 (or the next free port). Recompiles TypeScript on save; files in
// public/ are served straight from public/, so HTML and CSS edits show on refresh without a rebuild. That
// index.html isn't pre-rendered, so main.ts renders the content in the browser; `npm run build` shows the real output.
import { spawn, type ChildProcess } from "node:child_process";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { build, out, root, tsc } from "./build.ts";

const firstPort = Number(process.env.PORT ?? 3000);
const TYPES: Record<string, string> = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".txt": "text/plain",
};
const dirs = [join(root, "public"), out];

const server = createServer((req, res) => {
  let url = normalize(decodeURIComponent((req.url ?? "/").split("?")[0] ?? "/"));
  if (url.endsWith("/")) url += "index.html";
  const file = dirs.map((d) => join(d, url)).find((f) => dirs.some((d) => f.startsWith(d)) && existsSync(f) && statSync(f).isFile());
  const path = file ?? join(root, "public", "404.html");
  res.writeHead(file ? 200 : 404, { "Content-Type": TYPES[extname(path)] ?? "application/octet-stream", "Cache-Control": "no-store" });
  createReadStream(path).pipe(res);
});

let watcher: ChildProcess | undefined;
let port = firstPort;

// Port taken (e.g. another preview is running)? Try the next one instead of crashing.
server.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code !== "EADDRINUSE" || port >= firstPort + 10) throw err;
  console.log(`Port ${port} is in use, trying ${port + 1}…`);
  server.listen(++port);
});

// Build and start watching only once the server is up, so a failed start leaves nothing running behind.
server.on("listening", async () => {
  await build();
  watcher = spawn(process.execPath, [tsc, "-p", root, "--watch", "--preserveWatchOutput"], { stdio: "inherit" });
  console.log(`\nPreview: http://localhost:${port}  (Ctrl+C to stop)\n`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    watcher?.kill();
    process.exit(0);
  });
}

server.listen(port);
