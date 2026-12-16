# Site overhaul roadmap

Written 2026-12-16. Covers both sites: `alvie.dev` (pro) and `games.alvie.dev` (gamedev).

## Where things stand

- **Live:** `alvie.dev` still serves the old combined site from `main`. `games.alvie.dev` doesn't
  exist yet.
- **Built but not shipped:** the gamedev/pro split, the blog editor and the new project content are
  on `update-blog`, which hasn't been pushed.
- **Done on 2026-12-16 (quick fixes):** 0 `npm audit` findings, unused packages removed
  (framer-motion, lucide-react, three, postcss tooling), correct favicon and Apple touch icon,
  Norterrestres image 864 KB → 29 KB WebP, leftover files and the WIP `/scene` route removed,
  titles for Home and CV, a meta description per site.

## What the overhaul is for

1. **Shared links show something.** Today every link to either site previews as `Alvie` with no
   image or description, because it's a client-rendered app. This is the biggest gap.
2. **The two sites look like two different people.** Right now both use the PICO-8 theme. That
   suits the games site but undersells the pro site.
3. **The pro site shows depth, not only a list.** Cuentas Claras and the EnControl site are strong
   projects, and short cards don't show how much is in them.
4. **Nothing breaks without anyone noticing.** That means automated checks on every push.

---

## Phase 0: Ship what's already built (½ day)

Do this before anything else. It's done work that nobody can see yet.

- [ ] Push `update-blog`, open a PR to `main`, merge.
- [ ] Do the Cloudflare steps in the README in order: create the pro project, add
      `games.alvie.dev` to gamedev, move the apex domain, add the `/blog` redirect rule, add the
      optional `www` redirect.
- [ ] Check old blog links redirect: `alvie.dev/blog/kuuga-make-me-smile` →
      `games.alvie.dev/blog/kuuga-make-me-smile`.
- [ ] Optional: move the Bluesky handle to `games.alvie.dev`.

**Done when:** both domains serve their own site, and old blog URLs land on the right post.

## Phase 1: Static HTML and link previews (2–3 days)

**Recommendation:** move to React Router 7 *framework mode* with `ssr: false` and pre-rendering.
You're already on React Router 7 and Vite, so the pages and components stay as they are. What
changes is routing setup: `routes.ts` replaces `<Routes>` in `App.tsx`, and each route exports
`meta()` in place of `<Helmet>`. Every route is written out as a static HTML file at build time,
so Cloudflare Pages serves real HTML with no server.

The other options:
- **Reuse the Playwright post-build crawl from the EnControl site.** It's proven and needs the
  fewest code changes, but it's a second build step to maintain, and meta tags stay in Helmet.
- **Astro.** It's the best fit for a mostly static site, but it means a full rewrite. That's only
  worth it if Phase 2 rebuilds the design from scratch anyway.

Tasks:
- [ ] Spike: get framework mode building with the `@profile` alias, for both profiles. If the alias
      fights the framework plugin, fall back to the Playwright crawl.
- [ ] Turn routes into `routes.ts`. Profile routes come from `profile.routes` as route config
      instead of JSX.
- [ ] `meta()` for every route: title, description, canonical, `og:*`, `twitter:card`.
- [ ] An Open Graph image for each site (1200×630). Blog posts use a generated card or a cover
      image.
- [ ] `sitemap.xml` and `robots.txt` for each build, generated from the routes.
- [ ] Remove `react-helmet-async`.
- [ ] Blog: an RSS feed at `/blog/rss.xml`.

**Done when:** `curl https://alvie.dev/projects` returns the project text in the HTML, and a link
pasted into Discord, WhatsApp, LinkedIn and Bluesky shows a title, description and image.

## Phase 2: Separate visual identities (3–5 days)

Keep one codebase and one set of components, but give each profile its own theme.

- [ ] Move theme tokens into the profile: each profile sets its own CSS variables (colours, fonts,
      corner radius), and components only use semantic tokens (`--surface`, `--accent`,
      `--text-muted`) instead of `pico-*`.
