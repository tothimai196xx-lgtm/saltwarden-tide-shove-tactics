// Tiny static server for local play: node serve.ts  ->  http://localhost:8137
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const types: Record<string, string> = {
  ".html": "text/html", ".jpg": "image/jpeg", ".png": "image/png",
  ".json": "application/json", ".md": "text/plain",
};
createServer((req, res) => {
  const path = normalize(decodeURIComponent((req.url || "/").split("?")[0]));
  const rel = path === "/" ? "game/index.html" : path.replace(/^\/+/, "");
  const file = join(root, rel);
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404); res.end("not found"); return; }
  const ext = file.slice(file.lastIndexOf("."));
  res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(8137, () => console.log("SALTWARDEN at http://localhost:8137"));
