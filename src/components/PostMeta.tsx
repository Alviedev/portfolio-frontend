import { postLang } from "../data/posts";
import { useI18n } from "../i18n";
import { formatPostDate, readingMinutes } from "../lib/postMeta";
import type { BlogPost } from "../types/post";

/** "June 14, 2026 · 7 min read", plus the post's language when it isn't the page's. */
export function PostDateLine({ post, className = "" }: { post: BlogPost; className?: string }) {
  const { t, locale, lang } = useI18n();
  const written = postLang(post);
  return (
    <p className={`text-sm font-semibold text-ink-soft ${className}`}>
      <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time> · {readingMinutes(post.content)}{" "}
      {t("blog.minRead")}
      {written !== lang && <span className="chip ml-2 align-middle">{written.toUpperCase()}</span>}
    </p>
  );
}

export function PostTags({ tags, className = "" }: { tags: string[]; className?: string }) {
  if (tags.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="chip bg-sand">
          {tag}
        </li>
      ))}
    </ul>
  );
}
