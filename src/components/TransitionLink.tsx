import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate, type LinkProps } from "react-router";
import { useI18n } from "../i18n";
import { localizePath } from "../i18n/paths";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/**
 * A Link that animates into the next page with the View Transitions API: elements that share a
 * `view-transition-name` on both pages morph from one to the other (a project tile grows into its
 * case study). Falls back to a plain navigation in browsers without the API, with reduced motion,
 * and for modified clicks (new tab and so on).
 */
export default function TransitionLink({ to: rawTo, onClick, ...rest }: LinkProps) {
  const navigate = useNavigate();
  const { lang } = useI18n();
  const to = typeof rawTo === "string" ? localizePath(rawTo, lang) : rawTo;

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    const doc = document as ViewTransitionDocument;
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      !doc.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    e.preventDefault();
    // Marks the page so its usual fade-in doesn't fight the transition.
    document.documentElement.dataset.vt = "";
    const transition = doc.startViewTransition(() => {
      flushSync(() => navigate(to));
    });
    transition.finished.finally(() => {
      delete document.documentElement.dataset.vt;
    });
  }

  return <Link to={to} onClick={handleClick} {...rest} />;
}
