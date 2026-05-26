// Local dev server — serves the site AND the /api/customize proxy, so the
// AI customizer works on your machine exactly like it will on Vercel.
//
//   node dev-server.mjs        →  http://127.0.0.1:5500
//
// Requires Node 18+ (uses the built-in global fetch). Zero dependencies.

import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5500;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".ico": "image/x-icon",
};

const server = http.createServer(async (req, res) => {
  // --- API proxy (mirrors api/customize.js) ---
  if (req.method === "POST" && req.url.split("?")[0] === "/api/customize") {
    const key = req.headers["x-mesh-key"];
    if (!key) {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: { message: "Missing x-mesh-key header" } }));
      return;
    }
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", async () => {
      try {
        const up = await fetch("https://api.meshapi.ai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
          body,
        });
        const txt = await up.text();
        res.writeHead(up.status, { "Content-Type": "application/json" });
        res.end(txt);
      } catch (e) {
        res.writeHead(502, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: String(e?.message || e) } }));
      }
    });
    return;
  }

  // --- static files ---
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";
  const file = normalize(join(ROOT, urlPath));
  if (!file.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n  Portfolio + Mesh API proxy running:\n  →  http://127.0.0.1:${PORT}\n`);
});
