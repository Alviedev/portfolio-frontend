import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { site } from "../site";
import { useI18n } from "../i18n";
import { blogPosts } from "../data/posts";
import { excerpt } from "../lib/bbcode";
import { formatPostDate } from "../lib/postMeta";
import { Blob, Dot, Flower, HalfMoon, Squiggle, Starburst } from "../components/Shapes";
import { LiveMascot } from "../components/LiveMascot";
import type { Project } from "../site/types";

function findProject(tabId: string, projectId: string): Project | undefined {
  return site.workTabs.find((tab) => tab.id === tabId)?.projects.find((p) => p.id === projectId);
}

function SidePanel({
  tab,
  title,
  body,
  featured,
  color,
  shape,
}: {
  tab: string;
  title: string;
  body: string;
  featured?: Project;
  color: string;
  shape: ReactNode;
}) {
  const { t, tr } = useI18n();
  const href = tab === site.workTabs[0].id ? "/projects" : `/projects?tab=${tab}`;
  return (
    <section className="sticker relative flex flex-col overflow-hidden">
      <div className="flex items-center gap-3 border-b-[2.5px] border-ink px-6 py-4" style={{ background: color }}>
        <div className="h-10 w-10 shrink-0">{shape}</div>
        <h3 className="text-2xl font-extrabold text-paper">{title}</h3>
      </div>
      <div className="flex flex-grow flex-col gap-5 p-6">
        <p className="text-lg leading-relaxed">{body}</p>
        {featured && (
          <Link
            to={href}
            className="group block overflow-hidden rounded-2xl border-2 border-ink bg-cream transition-colors hover:bg-sand"
          >
            {featured.imageUrl && (
              <img
                src={featured.imageUrl}
                alt=""
                className="h-40 w-full border-b-2 border-ink object-contain"
                style={{ background: featured.imageBackground ?? "var(--color-paper)" }}
              />
            )}
            <span className="flex items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-lg font-bold group-hover:underline">{tr(featured.title)}</span>
              <span className="hand shrink-0 text-xl text-ink-soft">{t("home.featured")} ★</span>
            </span>
          </Link>
        )}
        <div className="flex-grow" />
        <Link to={href} className="link self-start">
          {t("home.seeAll")} →
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, tr, locale } = useI18n();
  const latest = blogPosts[0];
  const [firstName, ...rest] = site.name.split(" ");

  return (
    <>
      {/* Hero */}
      <section className="grid-paper relative overflow-hidden border-b-[2.5px] border-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.25fr_1fr] md:py-20">
          <div className="relative z-10">
            <p className="hand -rotate-2 text-3xl text-tomato sm:text-4xl">{t("home.hello")}</p>
            <h1 className="mt-1 text-6xl font-extrabold leading-[0.95] sm:text-7xl lg:text-8xl">
              {firstName}{" "}
              <span className="marker">{rest.join(" ")}</span>
            </h1>
            <p className="mt-6 inline-block rounded-full border-[2.5px] border-ink bg-paper px-4 py-1.5 text-lg font-bold shadow-sticker-sm">
              {tr(site.role)}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{tr(site.homeBlurb)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn btn-cobalt text-lg">
                {t("home.ctaSoftware")} →
              </Link>
              <Link to="/projects?tab=games" className="btn btn-tomato text-lg">
                {t("home.ctaGames")} →
              </Link>
            </div>
          </div>

          {/* A little paper-cut collage around Sunny. */}
          <div className="relative mx-auto aspect-square w-full max-w-[22rem]" aria-hidden="true">
            <Blob seed={11} className="absolute inset-[6%] h-[88%] w-[88%]" fill="var(--color-lilac)" />
            <LiveMascot className="absolute inset-[16%] h-[68%] w-[68%]" />
            <Flower className="bob absolute -left-2 top-2 h-20 w-20" style={{ ["--r" as string]: "-12deg" }} />
            <Starburst seed={4} spikes={8} fill="var(--color-leaf)" className="bob absolute -right-1 top-6 h-14 w-14" style={{ ["--d" as string]: "-1.5s" }} />
            <Dot className="bob absolute bottom-6 left-4 h-10 w-10" fill="var(--color-cobalt)" style={{ ["--d" as string]: "-3s" }} />
            <HalfMoon className="bob absolute -bottom-1 right-8 h-12 w-20" style={{ ["--d" as string]: "-2s", ["--r" as string]: "8deg" }} />
            <Squiggle className="absolute -right-4 bottom-1/3 h-6 w-24 rotate-[70deg]" stroke="var(--color-cobalt)" waves={4} />
          </div>
        </div>
      </section>

      {/* The two sides */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <h2 className="text-4xl font-extrabold sm:text-5xl">
          {t("home.twoSides")}
          <Squiggle draw className="mt-1 block h-4 w-48" stroke="var(--color-leaf)" waves={7} />
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <SidePanel
            tab="software"
            title={t("home.softwareTitle")}
            body={t("home.softwareBody")}
            featured={findProject("software", site.featured.software)}
            color="var(--color-cobalt)"
            shape={<Blob seed={5} fill="var(--color-sun)" />}
          />
          <SidePanel
            tab="games"
            title={t("home.gamesTitle")}
            body={t("home.gamesBody")}
            featured={findProject("games", site.featured.games)}
            color="var(--color-tomato)"
            shape={<Starburst seed={9} spikes={9} fill="var(--color-sun)" />}
          />
        </div>
      </section>

      {/* Latest post */}
      {latest && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t("home.latestPost")}</h2>
          <Link
            to={`/blog/${latest.id}`}
            className="sticker sticker-lift mt-6 grid gap-2 p-6 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8"
          >
            <div className="flex items-center gap-3 sm:flex-col sm:items-start">
              <Flower className="h-14 w-14 shrink-0" fill="var(--color-lilac)" />
              <time dateTime={latest.date} className="hand text-2xl text-ink-soft">
                {formatPostDate(latest.date, locale)}
              </time>
            </div>
            <div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">{latest.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{excerpt(latest.content, 220)}</p>
              <span className="link mt-4 inline-block">{t("blog.readMore")} →</span>
            </div>
          </Link>
        </section>
      )}

      {/* Say hi */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="sticker relative overflow-hidden bg-sun px-6 py-10 text-center sm:px-10">
          <Starburst seed={21} spikes={14} fill="var(--color-paper)" className="spin-slow absolute -left-10 -top-10 h-36 w-36 opacity-90" aria-hidden="true" />
          <Dot fill="var(--color-bubble)" className="absolute -bottom-6 right-10 h-20 w-20" aria-hidden="true" />
          <h2 className="relative text-3xl font-extrabold sm:text-4xl">{t("home.sayHi")}</h2>
          <Link to="/contact" className="btn btn-paper relative mt-6 text-lg">
            {t("home.getInTouch")} →
          </Link>
        </div>
      </section>
    </>
  );
}
