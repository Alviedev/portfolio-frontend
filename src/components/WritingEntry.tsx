import type { ReactNode } from "react";
import { Link } from "./LocalLink";
import type { WritingEntry } from "../data/writing";
import { formatPostDate, readingMinutes } from "../lib/postMeta";
import { useI18n } from "../i18n";

/** A link to a post: a new tab for Substack, a normal link for posts on this site. */
export function EntryLink({ entry, className, children }: { entry: WritingEntry; className?: string; children: ReactNode }) {
  return entry.onSubstack ? (
    <a href={entry.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link to={entry.href} className={className}>
      {children}
    </Link>
  );
}

/** "June 14, 2026 · On Substack" or "June 14, 2026 · 7 min read". */
export function EntryDateLine({ entry, className = "" }: { entry: WritingEntry; className?: string }) {
  const { t, locale, lang } = useI18n();
  return (
    <p className={`text-sm font-semibold text-ink-soft ${className}`}>
      <time dateTime={entry.date}>{formatPostDate(entry.date, locale)}</time> ·{" "}
      {entry.onSubstack ? t("blog.onSubstack") : `${readingMinutes(entry.content ?? "")} ${t("blog.minRead")}`}
      {entry.lang && entry.lang !== lang && <span className="chip ml-2 align-middle">{entry.lang.toUpperCase()}</span>}
    </p>
  );
}
