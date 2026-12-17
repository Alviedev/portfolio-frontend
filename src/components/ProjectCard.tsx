import type { Accent, Project } from "../site/types";
import TransitionLink from "./TransitionLink";
import { useI18n } from "../i18n";
import { findCaseStudy } from "../site/caseStudies";

const accentBg: Record<Accent, string> = {
  blue: "bg-cobalt",
  red: "bg-tomato",
  yellow: "bg-sun",
  green: "bg-leaf",
  pink: "bg-bubble",
  lilac: "bg-lilac",
};

// Each card sits at its own small angle, with its own strip of tape. Kept small so text stays easy to read.
const tilts = [-1.4, 1.1, 0.6, -1, 1.5, -0.7, 0.9, -1.2];
const tapes = ["var(--color-sun)", "var(--color-bubble)", "var(--color-leaf)", "var(--color-lilac)", "var(--color-cobalt)", "var(--color-tomato)"];

export default function ProjectCard({ project, accent = "blue", index = 0 }: { project: Project; accent?: Accent; index?: number }) {
  const { tr, t } = useI18n();
  const { title, description, imageUrl, pixelated, contain, imageBackground, tags, highlights, placement, links } = project;
  const titleText = tr(title);

  return (
    <div
      className="pinned flex"
      style={{ ["--tilt" as string]: `${tilts[index % tilts.length]}deg` }}
    >
      <span
        className="tape"
        aria-hidden="true"
        style={{ ["--tape" as string]: tapes[index % tapes.length], ["--tape-r" as string]: `${index % 2 ? 4 : -3}deg` }}
      />
    <article
      className="sticker relative flex w-full flex-col overflow-hidden"
      style={findCaseStudy(project.id) ? { viewTransitionName: `case-${project.id}` } : undefined}
    >
      {imageUrl ? (
        <div
          className="relative border-b-[2.5px] border-line"
          style={{ backgroundColor: imageBackground ?? "var(--color-sand)" }}
        >
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            className={`h-52 w-full ${contain ? (imageBackground ? "object-contain" : "object-contain p-6") : "object-cover"} ${
              pixelated ? "[image-rendering:pixelated]" : ""
            }`}
          />
        </div>
      ) : (
        <div className={`h-3 border-b-[2.5px] border-line ${accentBg[accent]}`} aria-hidden="true" />
      )}

      <div className="flex flex-grow flex-col p-5 sm:p-6">
        <h2 className="text-2xl font-extrabold leading-tight">{titleText}</h2>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li key={tr(tag)} className="chip">
              {tr(tag)}
            </li>
          ))}
        </ul>
        {placement && (
          <p className="mt-3 inline-flex items-center gap-2 self-start rounded-full border-2 border-line bg-sun px-3 py-0.5 text-sm font-bold">
            <span className="h-2 w-2 rotate-45 bg-ink" aria-hidden="true" />
            {tr(placement)}
          </p>
        )}
        <p className="mt-4 leading-relaxed text-ink">{tr(description)}</p>

        {highlights && highlights.length > 0 && (
          <details className="group mt-4 rounded-xl border-2 border-ink/20 bg-cream/60 px-4 py-2 open:pb-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-1 font-bold [&::-webkit-details-marker]:hidden">
              {t("projects.highlights")}
              <span
                className="grid h-6 w-6 place-items-center rounded-full border-2 border-line bg-sun text-sm leading-none transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <ul className="mt-2 space-y-2 text-[0.95rem] leading-relaxed">
              {highlights.map((item) => (
                <li key={tr(item)} className="relative pl-5">
                  <span className="absolute left-0 top-[0.55em] h-2 w-2 rotate-45 bg-tomato" aria-hidden="true" />
                  {tr(item)}
                </li>
              ))}
            </ul>
          </details>
        )}

        <div className="flex-grow" />
        <div className="mt-5 flex flex-wrap gap-2.5">
          {findCaseStudy(project.id) && (
            <TransitionLink to={`/projects/${project.id}`} className={`btn btn-sm ${accent === "red" ? "btn-tomato" : "btn-cobalt"}`}>
              {t("caseStudy.read")} →
            </TransitionLink>
          )}
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-paper btn-sm"
            >
              {tr(link.label)} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
    </div>
  );
}
