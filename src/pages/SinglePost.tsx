import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "../data/posts";
import { excerpt } from "../lib/bbcode";
import { formatPostDate, readingMinutes } from "../lib/postMeta";
import BbcodePreview from "../components/BbcodePreview";
import { Mascot, Squiggle } from "../components/Shapes";
import { useI18n } from "../i18n";
import { site } from "../site";

const siteUrl = import.meta.env.VITE_SITE_URL;

export default function SinglePost() {
  const { id } = useParams();
  const { t, locale, lang } = useI18n();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <Mascot mood="oops" className="mx-auto h-28 w-28" />
        <h1 className="mt-6 text-4xl font-extrabold">{t("blog.notFound")}</h1>
        <Link to="/blog" className="btn btn-paper mt-8">
          ← {t("blog.back")}
        </Link>
      </div>
    );
  }

  const description = excerpt(post.content, 155);

  return (
    <>
      <Helmet>
        <title>{`${post.title} | ${site.name}`}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        {siteUrl && <meta property="og:url" content={`${siteUrl}/blog/${post.id}`} />}
      </Helmet>
      <article className="mx-auto max-w-[70ch] px-4 pt-10 sm:px-6">
        <Link to="/blog" className="link text-sm">
          ← {t("blog.back")}
        </Link>
        <header className="mt-8">
          <p className="text-sm font-semibold text-ink-soft">
            <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time> · {post.category} ·{" "}
            {readingMinutes(post.content)} {t("blog.minRead")}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
          <Squiggle className="mt-4 h-4 w-40" stroke="var(--color-tomato)" waves={6} />
        </header>

        {lang === "es" && (
          <p className="mt-8 rounded-xl border-2 border-dashed border-ink/40 bg-paper px-4 py-3 text-sm font-semibold text-ink-soft">
            {t("blog.inEnglish")}
          </p>
        )}

        {/* The post body is written in English. */}
        <div lang="en" className="mt-10">
          <BbcodePreview content={post.content} className="post-body" />
        </div>

        <footer className="mt-14 flex items-center justify-between gap-4 border-t-[2.5px] border-ink pt-6">
          <Link to="/blog" className="btn btn-paper btn-sm">
            ← {t("blog.back")}
          </Link>
          <Mascot mood="wink" className="h-12 w-12" />
        </footer>
      </article>
    </>
  );
}
