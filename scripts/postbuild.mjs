// After `react-router build`: publish build/client as dist/ (the folder Cloudflare Pages serves),
// add a 404 page, and write sitemap.xml and robots.txt from the pages that were pre-rendered.
import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://alvie.dev";
const from = path.join("build", "client");
const to = "dist";

fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });

// Unknown URLs: Cloudflare Pages serves 404.html with a 404 status. It's the client app's empty
// shell, which boots and shows the 404 page (with Sunny's game) for whatever URL was asked for.
fs.renameSync(path.join(to, "__spa-fallback.html"), path.join(to, "404.html"));

// Every pre-rendered page is a folder with an index.html in it.
function pages(dir, url = "/") {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) found.push(...pages(path.join(dir, entry.name), `${url}${entry.name}/`));
    else if (entry.name === "index.html") found.push(url === "/" ? "/" : url.slice(0, -1));
  }
  return found;
}
const english = pages(to).filter((p) => p !== "/es" && !p.startsWith("/es/"));
const spanish = (p) => (p === "/" ? "/es" : `/es${p}`);

// Cloudflare Pages serves each page at its folder URL (/about/) and redirects /about there.
const url = (p) => SITE_URL + (p.endsWith("/") ? p : `${p}/`);

const urls = english
  .sort()
  .flatMap((p) => [p, spanish(p)].map((loc) => ({ loc, en: p, es: spanish(p) })))
  .map(
    ({ loc, en, es }) => `  <url>
    <loc>${url(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${url(es)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(en)}"/>
  </url>`,
  );

fs.writeFileSync(
  path.join(to, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
);
fs.writeFileSync(path.join(to, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`postbuild: ${english.length * 2} pages in the sitemap, dist/ ready`);
