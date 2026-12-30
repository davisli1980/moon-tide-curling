// MOON TIDE CURLING — entry point (Node 22+, no dependencies).
// Serves the static game in ./game for local play-testing.
// The game itself also runs offline by opening game/index.html directly.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "game");
const port = Number(process.env.PORT ?? 8080);

createServer(async (req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  const file = path === "/" ? "index.html" : path.replace(/^\/+/, "");
  try {
    const body = await readFile(join(root, file));
    res.writeHead(200, { "content-type": file.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end("not found");
  }
}).listen(port, () => console.log(`MOON TIDE CURLING at http://localhost:${port}`));
