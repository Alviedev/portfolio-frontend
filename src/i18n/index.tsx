import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { langFromPath, localizePath, type Lang } from "./paths";
import { ui, type UiKey } from "./ui";

export type { Lang } from "./paths";

/** Text that differs by language. Plain strings are the same in both (names, tech, URLs). */
export type Text = string | { en: string; es: string };

const STORAGE_KEY = "lang";

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "es";
}

/** The visitor's saved choice, if they ever switched language. */
function storedLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null; // storage blocked (private mode, cookie settings)
  }
}

/** Spanish for anyone whose browser lists a Spanish variant before English. */
function browserLang(): Lang {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of preferred) {
    const base = tag?.toLowerCase().split("-")[0];
    if (base === "es") return "es";
    if (base === "en") return "en";
  }
  return "en";
}

interface I18n {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Interface strings (buttons, headings) from ui.ts. */
  t: (key: UiKey) => string;
  /** Content strings that carry their own translations. */
  tr: (text: Text) => string;
  /** Locale for dates and numbers. */
  locale: string;
}

const I18nContext = createContext<I18n | null>(null);

/**
 * The language comes from the URL (/es/... is Spanish), so every page has one fixed language and
 * can be pre-rendered. A Spanish URL always stays Spanish, so shared links and crawlers get the
 * language the link says. On an English first page, a saved choice of Spanish or a Spanish browser
 * moves the visitor to /es once; ?lang= overrides either way. After that, links keep the language.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(pathname);

  const setLang = useCallback(
    (next: Lang) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Not remembered across visits, but the switch still works for this one.
      }
      if (next !== lang) navigate(localizePath(pathname, next) + search + hash);
    },
    [lang, navigate, pathname, search, hash],
  );

  // Once, on arrival: an English page may be the default rather than a choice, so check the visitor.
  useEffect(() => {
    const params = new URLSearchParams(search);
    const fromUrl = params.get("lang");
    const wanted = isLang(fromUrl) ? fromUrl : lang === "en" ? (storedLang() ?? browserLang()) : lang;
    if (isLang(fromUrl)) params.delete("lang");
    if (wanted !== lang || isLang(fromUrl)) {
      const query = params.toString();
      navigate(localizePath(pathname, wanted) + (query ? `?${query}` : "") + hash, { replace: true });
    }
    // Only on the first page of the visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key) => ui[key][lang],
      tr: (text) => (typeof text === "string" ? text : text[lang]),
      locale: lang === "es" ? "es-MX" : "en-US",
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
