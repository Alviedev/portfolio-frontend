import { useState } from "react";
import { useParams } from "react-router";
import { Link } from "../components/LocalLink";
import { blogPosts, neighbours, postImage, postLang } from "../data/posts";
import { postSummary } from "../lib/bbcode";
import { PostDateLine, PostTags } from "../components/PostMeta";
import BbcodePreview from "../components/BbcodePreview";
import { Mascot, Squiggle } from "../components/Shapes";
import { useI18n } from "../i18n";
import type { MetaFunction } from "react-router";
import { FULL_NAME, SITE_NAME, SITE_URL, pageUrl, seo } from "../lib/seo";
import type { BlogPost } from "../types/post";

export const meta: MetaFunction = ({ location, params }) => {
  const post = blogPosts.find((p) => p.id === params.id);
  if (!post) return seo({ pathname: location.pathname, title: "404", noindex: true });
  const description = postSummary(post, 155);
  return seo({
    pathname: location.pathname,
    title: post.title,
    description,
    type: "article",
    image: postImage(post),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description,
      datePublished: post.date,
      inLanguage: postLang(post),
      keywords: post.tags.join(", "),
      image: SITE_URL + postImage(post),
      url: pageUrl(location.pathname),
      author: { "@type": "Person", name: FULL_NAME, alternateName: SITE_NAME, url: pageUrl("/") },
    },
  });
};

function CopyLink() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-paper btn-sm"
      onClick={async () => {
        await navigator.clipboard.writeText(window.location.href.split("#")[0]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      <span aria-live="polite">{copied ? `✓ ${t("blog.copied")}` : t("blog.copyLink")}</span>
    </button>
  );
}

function NeighbourLink({ post, label, align }: { post: BlogPost; label: string; align: "left" | "right" }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`sticker group block p-5 ${align === "right" ? "sm:col-start-2 sm:text-right" : ""}`}
    >
      <span className="text-sm font-bold uppercase tracking-wide text-ink-soft">
        {align === "left" ? `← ${label}` : `${label} →`}
      </span>
      <span lang={postLang(post)} className="mt-1 block text-xl font-extrabold leading-tight group-hover:underline group-hover:decoration-wavy group-hover:decoration-2 group-hover:underline-offset-4">
        {post.title}
      </span>
    </Link>
  );
}

export default function SinglePost() {
  const { id } = useParams();
  const { t, lang } = useI18n();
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

  const written = postLang(post);
  const languageNote = written === lang ? "" : t(written === "en" ? "blog.inEnglish" : "blog.inSpanish");
  const { newer, older } = neighbours(post.id);

  return (
    <article className="mx-auto max-w-[70ch] px-4 pt-10 sm:px-6">
      <Link to="/blog" className="link text-sm">
        ← {t("blog.back")}
      </Link>

      <header className="mt-8">
        <PostDateLine post={post} />
        <h1 lang={written} className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
          {post.title}
        </h1>
        <Squiggle className="mt-4 h-4 w-40" stroke="var(--color-tomato)" waves={6} />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 font-bold">
            <Mascot mood="happy" className="h-8 w-8" />
            {t("blog.byline")}
          </p>
          <PostTags tags={post.tags} />
        </div>
      </header>

      {languageNote && (
        <p className="mt-8 rounded-xl border-2 border-dashed border-ink/40 bg-paper px-4 py-3 text-sm font-semibold text-ink-soft">
          {languageNote}
        </p>
      )}

      <div lang={written} className="mt-10">
        <BbcodePreview content={post.content} className="post-body" />
      </div>

      <footer className="mt-14 border-t-[2.5px] border-line pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="hand flex items-center gap-2 text-3xl">
            <Mascot mood="wink" className="h-10 w-10" />
            {t("blog.thanks")}
          </p>
          <CopyLink />
        </div>

        {(newer || older) && (
          <nav className="mt-10 grid gap-4 sm:grid-cols-2" aria-label={t("blog.title")}>
            {older && <NeighbourLink post={older} label={t("blog.older")} align="left" />}
            {newer && <NeighbourLink post={newer} label={t("blog.newer")} align="right" />}
          </nav>
        )}

        <Link to="/blog" className="btn btn-paper btn-sm mt-10">
          ← {t("blog.back")}
        </Link>
      </footer>
    </article>
  );
}
