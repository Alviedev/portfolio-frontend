import type { ReactNode } from "react";
import { Link } from "../components/LocalLink";
import { site } from "../site";
import { useI18n } from "../i18n";
import { writing } from "../data/writing";
import { EntryDateLine, EntryLink } from "../components/WritingEntry";
import { Blob, Dot, Flower, HalfMoon, Squiggle, Starburst } from "../components/Shapes";
import { LiveMascot } from "../components/LiveMascot";
import { experience, proof } from "../site/experience";
import { caseStudies, findCaseStudy } from "../site/caseStudies";
import TransitionLink from "../components/TransitionLink";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { personJsonLd, seo } from "../lib/seo";

const games = site.workTabs.find((tab) => tab.id === "games")!.projects.filter((p) => p.imageUrl && p.id !== "encontrol");
const projectById = new Map(site.workTabs.flatMap((tab) => tab.projects).map((p) => [p.id, p]));
const tapes = ["var(--color-sun)", "var(--color-bubble)", "var(--color-leaf)"];

/** A card pinned to the board: tilted a little, with optional tape. */
function Tile({
  children,
  tilt = 0,
  tape,
  span = "",
  className = "",
}: {
  children: ReactNode;
  tilt?: number;
  tape?: string;
  /** Grid placement, e.g. "sm:col-span-2". */
  span?: string;
  /** Classes for the card itself, e.g. its background. */
  className?: string;
}) {
  return (
    <div className={`pinned flex ${span}`} style={{ ["--tilt" as string]: `${tilt}deg` }}>
      {tape && <span className="tape" aria-hidden="true" style={{ ["--tape" as string]: tape }} />}
      <div className={`sticker w-full overflow-hidden ${className}`}>{children}</div>
    </div>
  );
}

