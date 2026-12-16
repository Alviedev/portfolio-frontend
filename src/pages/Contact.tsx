import { Helmet } from "react-helmet-async";
import { FaEnvelope } from "react-icons/fa";
import { site } from "../site";
import { useI18n } from "../i18n";
import PageHeader from "../components/PageHeader";
import { Flower } from "../components/Shapes";

const tileColors = ["bg-cobalt text-paper", "bg-ink text-paper", "bg-lilac text-ink", "bg-tomato text-paper"];

export default function Contact() {
  const { t } = useI18n();

  return (
    <>
      <Helmet>
        <title>{`${t("contact.title")} | ${site.name}`}</title>
      </Helmet>
      <PageHeader
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        color="var(--color-sun)"
        decoration={<Flower seed={6} petals={9} fill="var(--color-tomato)" className="h-24 w-24" />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a
          href={`mailto:${site.email}`}
          className="sticker sticker-lift flex flex-col items-start gap-4 bg-sun p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-paper">
            <FaEnvelope className="text-2xl" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-2xl font-extrabold">{t("contact.email")}</span>
            <span className="mt-1 block break-all text-lg font-semibold">{site.email}</span>
          </span>
        </a>

        <ul className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {site.contactLinks.map(({ label, url, icon: Icon }, i) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker sticker-lift flex flex-col items-center gap-3 p-6 text-center"
              >
                <span className={`grid h-16 w-16 place-items-center rounded-full border-[2.5px] border-ink ${tileColors[i % tileColors.length]}`}>
                  <Icon className="text-3xl" aria-hidden="true" />
                </span>
                <span className="text-lg font-bold">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
