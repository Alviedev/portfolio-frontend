import { useParams } from "react-router";
import { Link } from "../components/LocalLink";
import { blogPosts } from "../data/posts";
import { excerpt } from "../lib/bbcode";
import { formatPostDate, readingMinutes } from "../lib/postMeta";
import BbcodePreview from "../components/BbcodePreview";
import { Mascot, Squiggle } from "../components/Shapes";
import { useI18n } from "../i18n";
import type { MetaFunction } from "react-router";
import { FULL_NAME, SITE_NAME, pageUrl, seo } from "../lib/seo";


export const meta: MetaFunction = ({ location, params }) => {
  const post = blogPosts.find((p) => p.id === params.id);
  if (!post) return seo({ pathname: location.pathname, title: "404", noindex: true });
  const description = excerpt(post.content, 155);
  return seo({
    pathname: location.pathname,
    title: post.title,
    description,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description,
      datePublished: post.date,
      url: pageUrl(location.pathname),
      author: { "@type": "Person", name: FULL_NAME, alternateName: SITE_NAME, url: pageUrl("/") },
    },
  });
};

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


  return (
    <>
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

        <footer className="mt-14 flex items-center justify-between gap-4 border-t-[2.5px] border-line pt-6">
          <Link to="/blog" className="btn btn-paper btn-sm">
            ← {t("blog.back")}
          </Link>
          <Mascot mood="wink" className="h-12 w-12" />
        </footer>
      </article>
    </>
  );
}
