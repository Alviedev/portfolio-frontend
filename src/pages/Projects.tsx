import { Helmet } from "react-helmet-async";
import ProjectCard from "../components/ProjectCard";
import { profile } from "../profiles/active";

export default function Projects() {
  const { projects, projectsIntro } = profile;
  // A single project gets the full width instead of half a grid.
  const gridClass = projects.length > 1 ? "grid grid-cols-1 sm:grid-cols-2 gap-8" : "max-w-3xl mx-auto";

  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      <Helmet>
        <title>{`Projects | ${profile.name}`}</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-center mb-3 text-pico-header-text">My Projects</h1>
      {projectsIntro && <p className="text-center text-pico-text mb-10">{projectsIntro}</p>}
      <div className={`${gridClass} ${projectsIntro ? "" : "mt-10"}`}>
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}
