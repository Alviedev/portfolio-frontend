import { expect, test, type Page } from "@playwright/test";
import { allPaths } from "../react-router.config";

const SITE_URL = "https://alvie.dev";
const isSpanish = (p: string) => p === "/es" || p.startsWith("/es/");
/** The URL Cloudflare serves a page at: its folder, with a trailing slash. */
const slash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/** Collects everything that went wrong while a page was open: script errors, console errors
 *  (which include Content-Security-Policy violations) and failed requests to this site. */
function watchForProblems(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    const url = new URL(r.url());
    if (url.hostname === "localhost" && r.status() >= 400 && r.request().resourceType() !== "document") {
      problems.push(`${r.status()} for ${url.pathname}`);
    }
  });
  return problems;
}

for (const path of allPaths) {
  test(`page ${path}`, async ({ page, request }) => {
    // The HTML arrives with the content already in it, before any JavaScript runs.
    // The slash URL is the page itself; the bare URL redirects there, as on Cloudflare.
    const raw = await request.get(slash(path), { maxRedirects: 0 });
    expect(raw.status()).toBe(200);
    const html = await raw.text();
    expect(html, "pre-rendered <h1>").toMatch(/<h1[\s>]/);
    expect(html).toContain(`<html lang="${isSpanish(path) ? "es" : "en"}"`);
    expect(raw.headers()["content-security-policy"], "security headers").toBeTruthy();

    const problems = watchForProblems(page);
    await page.goto(path);
    await page.waitForLoadState("networkidle");

    // Still on the same page after the app starts (no redirect away from the language in the URL).
    expect(new URL(page.url()).pathname.replace(/\/$/, "") || "/").toBe(path);
    await expect(page).toHaveTitle(/Alvie/);
    await expect(page.locator("h1").first()).toBeVisible();

    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length ?? 0, "description length").toBeGreaterThan(50);
    // Canonical, hreflang and og:url all name the URL that answers 200, not one that redirects.
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE_URL + slash(path));
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", SITE_URL + slash(path));
    for (const link of await page.locator('link[rel="alternate"]').all()) {
      const href = new URL((await link.getAttribute("href"))!).pathname;
      expect((await request.get(href, { maxRedirects: 0 })).status(), `hreflang ${href}`).toBe(200);
    }
    await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https:\/\/alvie\.dev\/og\/.+\.png$/);

    // Nothing sticks out sideways on a phone.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(1);

    expect(problems).toEqual([]);
  });
}

test("preview images exist for every page", async ({ page, request }) => {
  const images = new Set<string>();
  for (const path of allPaths) {
    const html = await (await request.get(slash(path))).text();
    const match = html.match(/property="og:image" content="https:\/\/alvie\.dev([^"]+)"/);
    expect(match, `og:image on ${path}`).not.toBeNull();
    images.add(match![1]);
  }
  for (const image of images) {
    const r = await page.request.get(image);
    expect(r.status(), image).toBe(200);
    expect(r.headers()["content-type"]).toBe("image/png");
  }
});

test("unknown URLs get a real 404 with the game", async ({ page }) => {
  const problems = watchForProblems(page);
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle(/404/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator("canvas")).toBeVisible();
  expect(problems.filter((p) => !p.includes("404"))).toEqual([]);
});

test("the language switch moves between /about and /es/about", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page).toHaveURL(/:\d+\/es\/about\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/:\d+\/about\/?$/);
});

test("the Projects tabs switch URL in place, and old ?tab= links forward", async ({ page }) => {
  const problems = watchForProblems(page);
  await page.goto("/projects/");
  await page.getByRole("tab", { name: /games/i }).click();
  await expect(page).toHaveURL(/:\d+\/projects\/games\/?$/);
  await expect(page.getByRole("tab", { selected: true })).toContainText(/games/i);
  await expect(page.getByRole("tab", { selected: true })).toBeFocused();
  await expect(page.locator('[role="tabpanel"] article').first()).toBeVisible();

  // An old link: the pre-rendered Software page loads, then moves to the games URL without errors.
  await page.goto("/projects/?tab=games");
  await expect(page).toHaveURL(/:\d+\/projects\/games\/?$/);
  await expect(page.getByRole("tab", { selected: true })).toContainText(/games/i);
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});

test("dark mode follows the system, and the toggle overrides and remembers it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/about/");
  // Set by the inline script before the app starts, so there's no light flash.
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await toggle.click();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await page.reload();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#f6f0e2");

  await page.getByRole("button", { name: "Dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#1f1b17");
});

test("sitemap and robots.txt list the site", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of allPaths) {
    expect(sitemap).toContain(`<loc>${SITE_URL}${slash(path)}</loc>`);
    expect((await request.get(slash(path), { maxRedirects: 0 })).status(), slash(path)).toBe(200);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});

test("blog: Substack signup; posts link to each other, show their language, and play videos inside the site's CSP", async ({ page }) => {
  // Stand-ins for YouTube, so the test doesn't depend on it. A CSP block would still be a console error.
  await page.route(/i\.ytimg\.com/, (r) => r.fulfill({ status: 200, contentType: "image/jpeg", body: "" }));
  await page.route(/youtube-nocookie\.com/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<p>player</p>" }));
  const problems = watchForProblems(page);

  await page.goto("/blog/");
  await expect(page.getByRole("link", { name: /subscribe/i })).toHaveAttribute("href", /^https:\/\/alviedev\.substack\.com\//);

  await page.goto("/blog/kuuga-make-me-smile/");
  await expect(page.locator("article h1")).toBeVisible();
  await expect(page.locator("article").getByRole("listitem").first()).toBeVisible(); // tags

  // A post links to the one before it.
  await page.getByRole("link", { name: /older post/i }).click();
  await expect(page.getByRole("link", { name: /newer post/i })).toBeVisible();

  // An English post on a Spanish page says so; on an English page it doesn't.
  await page.goto("/es/blog/kuuga-make-me-smile/");
  await expect(page.getByText("Este artículo está escrito en inglés.")).toBeVisible();
  await page.goto("/blog/kuuga-make-me-smile/");
  await expect(page.getByText("Este artículo está escrito en inglés.")).toHaveCount(0);

  // The video is a link until played, then the player loads in place.
  const poster = page.locator(".video-poster");
  await expect(poster).toHaveAttribute("href", /youtube\.com\/watch\?v=/);
  await expect(page.locator(".video iframe")).toHaveCount(0);
  await poster.click();
  await expect(page.locator(".video iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\//);
  await page.waitForTimeout(300);
  expect(problems).toEqual([]);
});
