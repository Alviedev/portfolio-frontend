import type { Text } from "../i18n";

export interface Role {
  company: string;
  title: Text;
  /** Shown as written, e.g. "Oct 2026 – now". */
  dates: Text;
  points: Text[];
}

/** Work history, newest first. Kept in step with the CV (CVLatex/afsm_site.latex). */
export const experience: Role[] = [
  {
    company: "Simpat Tech",
    title: "Senior Software Engineering Consultant",
    dates: { en: "Oct 2026 – now", es: "Oct 2026 – hoy" },
    points: [
      {
        en: "Own client features end to end: agree scope with business stakeholders, make the design calls, build frontend and backend, test and deliver, and review teammates' code.",
        es: "Me encargo de funcionalidades de punta a punta: acuerdo el alcance con el negocio, tomo las decisiones de diseño, construyo frontend y backend, pruebo, entrego y reviso el código del equipo.",
      },
      {
        en: "Built an AI-assisted workflow on Claude Code for a greenfield client project, tuning agents and token usage: build time went from about 7 hours to 3, and bugs per ticket from 4–5 to 1–2.",
        es: "Armé un flujo de trabajo asistido por IA con Claude Code para un proyecto nuevo de un cliente, afinando agentes y uso de tokens: el build time bajó de unas 7 horas a 3, y los bugs por ticket de 4–5 a 1–2.",
      },
    ],
  },
  {
    company: "Globant",
    title: "Software Engineer",
    dates: "Dec 2021 – Oct 2026",
    points: [
      {
        en: "Disney Parks: worked on onboarding and ticket signup flows in Angular, helping drive a 20% increase in user acquisition on systems serving millions of users.",
        es: "Disney Parks: colaboré en los flujos de registro y compra de boletos en Angular, que ayudaron a aumentar 20% la adquisición de usuarios en sistemas con millones de usuarios.",
      },
      {
        en: "W.L. Gore: grew the Angular and React newsletter and event platforms, doubling signups, and set up CI/CD (Jenkins, GitHub Actions) and automated tests (Jasmine, Jest).",
        es: "W.L. Gore: amplié las plataformas de newsletter y eventos en Angular y React, duplicando los registros, y monté CI/CD (Jenkins, GitHub Actions) y pruebas automatizadas (Jasmine, Jest).",
      },
      {
        en: "Backend-for-frontend APIs in Node.js, with third-party auth (JWT, OAuth2, OpenID Connect).",
        es: "APIs backend-for-frontend en Node.js, con autenticación de terceros (JWT, OAuth2, OpenID Connect).",
      },
    ],
  },
  {
    company: "The Blue People",
    title: "Software Engineer",
    dates: "Nov 2020 – Dec 2021",
    points: [
      {
        en: "ERP features end to end: automated email workflows, user and client management, shipment tracking (Angular, .NET C#, MySQL and NoSQL).",
        es: "Funcionalidades de ERP de punta a punta: flujos de correo automatizados, gestión de usuarios y clientes, rastreo de envíos (Angular, .NET C#, MySQL y NoSQL).",
      },
      {
        en: "Helped move the databases to AWS: 99% uptime and query load times cut by 80%.",
        es: "Participé en la migración de las bases de datos a AWS: 99% de disponibilidad y tiempos de consulta 80% menores.",
      },
    ],
  },
];

/** Big numbers for the home page. Kept general: client specifics live in the About timeline. */
export const proof: { value: string; label: Text }[] = [
  { value: "5+", label: { en: "years building full-stack web apps for clients in the U.S. and Latin America", es: "años construyendo aplicaciones web full-stack para clientes en EE. UU. y Latinoamérica" } },
  { value: "110+", label: { en: "games showcased on the EnControl site, which I designed and built solo", es: "juegos en el sitio de EnControl, que diseñé y construí yo solo" } },
  { value: "500+", label: { en: "members in EnControl, the game dev community I co-founded", es: "miembros en EnControl, la comunidad de videojuegos que cofundé" } },
];

export const community: Text[] = [
  {
    en: "Co-founder of EnControl, a 500+ member game developer community in Nuevo León (2023 – now).",
    es: "Cofundador de EnControl, comunidad de más de 500 desarrolladores de videojuegos en Nuevo León (2023 – hoy).",
  },
  {
    en: "Invited speaker on Global Game Jam's industry panel.",
    es: "Ponente invitado en el panel de industria de la Global Game Jam.",
  },
  {
    en: "Sponsored attendee at the Game Developers Conference (GDC) 2024.",
    es: "Asistente patrocinado en la Game Developers Conference (GDC) 2024.",
  },
];