- [ ] **Pro theme:** a clean sans-serif, a lighter or neutral palette, more whitespace, and a calm
      fade or no page transition. It should read as "senior engineer," not "game jam."
- [ ] **Gamedev theme:** push the PICO-8 look further: a pixel font for headings, game GIFs that
      play on hover, and the scanline transition kept.
- [ ] **Fix contrast (needed now).** Off-white on the red header (`#fff1e8` on `#ff004d`) is about
      3.5:1, and the red role text on navy on Home is also about 3.5:1. Both fail WCAG AA for text
      that size (4.5:1).
- [ ] Respect `prefers-reduced-motion`: skip the 500 ms scanline transition.
- [ ] Visible keyboard focus styles. Mark the current page in the nav (`aria-current`, `NavLink`).
- [ ] Mobile pass: header, project cards, the CV iframe (PDFs in iframes behave badly on phones,
      so show only the download button there).

**Done when:** someone who sees both sites can't tell they share code, and Lighthouse
accessibility scores 100 on both.

## Phase 3: Content (ongoing, 1–2 days to start)

### Pro (`alvie.dev`)
- [ ] **Case-study pages:** `/projects/cuentas-claras` and `/projects/encontrol-site`. Cover the
      problem, the architecture (with a diagram), the key decisions (LLM extracts, code
      calculates; integer centavos; append-only ledger), screenshots, results, and what you'd
      change. The cards on `/projects` become short teasers that link to these pages.
- [ ] Home page: feature Cuentas Claras directly, with one line plus a link to the case study.
- [ ] An Experience section or page: Globant and earlier roles, as a timeline that's easy to scan.
- [ ] Contact: add an email link, which is what recruiters look for first.
- [ ] Projects intro: a link to GitHub.
- [ ] A pro-specific CV PDF, if the shared one leads with game dev.
- [ ] Optional: a Spanish version, since you target clients in Latin America too. Do it only if
      you'll keep both languages up to date.

### Gamedev (`games.alvie.dev`)
- [ ] Download the two itch.io images that are linked directly and serve them from the site.
- [ ] Give each game a GIF or short clip, and its jam placement if it had one.
- [ ] Blog: a `[youtube]` BBCode tag that embeds video (the Kuuga post ends with a bare link),
      optional cover images, and remove the leftover indentation in post JSON.
- [ ] About: decide whether "I act cool, might be cool too." stays. Recruiters can reach this site
      through the footer link.

## Phase 4: Checks and upkeep (1 day)

- [ ] **GitHub Actions on every PR:** lint, `tsc`, both builds, and a check that each build
      contains nothing from the other profile. This automates the "grep each output" step in the
      README.
- [ ] **Playwright smoke test:** every route on both builds renders, has a title and description,
      and has no console errors. Check broken links on a schedule.
- [ ] Renovate or Dependabot, grouped weekly. Plan the major upgrades (Vite 8, ESLint 10) as
      their own PRs.
- [ ] Cloudflare Web Analytics, which needs no cookies or consent banner.
- [ ] Security headers in Cloudflare Pages `_headers`: CSP, `Referrer-Policy`,
      `X-Content-Type-Options`.

---

## Suggested order

| # | Phase                       | Effort    | Why this order                                       |
|---|-----------------------------|-----------|------------------------------------------------------|
| 0 | Ship what's built           | ½ day     | Done work, invisible until it's deployed             |
| 4 | CI checks (first half)      | ½ day     | Protects the riskier Phase 1 migration               |
| 1 | Static HTML / link previews | 2–3 days  | Biggest visible gap; every later page benefits       |
| 2 | Visual identities           | 3–5 days  | Easier once routing and meta are settled             |
| 3 | Content                     | ongoing   | Case studies need Phase 2's layouts                  |
| 4 | Rest of checks and upkeep   | ½ day     | Smoke tests are more useful once pages stop changing |

The contrast fix and the email link are small, so do them any time.

## Decisions to make

1. **How to pre-render:** React Router framework mode (recommended), the Playwright crawl, or
   Astro.
2. **How far apart the two designs go:** two themes on shared components (recommended), or fully
   separate layouts.
3. **Spanish on the pro site:** yes or no.
