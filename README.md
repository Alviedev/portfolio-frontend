# Portfolio

One codebase, two separate sites:

| Profile   | What's on it                                      | Dev               | Build                                |
|-----------|---------------------------------------------------|-------------------|--------------------------------------|
| `gamedev` | Games, EnControl community, blog, CV              | `npm run dev`     | `npm run build` → `dist/`            |
| `pro`     | Cuentas Claras, EnControl website, CV             | `npm run dev:pro` | `npm run build:pro` → `dist-pro/`    |

`VITE_PROFILE` picks the profile (default `gamedev`; `.env.pro` sets it for `--mode pro`).
The `@profile` alias in `vite.config.ts` points at `src/profiles/<profile>/index.tsx`, and that
folder is the only place profile-specific pages, data and images are imported from. Anything
the other profile uses is never imported, so it isn't in the build at all, not even in the JS.

Keep it that way:
- Put profile-specific content and assets in `src/profiles/<profile>/`, not in `public/`
  (everything in `public/` ships with both sites).
- Shared pages (`Home`, `About`, `Projects`, `Contact`) read from `profile`; don't import from
  one profile folder into the other or into shared code.
- After changes, build both and grep each output for the other's content.

Each site has a small footer link to the other. The URLs are in `.env`
(`VITE_GAMEDEV_URL`, `VITE_PRO_URL`), and a link is hidden while its URL is empty.

## Deploying (Cloudflare Pages)

Two Pages projects on the same repo:

| Site    | Domain            | Build command       | Output     |
|---------|-------------------|---------------------|------------|
| gamedev | `games.alvie.dev` | `npm run build`     | `dist`     |
| pro     | `alvie.dev`       | `npm run build:pro` | `dist-pro` |

Blog URLs from before the move (`alvie.dev/blog/...`) are sent to `games.alvie.dev` by a
Cloudflare Redirect Rule, not by the pro site, so nothing about the blog ships in the pro build.

### Moving alvie.dev from gamedev to pro (one-time)

Order matters so neither site goes down:

1. **Create the pro project.** Pages → Create → connect this repo. Build command
   `npm run build:pro`, output `dist-pro`, production branch same as the existing project.
   Check it on its `*.pages.dev` URL.
2. **Give gamedev its new domain.** In the existing (gamedev) project → Custom domains → add
   `games.alvie.dev`. Wait until it's active and loads.
3. **Move the apex.** Remove `alvie.dev` and `www.alvie.dev` from the gamedev project, then add
   them to the pro project.
4. **Redirect old blog links.** Rules → Redirect Rules → create rule:
   - When: hostname is `alvie.dev` or `www.alvie.dev`, and URI path starts with `/blog`
   - Then: dynamic redirect, 301, expression
     `concat("https://games.alvie.dev", http.request.uri.path)`, preserve query string.
5. **Optional:** a second redirect rule from `www.alvie.dev` to `alvie.dev` so there's one
   canonical address.

### Bluesky handle (`alvie.dev` → `games.alvie.dev`)

The handle is verified by a DNS TXT record, not by the site, so the move above doesn't break it.
To switch handles: in Bluesky → Settings → Account → Handle → "I have my own domain", enter
`games.alvie.dev`, and add the TXT record it shows (`_atproto.games.alvie.dev` with the same
`did=...` value as the existing `_atproto.alvie.dev` record). Followers and posts stay; the site
links to the profile by DID, so that link keeps working too.

## Blog

Posts are JSON files in `src/data/posts/` (gamedev only). In `npm run dev`, the **Manage** link
opens an editor that writes those files directly.
