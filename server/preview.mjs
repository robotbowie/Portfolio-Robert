import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { Readable } from "node:stream";
import { createAssistant } from "./assistant.mjs";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const port = Number(process.env.PORT || 4180);
const origin = `http://127.0.0.1:${port}`;
const assistant = createAssistant({
  apiKey: process.env.OPENAI_API_KEY?.trim(),
  model: process.env.OPENAI_MODEL || undefined,
  localModelUrl: process.env.ASSISTANT_PROVIDER === "openai" ? undefined : "http://127.0.0.1:4181",
  localModelKey: process.env.LLAMA_API_KEY,
});
const types = {
  ".html": "text/html; charset=utf-8", ".ico": "image/x-icon", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png",
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, origin);
    if (url.pathname === "/api/assistant") {
      const headers = new Headers();
      if (req.headers.origin) headers.set("origin", req.headers.origin);
      if (req.headers["content-type"]) headers.set("content-type", req.headers["content-type"]);
      const body = req.method === "POST" ? { body: Readable.toWeb(req), duplex: "half" } : {};
      const response = await assistant(new Request(origin + url.pathname, { method: req.method, headers, ...body }));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405).end();
      return;
    }
    const path = resolve(dist, "." + decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname));
    const route = relative(dist, path);
    const type = types[extname(path)];
    if (route === ".." || route.startsWith("../") || route.startsWith("..\\") || isAbsolute(route) || !type) {
      res.writeHead(404).end();
      return;
    }
    const data = await readFile(path);
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    res.end(req.method === "HEAD" ? undefined : data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () => console.log(`Portfolio preview: ${origin}/`));
