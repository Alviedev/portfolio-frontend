import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { SiteProfile } from "../types";
import encontrolLogo from "../../assets/EstasEnControl.png";

const gamedevUrl = import.meta.env.VITE_GAMEDEV_URL;

export const profile: SiteProfile = {
  id: "pro",
  name: "Alvaro Santana",
  role: "Software Engineer",
  homeBlurb:
    "Full-stack software engineer with 5+ years building and scaling web applications for global clients.",
  homeCta: { to: "/projects", label: "View my work" },
  about: [
    "I'm a software engineer with 5+ years of experience building enterprise web applications for clients across the U.S. and Latin America, currently at Globant.",
    "Most of my work is full-stack: React and Angular frontends, Node.js and C# (.NET) backends, SQL and NoSQL databases, with CI/CD and automated testing as part of how I ship.",
    "On my own time I build production software with AI in the loop, designing each system so the model does what it's good at and deterministic, well-tested code does the rest.",
  ],
  contactLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alvarofsantana/", icon: FaLinkedin },
    { label: "GitHub", url: "https://github.com/ScaryProd", icon: FaGithub },
  ],
  projects: [
    {
      id: "cuentas-claras",
      title: "Cuentas Claras",
      description:
        'A WhatsApp bot for a two-person household\'s shared expenses, split in proportion to each partner\'s income. Partners log spending in plain Spanish ("600 de gyros los dos"), Claude Haiku turns each message into a structured entry, and a dependency-free .NET domain core does all of the money math. Live in production with real users.',
      tags: ["C# / .NET 8", "PostgreSQL", "LLM (Claude)", "WhatsApp Cloud API", "React", "Docker"],
      highlights: [
        "The LLM extracts, it never calculates: it only fills in a structured expense record, and every balance comes from a pure, exhaustively tested ledger calculator.",
        "Money is stored as integer centavos, and proportional splits provably conserve every centavo.",
        "Append-only ledger: corrections are reversal entries, so every number has a visible audit trail.",
        "Batch expenses with a numbered confirmation step, undo, recurring bills with reminders, spending goals, and daily and weekly digests.",
        "Monthly Excel and PDF reports delivered as WhatsApp attachments.",
        "React admin panel behind a password plus a WhatsApp one-time code.",
        "Shipped with Docker Compose, Caddy (automatic TLS) and GitHub Actions to a cloud VM, backed by 240+ automated tests including Testcontainers integration tests.",
      ],
      links: [{ label: "cuentasclaras.alvie.dev", url: "https://cuentasclaras.alvie.dev/" }],
    },
    {
      id: "encontrol-site",
      title: "EnControl website",
      description:
        "The website for EnControl, a game developer community in Monterrey, Mexico, that I co-founded. I designed and built it on my own: a bilingual React + TypeScript site that showcases the community's 110+ games, 30+ developers and its events.",
      imageUrl: encontrolLogo,
      contain: true,
      tags: ["React", "TypeScript", "Vite", "Playwright", "Cloudflare", "Solo build"],
      highlights: [
        "Build-time data pipeline: Node scripts pull games and community data from the Steam, itch.io, Bluesky and Discord APIs, and a validation step checks it before every build.",
        "Pre-rendering: after the Vite build, Playwright crawls the site like a search engine would and saves every page as static HTML, so crawlers and link previews get full content and metadata without running JavaScript.",
        "JSON data model with permanent IDs as page URLs, designed to move into database tables later.",
        "Spanish and English throughout, with per-language metadata.",
        "Showreel: a full-screen kiosk page for event screens that cycles through gameplay clips with QR codes to each store page.",
      ],
      links: [{ label: "encontrol.dev", url: "https://encontrol.dev/" }],
    },
  ],
  footerLink: gamedevUrl ? { label: "Game dev portfolio", url: gamedevUrl } : undefined,
  nav: [],
  routes: null,
};
