import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useI18n } from "../i18n";
import { Blob, Mascot } from "../components/Shapes";
import SunnyRun from "../components/SunnyRun";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <Helmet>
        <title>404</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="relative mx-auto h-52 w-52" aria-hidden="true">
        <Blob seed={44} fill="var(--color-bubble)" className="absolute inset-0 h-full w-full" />
        <Mascot mood="oops" className="absolute inset-[14%] h-[72%] w-[72%] -rotate-12" />
      </div>
      <p className="hand mt-4 text-5xl text-tomato">404</p>
      <h1 className="mt-2 text-4xl font-extrabold">{t("notFound.title")}</h1>
      <p className="mt-4 text-lg text-ink-soft">{t("notFound.body")}</p>
      <Link to="/" className="btn btn-sun mt-8 text-lg">
        ← {t("notFound.home")}
      </Link>
      <p className="hand mt-14 -rotate-2 text-3xl text-ink-soft">{t("notFound.whileHere")}</p>
      <div className="mt-4">
        <SunnyRun />
      </div>
    </div>
  );
}
