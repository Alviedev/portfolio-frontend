import type { Project } from "./types";
import encontrolLogo from "../assets/EstasEnControl.png";
import cuentasClarasChat from "./assets/cuentasclaras-chat.webp";

export const softwareProjects: Project[] = [
  {
    id: "cuentas-claras",
    title: "Cuentas Claras",
    description:
      'A WhatsApp bot for a two-person household\'s shared expenses, split in proportion to each partner\'s income. Partners log spending in plain Spanish ("600 de gyros los dos"), Claude Haiku turns each message into a structured entry, and a dependency-free .NET domain core does all of the money math. It ran in production for a real household.',
    imageUrl: cuentasClarasChat,
    contain: true,
    imageBackground: "#ece7d8",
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
];
