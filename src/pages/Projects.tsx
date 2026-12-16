import { useRef, type KeyboardEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ProjectCard from "../components/ProjectCard";
import { site } from "../site";

export default function Projects() {
  const tabs = site.workTabs;
  const [searchParams, setSearchParams] = useSearchParams();
  // The tab lives in the URL (/projects?tab=games) so it can be linked to directly.
  const active = tabs.find((t) => t.id === searchParams.get("tab")) ?? tabs[0];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    const tab = tabs[index];
    // The first tab is the default, so it keeps the plain /projects URL.
    setSearchParams(index === 0 ? {} : { tab: tab.id }, { replace: true });
    tabRefs.current[index]?.focus();
  }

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

  const { projects, intro } = active;
  // A single project gets the full width instead of half a grid.
  const gridClass =
    projects.length > 1 ? "grid grid-cols-1 sm:grid-cols-2 gap-8" : "max-w-3xl mx-auto";

  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      <Helmet>
        <title>{`Projects | ${site.name}`}</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-center mb-8 text-pico-header-text">My Projects</h1>

      <div role="tablist" aria-label="Kind of work" className="flex justify-center gap-3 mb-8" onKeyDown={onKeyDown}>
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
              className={`px-5 py-2 rounded border uppercase tracking-wider text-sm transition-colors ${
                selected
                  ? "bg-pico-header border-pico-header text-pico-header-text"
                  : "border-pico-text/50 text-pico-text hover:border-pico-header-text hover:text-pico-header-text"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`}>
        {intro && <p className="text-center text-pico-text mb-10">{intro}</p>}
        <div className={`${gridClass} ${intro ? "" : "mt-10"}`}>
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
