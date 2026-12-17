import type { MetaDescriptor } from "react-router";
import { langFromPath, localizePath, stripLang, type Lang } from "../i18n/paths";
import { ui, type UiKey } from "../i18n/ui";
import type { Text } from "../i18n";

export const SITE_URL = "https://alvie.dev";
/** The name the site goes by. Search engines also get the full name, in the Person data below. */
export const SITE_NAME = "Alvie";

/**
 * The public URL of a page. Cloudflare Pages serves each pre-rendered page at its folder URL
 * (/about/) and redirects /about there, so links for search engines use the slash form.
 */
export function pageUrl(pathname: string): string {
  return SITE_URL + (pathname.endsWith("/") ? pathname : `${pathname}/`);
}
export const FULL_NAME = "Alvaro Santana";

/** Interface text and content text in a fixed language, for meta functions (which run outside React). */
export const uiText = (key: UiKey, lang: Lang) => ui[key][lang];
export const textIn = (text: Text, lang: Lang) => (typeof text === "string" ? text : text[lang]);

const defaultDescription = {
  en: "Alvie (Alvaro Santana): software engineer with 5+ years of full-stack web work, and a game developer who makes small games in Godot and PICO-8.",
  es: "Alvie (Alvaro Santana): ingeniero de software con más de 5 años de experiencia full-stack, y desarrollador de videojuegos pequeños en Godot y PICO-8.",
};

interface PageSeo {
  pathname: string;
  /** Page title without the site name; omit for the home page. */
  title?: string;
  description?: string;
  /** Path under /public, e.g. "/og/cuentas-claras-en.png". Defaults to the site card. */
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** Structured data (schema.org) for search engines. */
  jsonLd?: Record<string, unknown>;
}

/**
 * Everything a page needs in <head> for search engines and link previews: title, description,
 * canonical URL, links to the other language, Open Graph and Twitter cards, and optional JSON-LD.
 */
export function seo({ pathname, title, description, image, type = "website", noindex, jsonLd }: PageSeo): MetaDescriptor[] {
  const lang = langFromPath(pathname);
  const bare = stripLang(pathname.replace(/(.)\/$/, "$1"));
  const url = (l: Lang) => pageUrl(localizePath(bare, l));
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | ${lang === "es" ? "Software y videojuegos" : "Software & games"}`;
  const desc = description ?? defaultDescription[lang];
  const img = SITE_URL + (image ?? `/og/site-${lang}.png`);

  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: desc },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: type },
    { property: "og:title", content: title ?? fullTitle },
    { property: "og:description", content: desc },
    { property: "og:url", content: url(lang) },
    { property: "og:image", content: img },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:locale", content: lang === "es" ? "es_MX" : "en_US" },
    { property: "og:locale:alternate", content: lang === "es" ? "en_US" : "es_MX" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title ?? fullTitle },
    { name: "twitter:description", content: desc },
    { name: "twitter:image", content: img },
  ];

  if (noindex) {
    tags.push({ name: "robots", content: "noindex" });
  } else {
    tags.push(
      { tagName: "link", rel: "canonical", href: url(lang) },
      { tagName: "link", rel: "alternate", hrefLang: "en", href: url("en") },
      { tagName: "link", rel: "alternate", hrefLang: "es", href: url("es") },
      { tagName: "link", rel: "alternate", hrefLang: "x-default", href: url("en") },
    );
  }
  if (jsonLd) tags.push({ "script:ld+json": jsonLd });
  return tags;
}

/** Shortens text to about `max` characters at a word boundary, for descriptions. */
export function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,.;:]$/, "") + "…";
}

/** Descriptions for pages whose interface text doesn't already say it. */
export const pageDescriptions = {
  projects: {
    en: "Software and games by Alvie: case studies, production side projects and game jam games.",
    es: "Software y videojuegos de Alvie: casos de estudio, proyectos en producción y juegos de game jams.",
  },
  blog: {
    en: "Alvie's blog: long-form posts on tokusatsu, games and whatever else I'm thinking about, in English and Spanish.",
    es: "El blog de Alvie: textos largos sobre tokusatsu, videojuegos y lo que se me ocurra, en inglés y español.",
  },
  games: {
    en: "Games by Alvie: PICO-8 arcade games, Godot jam entries and prototypes, most of them playable in the browser.",
    es: "Videojuegos de Alvie: juegos arcade en PICO-8, entradas de game jams en Godot y prototipos, casi todos jugables en el navegador.",
  },
  cv: {
    en: "Alvie's one-page CV (Alvaro Santana): senior full-stack software engineer. View it or download the PDF.",
    es: "El CV de una página de Alvie (Alvaro Santana), ingeniero de software full-stack senior. Velo o descarga el PDF.",
  },
};

/** Who the site is about, for search engines (schema.org Person). Shown on the home page. */
export function personJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: FULL_NAME,
    alternateName: SITE_NAME,
    url: pageUrl("/"),
    jobTitle: lang === "es" ? "Ingeniero de software" : "Software engineer",
    worksFor: { "@type": "Organization", name: "Simpat Tech" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Tec de Monterrey" },
    address: { "@type": "PostalAddress", addressLocality: "Monterrey", addressCountry: "MX" },
    knowsAbout: ["React", "TypeScript", "Angular", "Node.js", "C#", ".NET", "Godot", "PICO-8"],
    sameAs: [
      "https://www.linkedin.com/in/alvarofsantana/",
      "https://github.com/ScaryProd",
      "https://alviedev.itch.io/",
      "https://bsky.app/profile/did:plc:gqpmmdg2alesdg3kkzmfadre",
    ],
  };
}
