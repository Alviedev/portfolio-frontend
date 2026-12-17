/**
 * Light and dark mode. With no saved choice the site follows the system setting; the header
 * toggle saves a choice. The .dark class on <html> is what the CSS keys off.
 */
export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const themeColors: Record<Theme, string> = { light: "#f6f0e2", dark: "#1f1b17" };

/**
 * Runs inline in <head> before the page paints, so a dark-mode visitor never sees a light flash.
 * It also adds the theme-color tag (the browser UI colour); React doesn't render that one, since the
 * script would change it before React starts. Kept in sync with applyTheme() by hand.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);var m=document.createElement("meta");m.name="theme-color";m.content=d?"${themeColors.dark}":"${themeColors.light}";document.head.appendChild(m)}catch(e){}})()`;

export function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
}

export function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "dark" || t === "light" ? t : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage blocked: the switch still works for this visit.
  }
}
