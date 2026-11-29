import { Helmet } from "react-helmet-async";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      <Helmet>
        <title>Projects | Alvaro Santana</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-center mb-3 text-pico-header-text">My Projects</h1>
      <p className="text-center text-pico-text mb-10">
        More of my games on{" "}
        <a
          href="https://alviedev.itch.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#29adff] hover:underline"
        >
          alviedev.itch.io
        </a>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}
