// Saves the posts from the Substack feed into src/data/substack.json, which the blog page and Home
// read. The file is committed, so builds never depend on Substack being up. It's refreshed by
// .github/workflows/substack.yml on a schedule, or by hand with `npm run substack`.
//
// SUBSTACK_FEED overrides the feed URL (handy for testing against another publication).
import fs from "node:fs";

const FEED = process.env.SUBSTACK_FEED ?? "https://alviedev.substack.com/feed";
const OUT = "src/data/substack.json";

const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“" };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => named[n.toLowerCase()] ?? m);

/** The text of <tag>…</tag> in an item, with CDATA unwrapped and entities decoded. */
function field(item, tag) {
  const m = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  if (!m) return "";
  return decode(m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1")).trim();
}

let xml;
try {
  const res = await fetch(FEED, { headers: { "user-agent": "alvie.dev site build" }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  xml = await res.text();
} catch (err) {
  // Keep the last saved posts rather than emptying the blog because Substack had a bad moment.
  console.warn(`substack: couldn't read ${FEED} (${err.message}); keeping ${OUT} as it is.`);
  process.exit(0);
}

const posts = xml
  .split("<item>")
  .slice(1)
  .map((item) => {
    const date = new Date(field(item, "pubDate"));
    const cover = item.match(/<enclosure[^>]*url="([^"]+)"[^>]*type="image\//)?.[1];
    return {
      title: field(item, "title"),
      url: field(item, "link"),
      date: Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10),
      subtitle: field(item, "description"),
      ...(cover ? { cover: decode(cover) } : {}),
    };
  })
  .filter((p) => p.title && p.url.startsWith("https://"))
  .sort((a, b) => b.date.localeCompare(a.date));

const next = `${JSON.stringify(posts, null, 2)}\n`;
const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
if (next === before) {
  console.log(`substack: ${posts.length} posts, no change.`);
} else {
  fs.writeFileSync(OUT, next);
  console.log(`substack: ${posts.length} posts saved to ${OUT}.`);
}
