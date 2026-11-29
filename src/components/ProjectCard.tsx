import type { Project } from "../data/projects";

export default function ProjectCard({ title, description, imageUrl, pixelated, contain, tags, links }: Project) {
  return (
    <div className="border border-pico-text/30 rounded-lg overflow-hidden flex flex-col bg-black/10">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className={`w-full h-48 ${contain ? "object-contain bg-[#f2f2f2] p-6" : "object-cover"} ${
            pixelated ? "[image-rendering:pixelated]" : ""
          }`}
        />
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-2xl font-bold mb-2 text-pico-header-text">{title}</h2>
        <ul className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <li
              key={tag}
              className="text-xs px-2 py-0.5 rounded border border-pico-text/40 text-pico-text"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="text-pico-header-text flex-grow">{description}</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#29adff] hover:underline"
            >
              {link.label} →
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
