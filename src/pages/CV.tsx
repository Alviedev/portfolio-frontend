import cvUrl from "../assets/cv_Alvaro.pdf";
import { useI18n } from "../i18n";
import PageHeader from "../components/PageHeader";
import { HalfMoon } from "../components/Shapes";
import type { MetaFunction } from "react-router";
import { langFromPath } from "../i18n/paths";
import { pageDescriptions, seo } from "../lib/seo";

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return seo({ pathname: location.pathname, title: "CV", description: pageDescriptions.cv[lang] });
};

export default function CV() {
  const { t, lang } = useI18n();

  return (
    <>
      <PageHeader
        title={t("cv.title")}
        subtitle={
          <>
            {t("cv.subtitle")} {lang === "es" && t("cv.inEnglish")}
          </>
        }
        color="var(--color-cobalt)"
        decoration={<HalfMoon fill="var(--color-leaf)" className="h-16 w-28 -rotate-12" />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a href={cvUrl} download="Alvaro_Santana_CV.pdf" className="btn btn-cobalt text-lg">
          ↓ {t("cv.download")}
        </a>

        {/* PDFs in iframes are unreliable on phones, so the preview is for larger screens only. */}
        <div className="sticker mt-8 hidden overflow-hidden md:block">
          <iframe src={cvUrl} className="block h-[85vh] w-full bg-paper" title={t("cv.viewerLabel")} />
        </div>
      </div>
    </>
  );
}
