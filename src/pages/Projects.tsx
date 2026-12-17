import { useEffect, useRef, type KeyboardEvent } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import ProjectCard from "../components/ProjectCard";
import PageHeader from "../components/PageHeader";
import { Blob, Starburst } from "../components/Shapes";
import { site } from "../site";
import { useI18n } from "../i18n";
import type { Accent } from "../site/types";
import type { MetaFunction } from "react-router";
import { langFromPath, localizePath, stripLang } from "../i18n/paths";
import { pageDescriptions, seo, textIn, uiText } from "../lib/seo";
import type { WorkTab } from "../site/types";

const accentClasses: Record<Accent, string> = {
  blue: "bg-cobalt text-paper",
  red: "bg-tomato text-paper",
  yellow: "bg-sun text-ink",
  green: "bg-leaf text-paper",
  pink: "bg-bubble text-ink",
  lilac: "bg-lilac text-ink",
};

const accentVar: Record<Accent, string> = {
  blue: "var(--color-cobalt)",
  red: "var(--color-tomato)",
  yellow: "var(--color-sun)",
  green: "var(--color-leaf)",
  pink: "var(--color-bubble)",
  lilac: "var(--color-lilac)",
};

/**
 * Each tab has its own URL so it gets its own pre-rendered page: /projects is the first tab,
 * /projects/games the games tab (and the same under /es).
 */
function tabFromPath(pathname: string): WorkTab {
  const segment = stripLang(pathname).replace(/\/$/, "").split("/")[2];
  return site.workTabs.find((tab) => tab.id === segment) ?? site.workTabs[0];
}
const tabPath = (tab: WorkTab) => (tab === site.workTabs[0] ? "/projects" : `/projects/${tab.id}`);

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  const tab = tabFromPath(location.pathname);
  if (tab.id === "games") {
    return seo({ pathname: location.pathname, title: textIn(tab.label, lang), description: pageDescriptions.games[lang] });
  }
  return seo({ pathname: location.pathname, title: uiText("projects.title", lang), description: pageDescriptions.projects[lang] });
};

export default function Projects() {
  const { t, tr, lang } = useI18n();
  const tabs = site.workTabs;
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const active = tabFromPath(pathname);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Old links used /projects?tab=games. The first render must match the pre-rendered page, so
  // forward to the tab's own URL afterwards.
  const legacyTab = tabs.find((tab) => tab.id === searchParams.get("tab"));
  useEffect(() => {
    if (legacyTab) navigate(localizePath(tabPath(legacyTab), lang), { replace: true, preventScrollReset: true });
  }, [legacyTab, lang, navigate]);

  // Each tab is its own route, so switching rebuilds the page; the navigation carries a note to
  // put keyboard focus back on the tab that was chosen.
  function select(index: number) {
    navigate(localizePath(tabPath(tabs[index]), lang), { replace: true, preventScrollReset: true, state: { focusTab: true } });
  }
  useEffect(() => {
    if ((state as { focusTab?: boolean } | null)?.focusTab) tabRefs.current[tabs.indexOf(active)]?.focus();
  }, [state, active, tabs]);

  // Arrow keys move between tabs, as screen reader users expect from a tab list.
  function onKeyDown(e: KeyboardEvent) {
    const current = tabs.indexOf(active);
    const next =
      e.key === "ArrowRight" ? (current + 1) % tabs.length
      : e.key === "ArrowLeft" ? (current - 1 + tabs.length) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
  }

  return (
    <>
      <PageHeader
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
        color={accentVar[active.accent]}
        decoration={
          <div className="relative h-28 w-28">
            <Blob seed={8} fill="var(--color-sun)" className="absolute inset-0 h-full w-full" />
            <Starburst seed={3} spikes={7} fill={accentVar[active.accent]} className="absolute inset-6 h-16 w-16" />
          </div>
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div role="tablist" aria-label={t("projects.tabsLabel")} className="flex items-end gap-2 pl-4 sm:pl-8" onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => {
            const selected = tab === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`folder-tab relative -mb-[2.5px] rounded-t-2xl border-[2.5px] border-line px-5 pb-3 pt-2.5 text-lg font-bold sm:px-7 ${
                  selected ? "z-10 border-b-paper bg-paper" : "bg-sand text-ink hover:bg-cream"
                }`}
              >
                <span
                  className={`absolute inset-x-3 top-1.5 h-1.5 rounded-full border-2 border-line ${accentClasses[tab.accent]}`}
                  aria-hidden="true"
                />
                <span className="mt-1.5 inline-block">{tr(tab.label)}</span>
                <span className="hand ml-2 text-xl text-ink-soft">×{tab.projects.length}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          tabIndex={0}
          className="board relative rounded-3xl border-[2.5px] border-line px-4 pb-10 pt-8 shadow-sticker sm:px-10 sm:pt-10"
        >
          {active.intro && (
            <p className="mb-10 text-lg text-ink-soft">
              {tr(active.intro)}{" "}
              {active.introLink && (
                <a href={active.introLink.url} target="_blank" rel="noopener noreferrer" className="link">
                  {tr(active.introLink.label)}
                </a>
              )}
            </p>
          )}
          <div key={active.id} className="page-in grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
            {active.projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} accent={active.accent} index={i} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
