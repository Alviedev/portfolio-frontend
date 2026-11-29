/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Which site to build: "gamedev" (default) or "pro". See vite.config.ts. */
  readonly VITE_PROFILE?: "gamedev" | "pro";
}
