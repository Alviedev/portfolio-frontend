# Site overhaul roadmap

Written 2026-12-16, revised the same day: the site stays as **one site at `alvie.dev`**, with
software and game work on separate tabs of the Projects page. (An earlier plan split it into two
sites; that's dropped.)

## Where things stand

- **Live:** `alvie.dev`, deployed from `main` by the Cloudflare Pages project `personal-site`.
- **Redesign done on 2026-12-16:** a new look from the "AlvieBranding" Pinterest board (warm
  paper, bold primaries, sticker cards, hand-drawn shapes, a sun mascot), English and Spanish with
  browser detection, contrast fixes, reduced motion, focus styles, current page in the nav, email
  on Contact, and the CV preview hidden on phones. Most of Phase 2 below is covered.
- **Also done on 2026-12-16:** one site with Software / Games tabs on Projects; 0 `npm audit`
  findings; unused packages removed; proper favicon; Norterrestres image 864 KB → 29 KB; leftover
  files and the WIP `/scene` route removed; titles on every page; a meta description.

## What the overhaul is for

1. **Shared links show something.** Today every link previews with the same title and
   description, and no image, because it's a client-rendered app. This is the biggest gap.
2. **Two kinds of work, one clear story.** A recruiter should land on the software work; someone
   from the game dev scene should find the games in one click.
3. **Show depth, not only a list.** Cuentas Claras and the EnControl site are strong projects,
   and short cards don't show how much is in them.
4. **Nothing breaks without anyone noticing.** That means automated checks on every push.

---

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
- [x] Framework mode with `ssr: false`: all 20 pages (10 in each language, including case
      studies and blog posts) are pre-rendered to static HTML. Unknown URLs get `404.html`.
- [x] Spanish pages at `/es/...` with `hreflang` links. A visitor's first page still follows their
      saved choice or a Spanish browser, then links keep them in their language.
- [x] `routes.ts` (`src/routes.ts`). The games tab is its own page at `/projects/games/`; old
      `?tab=games` links forward there.
- [x] `meta()` for every route (`src/lib/seo.ts`): title, description, canonical, `og:*`,
      `twitter:card`, plus Person JSON-LD on Home and BlogPosting JSON-LD on posts.
- [x] Open Graph images in `public/og/`: a site card and one per case study, in each language
      (`scripts/og-images.ts`, `npm run og`). Each blog post has its own card too.
- [x] `sitemap.xml` and `robots.txt`, written by `scripts/postbuild.mjs` from the built pages.
- [x] Removed `react-helmet-async` (and `react-router-dom`).
- ~~Blog: an RSS feed at `/blog/rss.xml`.~~ Not needed for now.

**Done when:** `curl https://alvie.dev/projects` returns the project text in the HTML, and a link
pasted into Discord, WhatsApp, LinkedIn and Bluesky shows a title, description and image.

**Checked 2026-12-17:** every live page carries its own `og:*`/`twitter:*` tags and a 1200×630
image (70–85 KB), and the Discord, WhatsApp, LinkedIn, Facebook, X, Telegram, Slack and Bluesky
crawlers all get the page and image with a 200.

## Phase 2: Design and accessibility pass (2–4 days)

- [x] Decide the overall look. One theme throughout (warm paper, stickers), with case studies
      set apart by a colour band header. The PICO-8 theme was replaced in the redesign.
- [x] Theme tokens: the public site uses `--color-*` tokens (`src/index.css`), so the look can
      change in one place. The old `pico-*` names are gone.
- [x] **Fix contrast.** Off-white on the red header (`#fff1e8` on `#ff004d`) is about
      3.5:1, and the red role text on navy on Home is also about 3.5:1. Both fail WCAG AA for text
      that size (4.5:1).
- [x] Respect `prefers-reduced-motion`: skip the 500 ms scanline transition.
- [x] Visible keyboard focus styles. Mark the current page in the nav (`aria-current`, `NavLink`).
- [x] Mobile pass: header, Projects tabs, project cards, the CV iframe (PDFs in iframes behave
      badly on phones, so show only the download button there).

**Done when:** Lighthouse accessibility scores 100 (**checked 2026-12-17:** 100 on all 10 live
pages, desktop and mobile), and the home page makes sense to a recruiter
and to a game dev in five seconds.

- [x] Dark mode: follows the system setting; the header toggle overrides it and is remembered.
      Outlines use `--color-line`, and coloured blocks keep light-mode text inside them
      (`src/index.css`, `src/lib/theme.ts`).

## Phase 3: Content (ongoing, 1–2 days to start)

### Software tab
- [x] **Case-study pages:** `/projects/cuentas-claras` and `/projects/encontrol-site`. Cover the
      problem, the architecture (with a diagram), the key decisions (LLM extracts, code
      calculates; integer centavos; append-only ledger), screenshots, results, and what you'd
      change. The cards on `/projects` become short teasers that link to these pages.
- [x] Home page: feature Cuentas Claras directly, with one line plus a link to the case study,
      and a second line pointing to the games.
- [x] An Experience section or page: Globant and earlier roles, as a timeline that's easy to scan.
- [x] Contact: add an email link, which is what recruiters look for first.
- [x] Projects intro: a link to GitHub on the Software tab, like itch.io on the Games tab.
- [x] A Spanish version, since you target clients in Latin America too. Do it only if
      you'll keep both languages up to date.
- [x] About: the "I act cool, might be cool too." opener is gone; the page starts with the intro.

### Games tab and blog
- [x] The two itch.io images are served from the site (`src/site/assets/`).
- [ ] Give each game a GIF or short clip. Only Hookminer has one; the rest need new footage.
- [x] Jam placements: IT COUNTS! Survivor shows "#37 of 156 for theme use" (ShroomJam 2025).
      Jam games link to their jam entry. Pyrohexnics' results weren't worth showing; 48ToPlay and
      Global Game Jam weren't ranked.
- [x] **Blog overhaul (2026-12-17).** Posts have tags, a language (`en`/`es`) and an optional
      summary in place of the one-size "Personal" category. The list leads with the latest post;
      tag filters appear once a tag narrows the list. Posts get a byline, a language note when the
      post and page languages differ, Copy link, and links to the newer and older post. New
      BBCode: `[h2]`/`[h3]`, `[hr]`, `[spoiler=Title]`, and `[youtube]` (loads from
      youtube-nocookie.com only when played; CSP updated). Each post has its own preview card
      (`npm run og`, checked by the smoke test). The dev-only editor matches the site, previews
      side by side like the real page, and tidies spacing on save. Post JSON cleaned up.
- [x] **Writing moves to Substack** (`alviedev.substack.com`, one publication for tech, games and
      reviews). `scripts/fetch-substack.mjs` saves the feed to `src/data/substack.json`;
      `.github/workflows/substack.yml` refreshes it every 6 hours and commits changes, which
      redeploys the site. The blog page lists Substack posts (covers, subtitle, Subscribe box);
      Home shows the two newest posts at the very bottom.
- [ ] Repost Geats and Kuuga on Substack, then remove the built-in blog (post pages, editor,
      BBCode, post preview cards) and redirect the old `/blog/<post>` URLs to their Substack posts.

## Phase 4: Checks and upkeep (1 day)

- [x] **GitHub Actions on every push** (`.github/workflows/checks.yml`): lint, typecheck, build,
      then the smoke test.
- [x] **Playwright smoke test** (`tests/smoke.spec.ts`, `npm test` after a build): all 20 pages on
      desktop and phone sizes, with pre-rendered content, title, description, canonical, preview image,
      no sideways overflow and no console errors or CSP violations; the 404, language switch, games
      tab, sitemap and robots.txt. Outside links are checked separately, see below.
- [x] **Outside links checked weekly** (`.github/workflows/links.yml`, `npm run check-links`):
      Mondays, it builds the site and checks every outside link; a failed run emails you. The first
      run found the GitHub link (renamed to Alviedev) and Norterrestres' Global Game Jam page (GGJ
      made its 2014–2023 archive private), both fixed. LinkedIn refuses bots, so it's listed but
      not counted.
