import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useI18n } from "../i18n";
import { applyTheme, currentTheme, savedTheme, saveTheme, type Theme } from "../lib/theme";

/** The header's light/dark switch. Which icon shows is pure CSS, so the pre-rendered page is right
 *  before the app starts; the pressed state is filled in once it has. */
export default function ThemeToggle() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    // Follow system changes until the visitor picks a theme themselves.
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (savedTheme()) return;
      const next = media.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("theme.dark")}
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={t("theme.dark")}
      className="grid h-9 w-9 place-items-center rounded-full border-[2.5px] border-line bg-paper text-ink shadow-sticker-sm transition-colors hover:bg-sand"
    >
      <FaMoon className="dark:hidden" aria-hidden="true" />
      <FaSun className="hidden text-sun dark:block" aria-hidden="true" />
    </button>
  );
}
