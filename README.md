# Portfolio

The site at [alvie.dev](https://alvie.dev): software projects, games, blog and CV.

| Command           | What it does                          |
|-------------------|---------------------------------------|
| `npm run dev`     | Dev server, with the blog editor      |
| `npm run build`   | Production build → `dist/`            |
| `npm run lint`    | ESLint                                |

## Where things live

- **Site content** (name, about text, contact links, projects): `src/site/`.
  `index.tsx` holds the text, `softwareProjects.ts` and `gameProjects.ts` hold the two tabs on
  the Projects page. To add a tab, add an entry to `workTabs` in `src/site/index.tsx`.
- **Interface text** (nav, headings, buttons) in English and Spanish: `src/i18n/ui.ts`. Content
  in `src/site/` carries its own translations as `{ en, es }`; plain strings are the same in both.
- **Design**: colours, fonts and reusable styles (`.sticker`, `.btn`, `.chip`, `.marker`) are in
  `src/index.css`. The hand-drawn shapes and the mascot are SVG components in
  `src/components/Shapes.tsx`; `public/favicon.svg` is the mascot.
- **Blog posts**: JSON files in `src/data/posts/`. In `npm run dev`, the **Manage** link opens
  an editor that writes those files directly. The editor isn't included in production builds.
- **CV**: `src/assets/cv_Alvaro.pdf`.
- **Site URL** (for share links): `VITE_SITE_URL` in `.env`.
- **Cuentas Claras showcase**: `cuentasclaras-showcase/`, a standalone static page (no build
  step) served at `cuentasclaras.alvie.dev`. It's a copy of the landing page in the FinBot repo
  (`src/FinBot.Api/wwwroot/`), edited for the service being offline: no live status check.

## Languages

English and Spanish. The language is picked, in order, from `?lang=en|es` in the URL, the
visitor's earlier choice (saved in `localStorage`), then the browser's language list. The
EN/ES switch in the header changes it and remembers it. Blog posts and the CV stay in English,
with a note in Spanish.

## Deploying

Two Cloudflare Pages projects, both connected to this repo and deployed on every push to `main`:

| Project         | Serves                           | Build             | Output                    |
|-----------------|----------------------------------|-------------------|---------------------------|
| `personal-site` | `alvie.dev`, `www.alvie.dev`     | `npm run build`   | `dist`                    |
| `cuentasclaras` | `cuentasclaras.alvie.dev`        | none              | `cuentasclaras-showcase`  |

The Bluesky handle `alvie.dev` is verified by the `_atproto.alvie.dev` DNS TXT record, not by
the site. The site links to the Bluesky profile by DID, so that link survives handle changes.
