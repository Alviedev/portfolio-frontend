import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from "react-router";
import { useI18n } from "../i18n";
import { localizePath } from "../i18n/paths";

/**
 * Router links that stay in the current language: <Link to="/about"> goes to /es/about on Spanish
 * pages. Use these instead of react-router's own Link and NavLink for links inside the site.
 */
export function Link({ to, ...rest }: LinkProps) {
  const { lang } = useI18n();
  return <RouterLink to={typeof to === "string" ? localizePath(to, lang) : to} {...rest} />;
}

export function NavLink({ to, ...rest }: NavLinkProps) {
  const { lang } = useI18n();
  return <RouterNavLink to={typeof to === "string" ? localizePath(to, lang) : to} {...rest} />;
}
