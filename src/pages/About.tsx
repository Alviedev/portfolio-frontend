import { Link } from "../components/LocalLink";
import cvUrl from "../assets/cv_Alvaro.pdf";
import { community, experience } from "../site/experience";
import { site } from "../site";
import { useI18n } from "../i18n";
import PageHeader from "../components/PageHeader";
import { Blob, Mascot, Squiggle, Starburst } from "../components/Shapes";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { clip, seo, textIn, uiText } from "../lib/seo";

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return seo({ pathname: location.pathname, title: uiText("about.title", lang), description: clip(textIn(site.about[1], lang)) });
};

export default function About() {
  const { t, tr } = useI18n();
  const [opener, ...paragraphs] = site.about;

  return (
    <>
      <PageHeader
        title={t("about.title")}
        color="var(--color-cobalt)"
        decoration={<Starburst seed={14} spikes={10} fill="var(--color-bubble)" className="h-24 w-24 rotate-12" />}
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-[68ch]">
          <p className="hand -rotate-1 text-4xl text-tomato sm:text-5xl">{tr(opener)}</p>
          <div className="post-body mt-8">
            {paragraphs.map((p) => (
              <p key={tr(p)}>{tr(p)}</p>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-8">
          <div className="relative mx-auto h-48 w-48" aria-hidden="true">
            <Blob seed={31} fill="var(--color-leaf)" className="absolute inset-0 h-full w-full" />
            <Mascot mood="wink" className="absolute inset-[12%] h-[76%] w-[76%]" />
            <span className="hand absolute -right-14 top-2 rotate-6 text-2xl text-ink">
              ← {t("about.scribble")}
            </span>
          </div>

          <section className="sticker p-6" aria-labelledby="facts-title">
            <h2 id="facts-title" className="text-2xl font-extrabold">
              {t("about.facts")}
            </h2>
            <dl className="mt-4 space-y-4">
              {site.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm font-bold uppercase tracking-wide text-ink-soft">{t(fact.label)}</dt>
                  <dd className="mt-0.5 font-semibold">{tr(fact.value)}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="sticker bg-sun p-6" aria-labelledby="available-title">
            <h2 id="available-title" className="text-2xl font-extrabold">
              {t("about.availableTitle")}
            </h2>
            <p className="mt-3 leading-relaxed">{t("about.availableBody")}</p>
            <Link to="/contact" className="btn btn-paper btn-sm mt-4">
              {t("home.getInTouch")} →
            </Link>
          </section>
        </aside>
      </div>

      {/* Experience timeline */}
      <section id="experience" className="mx-auto mt-16 max-w-6xl scroll-mt-6 px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="inline-block text-4xl font-extrabold sm:text-5xl">
            {t("about.experience")}
            <Squiggle draw className="mt-1 block h-4 w-full" stroke="var(--color-cobalt)" waves={7} />
          </h2>
          <a href={cvUrl} download="Alvaro_Santana_CV.pdf" className="btn btn-sun">
            {t("about.downloadCv")} ↓
          </a>
        </div>

        <ol className="relative mt-10 space-y-8 border-l-[3px] border-dashed border-ink/40 pl-8 sm:ml-4 sm:pl-12">
          {experience.map((role, i) => (
            <li key={role.company} className="relative">
              <span
                className={`absolute -left-[2.85rem] top-5 h-6 w-6 rounded-full border-[2.5px] border-line sm:-left-[3.85rem] ${
                  ["bg-cobalt", "bg-tomato", "bg-leaf"][i % 3]
                }`}
                aria-hidden="true"
              />
              <div className="sticker p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-2xl font-extrabold">
                    {role.company}
                    <span className="ml-2 text-lg font-semibold text-ink-soft">· {tr(role.title)}</span>
                  </h3>
                  <span className="hand text-2xl text-ink-soft">{tr(role.dates)}</span>
                </div>
                <ul className="mt-4 space-y-2.5 leading-relaxed">
                  {role.points.map((point) => (
                    <li key={tr(point)} className="relative pl-5">
                      <span className="absolute left-0 top-[0.55em] h-2 w-2 rotate-45 bg-tomato" aria-hidden="true" />
                      {tr(point)}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="sticker p-6" aria-labelledby="community-title">
            <h3 id="community-title" className="text-2xl font-extrabold">
              {t("about.community.title")}
            </h3>
            <ul className="mt-4 space-y-2.5 leading-relaxed">
              {community.map((c) => (
                <li key={tr(c)} className="relative pl-5">
                  <span className="absolute left-0 top-[0.55em] h-2 w-2 rotate-45 bg-leaf" aria-hidden="true" />
                  {tr(c)}
                </li>
              ))}
            </ul>
          </section>
          <section className="sticker p-6" aria-labelledby="education-title">
            <h3 id="education-title" className="text-2xl font-extrabold">
              {t("about.studied")}
            </h3>
            <p className="mt-4 font-semibold">{tr(site.facts.find((f) => f.label === "about.studied")!.value)}</p>
            <p className="mt-1 text-ink-soft">2017 – 2022</p>
          </section>
        </div>
      </section>
    </>
  );
}