/** A big tile for a project with a case study. It grows into the case-study page when opened. */
function CaseTile({ studyId, index }: { studyId: string; index: number }) {
  const { t, tr } = useI18n();
  const study = findCaseStudy(studyId)!;
  const project = projectById.get(studyId);
  return (
    <div className="pinned flex sm:col-span-2 lg:row-span-2" style={{ ["--tilt" as string]: `${index % 2 ? 1 : -1}deg` }}>
      <span className="tape" aria-hidden="true" style={{ ["--tape" as string]: tapes[index % tapes.length] }} />
      <TransitionLink
        to={`/projects/${study.id}`}
        className="sticker group flex w-full flex-col overflow-hidden"
        style={{ viewTransitionName: `case-${study.id}` }}
      >
        {project?.imageUrl && (
          <img
            src={project.imageUrl}
            alt=""
            className="h-48 w-full border-b-[2.5px] border-line object-contain lg:h-56"
            style={{ background: project.imageBackground ?? "var(--color-sand)" }}
          />
        )}
        <span className="flex flex-grow flex-col p-5 sm:p-6">
          <span className="w-fit text-3xl font-extrabold leading-tight group-hover:underline" style={{ viewTransitionName: `case-title-${study.id}` }}>
            {tr(study.title)}
          </span>
          <span className="mt-2 leading-relaxed">{tr(study.tagline)}</span>
          <span className="mt-4 flex flex-wrap gap-1.5">
            {study.stack.slice(0, 4).map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </span>
          <span className="flex-grow" />
          <span className="mt-5 font-bold text-link">{t("caseStudy.read")} →</span>
        </span>
      </TransitionLink>
    </div>
  );
}

export const meta: MetaFunction = ({ location }) =>
  seo({ pathname: location.pathname, jsonLd: personJsonLd(langFromPath(location.pathname)) });

export default function Home() {
  const { t, tr } = useI18n();
  const recentWriting = writing.slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="grid-paper relative overflow-hidden border-b-[2.5px] border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.25fr_1fr] md:py-20">
          <div className="relative z-10">
            <p className="hand -rotate-2 text-3xl text-tomato sm:text-4xl">{t("home.hello")}</p>
            <h1 className="mt-1 text-6xl font-extrabold leading-[0.95] sm:text-7xl lg:text-8xl">
              <span className="marker">{site.shortName}</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="inline-block rounded-full border-[2.5px] border-line bg-paper px-4 py-1.5 text-lg font-bold shadow-sticker-sm">
                {tr(site.role)}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-line bg-leaf px-4 py-1.5 font-bold text-paper shadow-sticker-sm transition-transform hover:-rotate-2"
              >
                <span className="h-2.5 w-2.5 rounded-full border-2 border-paper bg-sun" aria-hidden="true" />
                {t("home.available")}
              </Link>
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{tr(site.homeBlurb)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#work" className="btn btn-cobalt text-lg">
                {t("home.ctaWork")} ↓
              </Link>
              <Link to="/projects/games" className="btn btn-tomato text-lg">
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

      {/* Selected work: one pinboard of tiles */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-16 sm:px-6" aria-labelledby="work-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="work-title" className="inline-block text-4xl font-extrabold sm:text-5xl">
            {t("home.selectedWork")}
            <Squiggle draw className="mt-1 block h-4 w-full" stroke="var(--color-leaf)" waves={7} />
          </h2>
          <Link to="/projects" className="link">
            {t("home.allWork")} →
          </Link>
        </div>

        <div className="board mt-8 rounded-3xl border-[2.5px] border-line p-4 shadow-sticker sm:p-8">
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {caseStudies.map((study, i) => (
              <CaseTile key={study.id} studyId={study.id} index={i} />
            ))}

            {proof.map((p, i) => (
              <Tile key={p.value} tilt={[-1.2, 0.9, -0.5][i % 3]} className={["bg-sun", "bg-bubble", "bg-lilac"][i % 3]}>
                <div className="p-5">
                  <span className="block text-5xl font-extrabold">{p.value}</span>
                  <span className="mt-1 block font-semibold leading-snug">{tr(p.label)}</span>
                </div>
              </Tile>
            ))}
            <Tile tilt={1.1}>
              <div className="p-5">
                <p className="hand text-2xl text-ink-soft">{t("home.workedAt")}</p>
                <ul className="mt-2 space-y-1">
                  {experience.map((r) => (
                    <li key={r.company} className="text-lg font-extrabold leading-tight">
                      {r.company}
                    </li>
                  ))}
                </ul>
                <Link to="/about#experience" className="link mt-3 inline-block text-sm">
                  {t("home.experienceLink")} →
                </Link>
              </div>
            </Tile>

            <Tile tilt={-0.4} tape="var(--color-tomato)" span="sm:col-span-2 lg:col-span-4">
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-3xl font-extrabold">{t("home.gamesTitle")}</h3>
                  <Link to="/projects/games" className="link">
                    {t("home.allGames")} →
                  </Link>
                </div>
                <p className="mt-2 max-w-2xl text-ink-soft">{t("home.gamesTile")}</p>
                <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {games.map((g) => {
                    const url = g.links[0]?.url;
                    const inner = (
                      <>
                        <img
                          src={g.imageUrl}
                          alt=""
                          loading="lazy"
                          className={`aspect-[4/3] w-full border-b-2 border-line object-cover ${g.pixelated ? "[image-rendering:pixelated]" : ""}`}
                          style={g.imageBackground ? { background: g.imageBackground } : undefined}
                        />
                        <span className={`block truncate px-2.5 py-1.5 text-sm font-bold ${url ? "group-hover:underline" : ""}`}>
                          {tr(g.title)} {url && <span aria-hidden="true">↗</span>}
                        </span>
                      </>
                    );
                    const box = "block overflow-hidden rounded-xl border-2 border-line bg-sand";
                    return (
                      <li key={g.id}>
                        {url ? (
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group ${box} transition-transform hover:-translate-y-1 hover:rotate-1`}
                          >
                            {inner}
                          </a>
                        ) : (
                          // No public page to link to (e.g. a jam archive that went offline).
                          <div className={box}>{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Tile>

            <Tile tilt={-0.5} className="bg-sun" span="sm:col-span-2 lg:col-span-4">
              <div className="relative overflow-hidden p-5 sm:p-6">
                <Starburst seed={21} spikes={14} fill="var(--color-paper)" className="spin-slow absolute -right-8 -top-8 h-28 w-28 opacity-80" aria-hidden="true" />
                <h3 className="relative max-w-sm text-2xl font-extrabold">{t("home.sayHi")}</h3>
                <p className="relative mt-2 font-semibold">{t("home.available")}</p>
                <Link to="/contact" className="btn btn-paper relative mt-4">
                  {t("home.getInTouch")} →
                </Link>
              </div>
            </Tile>
          </div>
        </div>

        {/* Writing, kept off the board on purpose and last on the page: a side thing, not the work. */}
        {recentWriting.length > 0 && (
          <section className="mt-14" aria-labelledby="writing-title">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="writing-title" className="text-xl font-extrabold">
                {t("home.writingTitle")}
              </h2>
              <Link to="/blog" className="link text-sm">
                {t("home.allWriting")} →
              </Link>
            </div>
            <ul className="mt-3 grid gap-x-8 gap-y-4 border-t-2 border-dashed border-ink/30 pt-4 sm:grid-cols-2">
              {recentWriting.map((entry) => (
                <li key={entry.href}>
                  <EntryLink entry={entry} className="group block">
                    <EntryDateLine entry={entry} />
                    <span lang={entry.lang} className="mt-0.5 block text-lg font-bold leading-snug group-hover:underline">
                      {entry.title}
                      {entry.onSubstack && <span aria-hidden="true"> ↗</span>}
                    </span>
                  </EntryLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </section>
    </>
  );
}
