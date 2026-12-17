export type Lang = "en" | "es";

/** Spanish pages live under /es; everything else is English. */
export function langFromPath(pathname: string): Lang {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** The English path for any path: /es/about -> /about, /es -> /. */
export function stripLang(pathname: string): string {
  if (pathname === "/es") return "/";
  if (pathname.startsWith("/es/")) return pathname.slice(3);
  return pathname;
}

/**
 * The same page in `lang`. Accepts a full link with ?query and #hash and leaves those alone;
 * links that aren't site paths (mailto:, https:, relative) pass through untouched.
 */
export function localizePath(to: string, lang: Lang): string {
  if (!to.startsWith("/")) return to;
  const [, pathname, rest] = to.match(/^([^?#]*)(.*)$/) ?? [to, to, ""];
  const bare = stripLang(pathname);
  if (lang === "en") return bare + rest;
  return (bare === "/" ? "/es" : `/es${bare}`) + rest;
}
