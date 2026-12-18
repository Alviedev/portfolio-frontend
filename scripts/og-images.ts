/**
 * Draws the link-preview images (1200×630) into public/og/: one site card per language, one per
 * case study per language, and one per blog post. Run it after adding a post or changing a post's
 * title, or a case study's title or tagline:
 *
 *   npm run og
 *
 * It uses the Playwright Chromium the smoke test uses (`npx playwright install chromium` once).
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { caseStudies } from "../src/site/caseStudies";
import { ui } from "../src/i18n/ui";
import type { Lang } from "../src/i18n/paths";
import type { BlogPost } from "../src/types/post";

const root = process.cwd();
// Inlined as data URIs: a page built from a string can't load file:// URLs.
const file = (p: string) => {
  const type = p.endsWith(".svg") ? "image/svg+xml" : "font/woff2";
  return `data:${type};base64,${fs.readFileSync(path.join(root, p)).toString("base64")}`;
};
const outDir = path.join(root, "public", "og");
fs.mkdirSync(outDir, { recursive: true });

const fonts = `
  @font-face { font-family: "Bricolage"; font-weight: 200 800;
    src: url(${file("node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")}) format("woff2"); }
  @font-face { font-family: "Caveat"; font-weight: 700;
    src: url(${file("node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff2")}) format("woff2"); }`;

const sunny = file("public/favicon.svg");
const colors = { blue: "#2448d8", red: "#d13a24" } as Record<string, string>;
const stripes = ["#d13a24", "#f6b526", "#17804a", "#2448d8"]
  .map((c) => `<div style="height:14px;background:${c};border-top:3px solid #1e1b18"></div>`)
  .join("");

function page(body: string, background: string) {
  return `<!doctype html><html><head><style>
    ${fonts}
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; overflow: hidden; font-family: Bricolage, sans-serif; color: #1e1b18; ${background} }
    .hand { font-family: Caveat, cursive; }
  </style></head><body>${body}</body></html>`;
}

const gridPaper = `background-color:#fffcf4;background-image:linear-gradient(to right,rgb(30 27 24/.07) 1px,transparent 1px),linear-gradient(to bottom,rgb(30 27 24/.07) 1px,transparent 1px);background-size:36px 36px;`;

function siteCard(lang: Lang) {
  const role = lang === "es" ? "Ingeniero de software y<br>desarrollador de videojuegos" : "Software engineer<br>&amp; game developer";
  return page(
    `<div style="position:relative;height:100%;display:flex;flex-direction:column">
      <div style="flex:1;display:flex;align-items:center;justify-content:space-between;padding:0 90px">
        <div>
          <p class="hand" style="font-size:56px;color:#d13a24;transform:rotate(-2deg)">${ui["home.hello"][lang]}</p>
          <h1 style="font-size:124px;line-height:.92;font-weight:800;letter-spacing:-.02em"><span style="font-size:200px;background:linear-gradient(transparent 58%,#f6b526 58%,#f6b526 92%,transparent 92%)">Alvie</span></h1>
          <p style="margin-top:34px;font-size:36px;font-weight:700;line-height:1.2">${role}</p>
        </div>
        <div style="position:relative;width:360px;height:360px">
          <div style="position:absolute;inset:10px;border-radius:50%;background:#b9a8ee;border:4px solid #1e1b18"></div>
          <img src="${sunny}" style="position:absolute;inset:50px;width:260px;height:260px;filter:drop-shadow(8px 8px 0 #1e1b18)">
        </div>
      </div>
      <p style="position:absolute;right:90px;bottom:84px;font-size:30px;font-weight:700">alvie.dev</p>
      ${stripes}
    </div>`,
    gridPaper,
  );
}

function caseCard(study: (typeof caseStudies)[number], lang: Lang) {
  const t = (x: string | { en: string; es: string }) => (typeof x === "string" ? x : x[lang]);
  const color = colors[study.accent] ?? "#2448d8";
  return page(
    `<div style="height:100%;padding:70px 90px;display:flex;flex-direction:column;color:#fffcf4">
      <p class="hand" style="font-size:52px;transform:rotate(-1deg)">${ui["caseStudy.label"][lang]}</p>
      <h1 style="font-size:104px;line-height:.95;font-weight:800;letter-spacing:-.02em;max-width:1000px">${t(study.title)}</h1>
      <p style="margin-top:28px;font-size:36px;font-weight:600;line-height:1.3;max-width:960px">${t(study.tagline)}</p>
      <div style="flex:1"></div>
      <div style="display:flex;align-items:center;gap:18px">
        <img src="${sunny}" style="width:64px;height:64px">
        <p style="font-size:32px;font-weight:700">Alvie · alvie.dev</p>
      </div>
    </div>`,
    `background-color:${color};background-image:repeating-linear-gradient(-45deg,rgb(255 252 244/.09) 0 3px,transparent 3px 26px);`,
  );
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const postsDir = path.join(root, "src", "data", "posts");
const posts: BlogPost[] = fs
  .readdirSync(postsDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(postsDir, f), "utf8")));

/** A post card: paper, the title big, its tags, and the blog's leaf-green stripe. */
function postCard(post: BlogPost) {
  const lang = post.lang ?? "en";
  const date = new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    .format(new Date(`${post.date}T00:00:00Z`));
  const size = post.title.length > 48 ? 72 : post.title.length > 28 ? 88 : 104;
  const tags = post.tags
    .map((t) => `<span style="border:3px solid #1e1b18;border-radius:999px;padding:4px 18px;background:#ebe2cd">${escapeHtml(t)}</span>`)
    .join("");
  return page(
    `<div style="position:relative;height:100%;display:flex;flex-direction:column">
      <div style="height:26px;background:#17804a;border-bottom:4px solid #1e1b18"></div>
      <div style="flex:1;padding:56px 90px 0;display:flex;flex-direction:column">
        <p class="hand" style="font-size:52px;color:#d13a24;transform:rotate(-1deg)">${lang === "es" ? "Del blog" : "From the blog"}</p>
        <h1 lang="${lang}" style="margin-top:6px;font-size:${size}px;line-height:1;font-weight:800;letter-spacing:-.02em;max-width:1020px">${escapeHtml(post.title)}</h1>
        <div style="margin-top:30px;display:flex;gap:14px;font-size:26px;font-weight:700">${tags}</div>
        <div style="flex:1"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:56px">
          <div style="display:flex;align-items:center;gap:18px">
            <img src="${sunny}" style="width:64px;height:64px">
            <p style="font-size:32px;font-weight:700">Alvie · alvie.dev</p>
          </div>
          <p style="font-size:28px;font-weight:700;color:#57504a">${date}</p>
        </div>
      </div>
    </div>`,
    gridPaper,
  );
}

const cards: [string, string][] = [];
for (const post of posts) cards.push([`blog-${post.id}.png`, postCard(post)]);
for (const lang of ["en", "es"] as const) {
  cards.push([`site-${lang}.png`, siteCard(lang)]);
  for (const study of caseStudies) cards.push([`${study.id}-${lang}.png`, caseCard(study, lang)]);
}

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of cards) {
  await tab.setContent(html, { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: path.join(outDir, name) });
  console.log(`og: ${name}`);
}
await browser.close();
