import { Helmet } from "react-helmet-async";
import cvUrl from "../assets/cv_Alvaro.pdf";
import { site } from "../site";
import { useI18n } from "../i18n";
import PageHeader from "../components/PageHeader";
import { HalfMoon } from "../components/Shapes";

export default function CV() {
  const { t, lang } = useI18n();

  return (
    <>
      <Helmet>
        <title>{`CV | ${site.name}`}</title>
      </Helmet>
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