- [ ] Renovate or Dependabot, grouped weekly. Plan the major upgrades (Vite 8, ESLint 10) as
      their own PRs.
- [ ] Cloudflare Web Analytics, which needs no cookies or consent banner.
- [x] Security headers in `public/_headers`: CSP, `Referrer-Policy`, `X-Content-Type-Options`,
      `X-Frame-Options`, `Permissions-Policy`, and long caching for hashed assets.

---

## Suggested order

| # | Phase                       | Effort    | Why this order                                       |
|---|-----------------------------|-----------|------------------------------------------------------|
| 4 | CI checks (first half)      | ½ day     | Protects the riskier Phase 1 migration               |
| 1 | Static HTML / link previews | 2–3 days  | Biggest visible gap; every later page benefits       |
| 2 | Design and accessibility    | 2–4 days  | Easier once routing and meta are settled             |
| 3 | Content                     | ongoing   | Case studies need Phase 2's layouts                  |
| 4 | Rest of checks and upkeep   | ½ day     | Smoke tests are more useful once pages stop changing |

The contrast fix and the email link are small, so do them any time.

## Decisions to make

1. ~~How to pre-render~~: React Router framework mode.
2. ~~How the two kinds of work look~~: one theme throughout; case studies get a colour band.
3. ~~Spanish~~: done.
