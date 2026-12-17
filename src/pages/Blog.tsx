import { useState } from "react";
import { Link } from "../components/LocalLink";
import BlogFilters, { ALL } from "../components/BlogFilters";
import PageHeader from "../components/PageHeader";
import { Flower, Starburst } from "../components/Shapes";
import { blogPosts, categories } from "../data/posts";
import { excerpt } from "../lib/bbcode";
import { formatPostDate, readingMinutes } from "../lib/postMeta";
import { useI18n } from "../i18n";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { pageDescriptions, seo, uiText } from "../lib/seo";

const flowerColors = ["var(--color-bubble)", "var(--color-lilac)", "var(--color-sun)", "var(--color-leaf)"];

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return seo({ pathname: location.pathname, title: uiText("blog.title", lang), description: pageDescriptions.blog[lang] });
};

export default function Blog() {
  const { t, locale } = useI18n();
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const filteredPosts =
    activeFilter === ALL ? blogPosts : blogPosts.filter((post) => post.category === activeFilter);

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
          {categories.length > 1 && <BlogFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />}
          <div className="space-y-8">
            {filteredPosts.map((post, i) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="sticker sticker-lift group grid gap-4 p-6 sm:grid-cols-[4.5rem_1fr] sm:p-8"
              >
                <Flower
                  seed={i + 2}
                  fill={flowerColors[i % flowerColors.length]}
                  className="hidden h-16 w-16 sm:block"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-ink-soft">
                    <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time> · {post.category} ·{" "}
                    {readingMinutes(post.content)} {t("blog.minRead")}
                    {locale.startsWith("es") && <span className="chip ml-2 align-middle">EN</span>}
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold leading-tight group-hover:underline group-hover:decoration-wavy group-hover:decoration-2 group-hover:underline-offset-4">
                    {post.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-soft">{excerpt(post.content, 220)}</p>
                  <span className="link mt-4 inline-block">{t("blog.readMore")} →</span>
                </div>
              </Link>
            ))}
            {filteredPosts.length === 0 && <p className="text-ink-soft">{t("blog.empty")}</p>}
          </div>
        </div>
      </div>
    </>
  );
}
