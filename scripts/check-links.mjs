// Checks every outside link in the built site (dist/) still works. Run `npm run build` first.
// Used by .github/workflows/links.yml once a week; run it locally with `npm run check-links`.
//
// A link counts as broken on a 404/410, any 5xx, or no answer at all (bad domain, timeout).
// Some sites refuse automated requests (LinkedIn answers 999, others 403 or 429); those are
// listed as "couldn't check" but don't fail the run, since the link is usually fine.
import fs from "node:fs";
import path from "node:path";

const DIST = "dist";
const TIMEOUT_MS = 15_000;
const CONCURRENCY = 6;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

if (!fs.existsSync(DIST)) {
  console.error("No dist/ folder. Run `npm run build` first.");
  process.exit(2);
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith(".html") ? [p] : [];
  });
}

// url -> set of pages it appears on
const links = new Map();
for (const file of htmlFiles(DIST)) {
  const html = fs.readFileSync(file, "utf8");
  const page = "/" + path.relative(DIST, file).replaceAll("\\", "/").replace(/index\.html$/, "");
  for (const [, raw] of html.matchAll(/\b(?:href|src)="(https?:\/\/[^"]+)"/g)) {
    const url = raw.replaceAll("&amp;", "&");
    const host = new URL(url).hostname;
    if (host === "alvie.dev" || host.endsWith(".alvie.dev")) continue; // our own pages: the smoke test covers them
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(page);
  }
}

async function request(url, method) {
  const res = await fetch(url, {
    method,
    redirect: "follow",
    headers: { "user-agent": UA, accept: "text/html,*/*" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  res.body?.cancel();
  return res.status;
}

async function check(url) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      // Some servers don't support HEAD, or answer it differently, so fall back to GET.
      let status = await request(url, "HEAD");
      if (status >= 400) status = await request(url, "GET");
      if (status < 400) return { status, result: "ok" };
      if ([401, 403, 429, 999].includes(status)) return { status, result: "blocked" };
      if (status >= 500 && attempt === 0) continue; // one retry for a server hiccup
      return { status, result: "broken" };
    } catch (err) {
      lastError = err;
    }
  }
  return { status: lastError?.cause?.code ?? lastError?.name ?? "error", result: "broken" };
}

const urls = [...links.keys()].sort();
const results = new Map();
let next = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      results.set(url, await check(url));
    }
  }),
);

const by = (r) => urls.filter((u) => results.get(u).result === r);
const broken = by("broken");
const blocked = by("blocked");
const pagesOf = (u) => [...links.get(u)].sort().join(", ");

console.log(`Checked ${urls.length} outside links: ${urls.length - broken.length - blocked.length} ok, ` +
  `${blocked.length} couldn't check, ${broken.length} broken.`);
if (blocked.length) {
  console.log("\nCouldn't check (the site refuses automated requests):");
  for (const u of blocked) console.log(`  ${results.get(u).status}  ${u}`);
}
if (broken.length) {
  console.log("\nBroken:");
  for (const u of broken) console.log(`  ${results.get(u).status}  ${u}\n        on ${pagesOf(u)}`);
  process.exit(1);
}
