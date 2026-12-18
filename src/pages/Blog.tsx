import { useState } from "react";
import { Link } from "../components/LocalLink";
import BlogFilters, { ALL } from "../components/BlogFilters";
import PageHeader from "../components/PageHeader";
import { PostDateLine, PostTags } from "../components/PostMeta";
import { Flower, Starburst } from "../components/Shapes";
import { blogPosts, postLang } from "../data/posts";
import { postSummary } from "../lib/bbcode";
import { useI18n } from "../i18n";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { pageDescriptions, seo, uiText } from "../lib/seo";
import type { BlogPost } from "../types/post";

const flowerColors = ["var(--color-bubble)", "var(--color-lilac)", "var(--color-sun)", "var(--color-leaf)"];

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return seo({ pathname: location.pathname, title: uiText("blog.title", lang), description: pageDescriptions.blog[lang] });
};

/** The newest post, large. The whole card is the link; only the title reacts on hover. */
function FeaturedPost({ post }: { post: BlogPost }) {
  const { t } = useI18n();
  return (
    <Link to={`/blog/${post.id}`} className="sticker group relative block p-6 sm:p-10">
      <Flower seed={2} fill="var(--color-bubble)" className="absolute right-8 top-8 hidden h-20 w-20 rotate-12 sm:block" aria-hidden="true" />
      <p className="hand -rotate-1 text-3xl text-tomato">{t("blog.latest")}</p>
      <PostDateLine post={post} className="mt-3" />
      <h2
        lang={postLang(post)}
        className="mt-2 max-w-2xl text-4xl font-extrabold leading-tight group-hover:underline group-hover:decoration-wavy group-hover:decoration-2 group-hover:underline-offset-4 sm:text-5xl"
      >
        {post.title}
      </h2>
      <p lang={postLang(post)} className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {postSummary(post, 260)}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <PostTags tags={post.tags} />
        <span className="link">{t("blog.readPost")} →</span>
      </div>
    </Link>
  );
}

/** Earlier posts: a compact row each, date on the left on wide screens. */
function PostRow({ post, index }: { post: BlogPost; index: number }) {
  return (
    <li>
      <Link to={`/blog/${post.id}`} className="group grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[4rem_1fr]">
        <Flower
          seed={index + 3}
          fill={flowerColors[index % flowerColors.length]}
          className="hidden h-14 w-14 sm:block"
          aria-hidden="true"
        />
        <div>
          <PostDateLine post={post} />
          <h3
            lang={postLang(post)}
            className="mt-1 text-2xl font-extrabold leading-tight group-hover:underline group-hover:decoration-wavy group-hover:decoration-2 group-hover:underline-offset-4 sm:text-3xl"
          >
            {post.title}
          </h3>
          <p lang={postLang(post)} className="mt-2 leading-relaxed text-ink-soft">
            {postSummary(post, 200)}
          </p>
          <PostTags tags={post.tags} className="mt-3" />
        </div>
      </Link>
    </li>
  );
}

export default function Blog() {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const posts = activeFilter === ALL ? blogPosts : blogPosts.filter((post) => post.tags.includes(activeFilter));
  const [featured, ...earlier] = posts;

  return (
    <>
      <PageHeader
        title={t("blog.title")}
        subtitle={t("blog.subtitle")}
        color="var(--color-leaf)"
        decoration={<Starburst seed={17} spikes={9} fill="var(--color-lilac)" className="h-24 w-24 -rotate-6" />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-4xl">
          <BlogFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

          {featured ? <FeaturedPost post={featured} /> : <p className="text-ink-soft">{t("blog.empty")}</p>}

          {earlier.length > 0 && (
            <section className="mt-14" aria-labelledby="earlier-title">
              <h2 id="earlier-title" className="text-2xl font-extrabold">
                {t("blog.earlier")}
              </h2>
              <ul className="mt-2 divide-y-2 divide-dashed divide-ink/25 border-t-[2.5px] border-ink/60">
                {earlier.map((post, i) => (
                  <PostRow key={post.id} post={post} index={i} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
