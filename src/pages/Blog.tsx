import PageHeader from "../components/PageHeader";
import { PostTags } from "../components/PostMeta";
import { Flower, Starburst } from "../components/Shapes";
import { EntryDateLine, EntryLink } from "../components/WritingEntry";
import { SUBSTACK_SUBSCRIBE, writing, type WritingEntry } from "../data/writing";
import { useI18n } from "../i18n";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { pageDescriptions, seo, uiText } from "../lib/seo";

const flowerColors = ["var(--color-bubble)", "var(--color-lilac)", "var(--color-sun)", "var(--color-leaf)"];
const titleHover = "group-hover:underline group-hover:decoration-wavy group-hover:decoration-2 group-hover:underline-offset-4";

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return seo({ pathname: location.pathname, title: uiText("blog.title", lang), description: pageDescriptions.blog[lang] });
};

/** The newest post, large. The whole card is the link; only the title reacts on hover. */
function FeaturedEntry({ entry }: { entry: WritingEntry }) {
  const { t } = useI18n();
  return (
    <EntryLink entry={entry} className="sticker group relative block overflow-hidden">
      {entry.cover && <img src={entry.cover} alt="" className="aspect-[3/1] w-full border-b-[2.5px] border-line object-cover" />}
      <div className="relative p-6 sm:p-10">
        {!entry.cover && (
          <Flower seed={2} fill="var(--color-bubble)" className="absolute right-8 top-8 hidden h-20 w-20 rotate-12 sm:block" aria-hidden="true" />
        )}
        <p className="hand -rotate-1 text-3xl text-tomato">{t("blog.latest")}</p>
        <EntryDateLine entry={entry} className="mt-3" />
        <h2 lang={entry.lang} className={`mt-2 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl ${titleHover}`}>
          {entry.title}
        </h2>
        {entry.summary && (
          <p lang={entry.lang} className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {entry.summary}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <PostTags tags={entry.tags ?? []} />
          <span className="link">{entry.onSubstack ? `${t("blog.readOnSubstack")} ↗` : `${t("blog.readPost")} →`}</span>
        </div>
      </div>
    </EntryLink>
  );
}

/** Earlier posts: a compact row each. */
function EntryRow({ entry, index }: { entry: WritingEntry; index: number }) {
  return (
    <li>
      <EntryLink entry={entry} className="group grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[4rem_1fr]">
        <Flower seed={index + 3} fill={flowerColors[index % flowerColors.length]} className="hidden h-14 w-14 sm:block" aria-hidden="true" />
        <div>
          <EntryDateLine entry={entry} />
          <h3 lang={entry.lang} className={`mt-1 text-2xl font-extrabold leading-tight sm:text-3xl ${titleHover}`}>
            {entry.title}
            {entry.onSubstack && <span aria-hidden="true"> ↗</span>}
          </h3>
          {entry.summary && (
            <p lang={entry.lang} className="mt-2 leading-relaxed text-ink-soft">
              {entry.summary}
            </p>
          )}
          <PostTags tags={entry.tags ?? []} className="mt-3" />
        </div>
      </EntryLink>
    </li>
  );
}

function SubscribeBox() {
  const { t } = useI18n();
  return (
    <aside className="sticker bg-sun mt-14 flex flex-wrap items-center justify-between gap-4 p-6">
      <div>
        <p className="text-xl font-extrabold">{t("blog.subscribeTitle")}</p>
        <p className="mt-1 font-semibold">{t("blog.subscribeText")}</p>
      </div>
      <a href={SUBSTACK_SUBSCRIBE} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
        {t("blog.subscribe")} ↗
      </a>
    </aside>
  );
}

export default function Blog() {
  const { t } = useI18n();
  const [featured, ...earlier] = writing;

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
          {featured ? <FeaturedEntry entry={featured} /> : <p className="text-ink-soft">{t("blog.empty")}</p>}

          {earlier.length > 0 && (
            <section className="mt-14" aria-labelledby="earlier-title">
              <h2 id="earlier-title" className="text-2xl font-extrabold">
                {t("blog.earlier")}
              </h2>
              <ul className="mt-2 divide-y-2 divide-dashed divide-ink/25 border-t-[2.5px] border-ink/60">
                {earlier.map((entry, i) => (
                  <EntryRow key={entry.href} entry={entry} index={i} />
                ))}
              </ul>
            </section>
          )}

          <SubscribeBox />
        </div>
      </div>
    </>
  );
}
