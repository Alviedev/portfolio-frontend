import { defineConfig, devices } from "@playwright/test";

// The smoke test runs against the production build in dist/, served the way Cloudflare Pages
// serves it (scripts/serve-dist.mjs). Run `npm run build` first; `npm test` then checks it.
const port = 4174;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  // Two browsers at a time, and a hard stop: an unlimited run once ate most of the machine's memory.
  workers: 2,
  globalTimeout: 5 * 60_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    locale: "en-US",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    // Every page again with the system set to dark, to catch errors that only show in dark mode.
    { name: "dark", use: { ...devices["Desktop Chrome"], colorScheme: "dark" } },
  ],
  webServer: {
    command: `node scripts/serve-dist.mjs ${port}`,
    url: `http://localhost:${port}/`,
    reuseExistingServer: !process.env.CI,
  },
});
