# Portfolio

One codebase, two separate sites:

| Profile   | What's on it                                      | Dev               | Build                                |
|-----------|---------------------------------------------------|-------------------|--------------------------------------|
| `gamedev` | Games, EnControl community, blog, CV                            | `npm run dev`     | `npm run build` → `dist/`            |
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
- **gamedev**: build command `npm run build`, output directory `dist`.
- **pro**: build command `npm run build:pro`, output directory `dist-pro`.

## Blog

Posts are JSON files in `src/data/posts/` (gamedev only). In `npm run dev`, the **Manage** link
opens an editor that writes those files directly.
