import { FaGithub, FaItchIo, FaLinkedin } from "react-icons/fa";
import { SiBluesky } from "react-icons/si";
import type { SiteConfig } from "./types";
import { softwareProjects } from "./softwareProjects";
import { gameProjects } from "./gameProjects";

// Linked by account DID rather than handle, so the link survives handle changes.
const BLUESKY_PROFILE = "https://bsky.app/profile/did:plc:gqpmmdg2alesdg3kkzmfadre";

export const site: SiteConfig = {
  name: "Alvaro Santana",
  role: "Software Engineer · Game Developer",
  homeBlurb:
    "Full-stack software engineer with 5+ years building web applications for global clients. On the side I make small games in Godot and PICO-8, and help run Monterrey's game dev community.",
  homeCta: { to: "/projects", label: "See my work" },
  about: [
    "I act cool, might be cool too.",
    "I'm a software engineer with 5+ years of experience building enterprise web applications for clients across the U.S. and Latin America, currently at Globant.",
    "Most of my work is full-stack: React and Angular frontends, Node.js and C# (.NET) backends, SQL and NoSQL databases, with CI/CD and automated testing as part of how I ship.",
    "On my own time I build production software with AI in the loop, designing each system so the model does what it's good at and deterministic, well-tested code does the rest.",
    "I also make games as a hobbyist, mostly in Godot and PICO-8, and usually for game jams with friends: ShroomJam, Global Game Jam, 48ToPlay.",
    "And I co-founded EnControl, the largest game developer community in Nuevo León, Mexico, where we run meetups, weekly coworking sessions and booths at local events.",
  ],
  contactLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alvarofsantana/", icon: FaLinkedin },
    { label: "GitHub", url: "https://github.com/ScaryProd", icon: FaGithub },
    { label: "Bluesky", url: BLUESKY_PROFILE, icon: SiBluesky },
    { label: "Itch.io", url: "https://alviedev.itch.io/", icon: FaItchIo },
  ],
  workTabs: [
    { id: "software", label: "Software", projects: softwareProjects },
    {
      id: "games",
      label: "Games",
      intro: (
        <>
          More of my games on{" "}
          <a
            href="https://alviedev.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#29adff] hover:underline"
          >
            alviedev.itch.io
          </a>
        </>
      ),
      projects: gameProjects,
    },
  ],
};
