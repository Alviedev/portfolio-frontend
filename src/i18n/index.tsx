import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ui, type UiKey } from "./ui";

export type Lang = "en" | "es";

/** Text that differs by language. Plain strings are the same in both (names, tech, URLs). */
export type Text = string | { en: string; es: string };

const STORAGE_KEY = "lang";

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "es";
}

/**
 * Order of precedence: ?lang= in the URL (so a Spanish link can be shared), then the visitor's
 * own earlier choice, then the browser's language list. Anything Spanish-speaking (es, es-MX,
 * es-419...) gets Spanish; everyone else gets English.
 */
function detectLang(): Lang {
  if (typeof window === "undefined") return "en";
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Storage can be blocked (private mode, cookie settings): fall through to the browser.
  }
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

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not remembered across visits, but the switch still works for this one.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
