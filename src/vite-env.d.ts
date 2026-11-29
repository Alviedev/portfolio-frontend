/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Which site to build: "gamedev" (default) or "pro". See vite.config.ts. */
  readonly VITE_PROFILE?: "gamedev" | "pro";
  /** Public URLs of each site, used for the small footer link to the other one. */
  readonly VITE_GAMEDEV_URL?: string;
  readonly VITE_PRO_URL?: string;
}
