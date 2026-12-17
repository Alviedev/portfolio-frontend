import { useParams } from "react-router";
import { Link } from "../components/LocalLink";
import { site } from "../site";
import { caseStudies, findCaseStudy } from "../site/caseStudies";
import type { Accent } from "../site/types";
import { useI18n } from "../i18n";
import { Squiggle } from "../components/Shapes";
import NotFound from "./NotFound";
import TransitionLink from "../components/TransitionLink";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { seo, textIn, uiText } from "../lib/seo";

const accentVar: Record<Accent, string> = {
  blue: "var(--color-cobalt)",
  red: "var(--color-tomato)",
  yellow: "var(--color-sun)",
  green: "var(--color-leaf)",
  pink: "var(--color-bubble)",
  lilac: "var(--color-lilac)",
};

const statColors = ["bg-sun", "bg-bubble", "bg-lilac", "bg-cream"];

function SectionTitle({ children, color }: { children: string; color: string }) {
  return (
    <h2 className="inline-block text-3xl font-extrabold sm:text-4xl">
      {children}
      <Squiggle draw className="mt-1 block h-3.5 w-full" stroke={color} waves={7} />
    </h2>
  );
}

export const meta: MetaFunction = ({ location, params }) => {
  const lang = langFromPath(location.pathname);
  const study = findCaseStudy(params.id);
  if (!study) return seo({ pathname: location.pathname, title: "404", noindex: true });
  return seo({
    pathname: location.pathname,
    title: `${textIn(study.title, lang)} · ${uiText("caseStudy.label", lang)}`,
    description: textIn(study.tagline, lang),
    image: `/og/${study.id}-${lang}.png`,
    type: "article",
  });
};

export default function CaseStudy() {
  const { id } = useParams();
  const { t, tr } = useI18n();
  const study = findCaseStudy(id);
  if (!study) return <NotFound />;

  const color = accentVar[study.accent];
  const number = caseStudies.indexOf(study) + 1;
  const project = site.workTabs.flatMap((tab) => tab.projects).find((p) => p.id === study.id);
  const title = tr(study.title);

  return (
    <article>

      {/* The project's own colour band: you've left the paper pages and opened a case file. */}
      <header className="on-fill band-lines border-b-[2.5px] border-line text-paper" style={{ backgroundColor: color, viewTransitionName: `case-${study.id}` }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-28 pt-8 sm:px-6 sm:pt-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <TransitionLink to="/#work" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-wavy">
              ← {t("caseStudy.back")}
            </TransitionLink>
            <p className="hand mt-8 -rotate-1 text-3xl">
              {t("caseStudy.label")} #{String(number).padStart(2, "0")}
            </p>
            <h1 className="mt-1 w-fit text-5xl font-extrabold leading-[0.95] sm:text-7xl" style={{ viewTransitionName: `case-title-${study.id}` }}>
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-bold leading-relaxed sm:text-2xl sm:font-semibold">{tr(study.tagline)}</p>
            <dl className="mt-8 flex flex-wrap gap-3 text-ink">
              {study.facts.map((f) => (
                <div key={tr(f.label)} className="rounded-2xl border-[2.5px] border-line bg-paper px-4 py-2 shadow-sticker-sm">
                  <dt className="text-xs font-bold uppercase tracking-wide text-ink-soft">{tr(f.label)}</dt>
                  <dd className="font-semibold">{tr(f.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          {project?.imageUrl && (
            <div className="sticker hidden rotate-2 overflow-hidden lg:block" style={{ background: project.imageBackground ?? "var(--color-paper)" }}>
              <img src={project.imageUrl} alt="" className="h-72 w-full object-contain p-4" />
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* The case file itself: one sheet laid over the colour band */}
        <div className="relative z-10 -mt-16 rounded-[2rem] border-[2.5px] border-line bg-paper px-5 pb-12 pt-10 shadow-sticker-lg sm:px-10">
        {/* Numbers */}
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {study.stats.map((s, i) => (
            <li
              key={s.value + i}
              className={`sticker ${statColors[i % statColors.length]} px-5 py-4`}
              style={{ transform: `rotate(${[-1.2, 0.8, -0.6, 1.1][i % 4]}deg)` }}
            >
              <span className="block text-4xl font-extrabold sm:text-5xl">{s.value}</span>
              <span className="mt-1 block font-semibold leading-snug">{tr(s.label)}</span>
            </li>
          ))}
        </ul>

        {/* Problem */}
        <section className="mt-16 max-w-3xl">
          <SectionTitle color={color}>{t("caseStudy.problem")}</SectionTitle>
          <div className="post-body mt-6">
            {study.problem.map((p) => (
              <p key={tr(p)}>{tr(p)}</p>
            ))}
          </div>
        </section>

        {/* Flow diagram */}
        <section className="mt-12">
          <SectionTitle color={color}>{tr(study.flowTitle)}</SectionTitle>
          <ol className="board mt-8 grid gap-4 rounded-3xl border-[2.5px] border-line p-5 shadow-sticker sm:p-8 md:grid-cols-3 lg:grid-cols-6">
            {study.flow.map((step, i) => (
              <li key={i} className="relative flex">
                <div className="sticker flex w-full flex-col p-4">
                  <span
                    className="on-fill grid h-8 w-8 place-items-center rounded-full border-2 border-line text-sm font-extrabold text-paper"
                    style={{ background: color }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="mt-3 font-extrabold leading-tight">{tr(step.title)}</span>
                  <span className="mt-1 text-sm leading-snug text-ink-soft">{tr(step.detail)}</span>
                </div>
                {i < study.flow.length - 1 && (
                  <span
                    className="hand pointer-events-none absolute z-10 hidden text-3xl lg:-right-4 lg:top-1/2 lg:block lg:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Decisions */}
        <section className="mt-16">
          <SectionTitle color={color}>{t("caseStudy.decisions")}</SectionTitle>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {study.decisions.map((d, i) => (
              <div key={tr(d.title)} className="sticker p-6">
                <p className="hand text-2xl text-ink-soft">#{i + 1}</p>
                <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">{tr(d.title)}</h3>
                <p className="mt-3 leading-relaxed">{tr(d.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Outcome */}
        <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="max-w-3xl">
            <SectionTitle color={color}>{t("caseStudy.outcome")}</SectionTitle>
            <div className="post-body mt-6">
              {study.outcome.map((p) => (
                <p key={tr(p)}>{tr(p)}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {study.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                  {tr(link.label)} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <aside className="sticker self-start p-6">
            <h2 className="text-xl font-extrabold">{t("caseStudy.stack")}</h2>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {study.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        </div>

        {/* Call to action */}
        <section className="sticker mt-16 bg-sun px-6 py-10 text-center sm:px-10">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t("caseStudy.cta")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg">{t("caseStudy.ctaBody")}</p>
          <Link to="/contact" className="btn btn-paper mt-6 text-lg">
            {t("home.getInTouch")} →
          </Link>
        </section>
      </div>
    </article>
  );
}
