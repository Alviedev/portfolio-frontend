import { useLayoutEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { site } from "../site";
import { useI18n, type Lang } from "../i18n";
import type { UiKey } from "../i18n/ui";
import { Mascot, Stripes } from "./Shapes";

interface NavItem {
  to: string;
  key: UiKey;
  /** Rendered with the dashed "dev tool" style. */
  devOnly?: boolean;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: "/projects", key: "nav.projects" },
  { to: "/about", key: "nav.about" },
  ...(import.meta.env.DEV ? [{ to: "/blog/manage", key: "nav.manage" as const, devOnly: true }] : []),
  { to: "/contact", key: "nav.contact" },
];

const navTilts = [-3, 2.5, -2, 3, -2.5, 2, -3, 2.5];

const descriptions = {
  en: "Alvaro Santana: software engineer with 5+ years of full-stack web work, and a game developer who makes small games in Godot and PICO-8.",
  es: "Alvaro Santana: ingeniero de software con más de 5 años de experiencia full-stack, y desarrollador de videojuegos pequeños en Godot y PICO-8.",
};

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  const options: { value: Lang; label: string }[] = [
    { value: "en", label: "EN" },
    { value: "es", label: "ES" },
  ];
  return (
    <div role="group" aria-label={t("lang.label")} className="flex rounded-full border-[2.5px] border-ink bg-paper p-0.5 shadow-sticker-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={`rounded-full px-2.5 py-0.5 text-sm font-bold transition-colors ${
            lang === o.value ? "bg-ink text-paper" : "text-ink hover:bg-sand"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Layout() {
  const { t, lang } = useI18n();
  const { pathname, hash } = useLocation();

  // New page starts at the top (otherwise opening a post keeps the list's scroll offset), unless
  // the link points at a section (/about#experience).
  // Layout effect, so it runs before a view transition takes its "after" snapshot.
  useLayoutEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <Helmet htmlAttributes={{ lang }}>
        <title>{`${site.name} | ${lang === "es" ? "Software y videojuegos" : "Software & games"}`}</title>
        <meta name="description" content={descriptions[lang]} />
      </Helmet>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 btn btn-sun"
      >
        {t("nav.skip")}
      </a>

      <header className="border-b-[2.5px] border-ink bg-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5" aria-label={`${site.name}, ${t("nav.home")}`}>
            <Mascot className="h-10 w-10 transition-transform duration-300 group-hover:rotate-[20deg]" />
            <span className="font-display text-xl font-extrabold tracking-tight">{site.name}</span>
          </Link>

          <div className="order-2 sm:order-3">
            <LanguageSwitch />
          </div>

          <nav aria-label={t("nav.label")} className="order-3 -mx-4 w-[calc(100%+2rem)] overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:order-2 sm:mx-0 sm:ml-auto sm:w-auto sm:px-0">
            <ul className="flex items-center gap-1.5 whitespace-nowrap py-1">
              {navItems.map((item, i) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    style={{ ["--tilt" as string]: `${navTilts[i % navTilts.length]}deg` }}
                    className={({ isActive }) =>
                      `nav-sticker block rounded-full border-2 px-3 py-1 text-[0.95rem] font-semibold transition-colors ${
                        item.devOnly
                          ? "border-dashed border-ink/60 text-ink-soft hover:border-ink hover:text-ink"
                          : isActive
                            ? "border-ink bg-sun text-ink"
                            : "border-transparent text-ink hover:border-ink"
                      }`
                    }
                  >
                    {t(item.key)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-grow">
        <div key={pathname} className="page-in">
          <Outlet />
        </div>
      </main>

      <footer className="mt-16 bg-cream">
        <Stripes />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <Mascot mood="wink" className="h-9 w-9" />
            <p className="text-sm text-ink-soft">
              <span className="hand text-xl text-ink">{t("footer.made")}</span>
              <br />© {new Date().getFullYear()} {site.name}
            </p>
          </div>
          <ul className="flex items-center gap-5 text-sm font-semibold">
            <li>
              <Link to="/blog" className="underline decoration-2 underline-offset-4 hover:decoration-wavy">
                {t("nav.blog")}
              </Link>
            </li>
            <li>
              <Link to="/cv" className="underline decoration-2 underline-offset-4 hover:decoration-wavy">
                {t("nav.cv")}
              </Link>
            </li>
          </ul>
          <ul className="flex items-center gap-2">
            {site.contactLinks.map(({ label, url, icon: Icon }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-paper transition-colors hover:bg-sun"
                >
                  <Icon className="text-lg" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
