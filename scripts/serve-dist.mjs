// Serves dist/ the way Cloudflare Pages does, for the smoke test and for a local look at a build:
//   /about redirects (308) to /about/, which serves about/index.html; unknown paths get 404.html
//   with a 404 status; and the headers from dist/_headers go on every response.
//
//   node scripts/serve-dist.mjs [port]     (default 4173)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("dist");
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

/** Rules from _headers: a URL pattern (only a trailing * is supported) and its headers. */
function readHeaderRules() {
  const file = path.join(root, "_headers");
  if (!fs.existsSync(file)) return [];
  const rules = [];
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) rules.push({ pattern: line.trim(), headers: {} });
    else if (rules.length) {
      const i = line.indexOf(":");
      rules.at(-1).headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return rules;
}
const rules = readHeaderRules();
const matches = (pattern, url) => (pattern.endsWith("*") ? url.startsWith(pattern.slice(0, -1)) : url === pattern);

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "");
  const full = path.join(root, clean);
  if (!full.startsWith(root)) return null;
  for (const candidate of [full, path.join(full, "index.html"), `${full}.html`]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const urlPath = url.pathname;
    // A page folder asked for without its slash: send the browser to the slash URL, like Cloudflare.
    const folder = path.join(root, decodeURIComponent(urlPath));
    if (!urlPath.endsWith("/") && folder.startsWith(root) && fs.existsSync(path.join(folder, "index.html"))) {
      res.writeHead(308, { Location: `${urlPath}/${url.search}` });
      res.end();
      return;
    }
    let file = urlPath.endsWith("/_headers") ? null : resolve(urlPath);
    let status = 200;
    if (!file) {
      file = path.join(root, "404.html");
      status = 404;
    }
    for (const rule of rules) if (matches(rule.pattern, urlPath)) for (const [k, v] of Object.entries(rule.headers)) res.setHeader(k, v);
    res.setHeader("Content-Type", types[path.extname(file)] ?? "application/octet-stream");
    res.writeHead(status);
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`dist/ on http://localhost:${port}`));
