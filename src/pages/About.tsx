import { Helmet } from "react-helmet-async";
import { site } from "../site";
import { useI18n } from "../i18n";
import PageHeader from "../components/PageHeader";
import { Blob, Mascot, Starburst } from "../components/Shapes";

export default function About() {
  const { t, tr } = useI18n();
  const [opener, ...paragraphs] = site.about;

  return (
    <>
      <Helmet>
        <title>{`${t("about.title")} | ${site.name}`}</title>
      </Helmet>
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
        </aside>
      </div>
    </>
  );
}
