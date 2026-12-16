import { FaGithub, FaItchIo, FaLinkedin } from "react-icons/fa";
import { SiBluesky } from "react-icons/si";
import type { SiteConfig } from "./types";
import { softwareProjects } from "./softwareProjects";
import { gameProjects } from "./gameProjects";

// Linked by account DID rather than handle, so the link survives handle changes.
const BLUESKY_PROFILE = "https://bsky.app/profile/did:plc:gqpmmdg2alesdg3kkzmfadre";

export const site: SiteConfig = {
  name: "Alvaro Santana",
  shortName: "Alvie",
  email: "alvaro.santana23@gmail.com",
  role: { en: "Software engineer & game developer", es: "Ingeniero de software y desarrollador de videojuegos" },
  homeBlurb: {
    en: "I build web apps for a living, with 5+ years of full-stack work for clients across the U.S. and Latin America. The rest of the time I make small games and help run Monterrey's game dev community.",
    es: "Me dedico a construir aplicaciones web: más de 5 años de trabajo full-stack para clientes en EE. UU. y Latinoamérica. El resto del tiempo hago juegos pequeños y ayudo a organizar la comunidad de desarrollo de videojuegos de Monterrey.",
  },
  about: [
    { en: "I act cool, might be cool too.", es: "Me hago el cool, a lo mejor sí lo soy." },
    {
      en: "I'm a software engineer with 5+ years of experience building production apps for enterprise clients across the U.S. and Latin America. I'm currently a Senior Software Engineering Consultant at Simpat Tech, after five years at Globant and a year at The Blue People.",
      es: "Soy ingeniero de software con más de 5 años de experiencia construyendo aplicaciones en producción para clientes empresariales en EE. UU. y Latinoamérica. Hoy soy Senior Software Engineering Consultant en Simpat Tech, después de cinco años en Globant y uno en The Blue People.",
    },
    {
      en: "Most of my work is full-stack: React and Angular frontends, Node.js and C# (.NET) backends, SQL and NoSQL databases, with CI/CD and automated testing as part of how I ship. I studied Computer Science at Tec de Monterrey, with a focus on data science and machine learning.",
      es: "Casi todo mi trabajo es full-stack: frontends en React y Angular, backends en Node.js y C# (.NET), bases de datos SQL y NoSQL, con CI/CD y pruebas automatizadas como parte de cómo entrego. Estudié Ingeniería en Ciencias Computacionales en el Tec de Monterrey, con enfoque en ciencia de datos y machine learning.",
    },
    {
      en: "Some results I'm proud of: onboarding and ticket signup flows for Disney Parks that helped drive a 20% increase in user acquisition, and newsletter and event platforms for W.L. Gore where signups doubled, alongside new CI/CD pipelines and test automation.",
      es: "Algunos resultados de los que estoy orgulloso: flujos de registro y compra de boletos para Disney Parks que ayudaron a aumentar 20% la adquisición de usuarios, y plataformas de newsletter y eventos para W.L. Gore donde los registros se duplicaron, junto con nuevos pipelines de CI/CD y pruebas automatizadas.",
    },
    {
      en: "AI is part of how I work now, with tools like Claude Code and Cursor for prototyping, debugging and docs. On my own time I build production software with AI in the loop, designing each system so the model does what it's good at and deterministic, well-tested code does the rest.",
      es: "La IA ya es parte de cómo trabajo, con herramientas como Claude Code y Cursor para prototipar, depurar y documentar. En mi tiempo libre construyo software en producción con IA integrada, diseñando cada sistema para que el modelo haga lo que hace bien y el código determinista y bien probado haga el resto.",
    },
    {
      en: "I also make games as a hobbyist, mostly in Godot and PICO-8, and usually for game jams with friends: ShroomJam, Global Game Jam, 48ToPlay.",
      es: "También hago videojuegos por gusto, sobre todo en Godot y PICO-8, y casi siempre para game jams con amigos: ShroomJam, Global Game Jam, 48ToPlay.",
    },
    {
      en: "And I co-founded EnControl, the largest game developer community in Nuevo León, Mexico, now 500+ members strong, where we run meetups, weekly coworking sessions and booths at local events.",
      es: "Y cofundé EnControl, la comunidad de desarrolladores de videojuegos más grande de Nuevo León, con más de 500 miembros, donde organizamos meetups, sesiones de coworking cada semana y stands en eventos locales.",
    },
  ],
  facts: [
    { label: "about.based", value: { en: "Monterrey, Mexico", es: "Monterrey, México" } },
    { label: "about.work", value: { en: "Senior Software Engineering Consultant at Simpat Tech", es: "Senior Software Engineering Consultant en Simpat Tech" } },
    { label: "about.stack", value: "React · Angular · Node.js · C# / .NET · SQL" },
    { label: "about.studied", value: { en: "Computer Science, Tec de Monterrey", es: "Ciencias Computacionales, Tec de Monterrey" } },
    { label: "about.engines", value: "Godot · PICO-8" },
    { label: "about.community", value: { en: "Co-founder of EnControl", es: "Cofundador de EnControl" } },
  ],
  contactLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alvarofsantana/", icon: FaLinkedin },
    { label: "GitHub", url: "https://github.com/ScaryProd", icon: FaGithub },
    { label: "Bluesky", url: BLUESKY_PROFILE, icon: SiBluesky },
    { label: "itch.io", url: "https://alviedev.itch.io/", icon: FaItchIo },
  ],
  workTabs: [
    { id: "software", label: { en: "Software", es: "Software" }, accent: "blue", projects: softwareProjects },
    {
      id: "games",
      label: { en: "Games", es: "Videojuegos" },
      accent: "red",
      intro: { en: "More of my games on", es: "Más de mis juegos en" },
      introLink: { label: "alviedev.itch.io", url: "https://alviedev.itch.io/" },
      projects: gameProjects,
    },
  ],
  featured: { software: "cuentas-claras", games: "encontrol" },
};
