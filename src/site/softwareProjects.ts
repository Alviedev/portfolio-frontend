import type { Project } from "./types";
import encontrolLogo from "../assets/EstasEnControl.png";
import cuentasClarasChat from "./assets/cuentasclaras-chat.webp";
import chatWrappedShot from "./assets/chat-wrapped.jpg";

export const softwareProjects: Project[] = [
  {
    id: "cuentas-claras",
    title: "Cuentas Claras",
    description: {
      en: 'A WhatsApp bot for a two-person household\'s shared expenses, split in proportion to each partner\'s income. Partners log spending in plain Spanish ("600 de gyros los dos"), Claude Haiku turns each message into a structured entry, and a dependency-free .NET domain core does all of the money math. It ran in production for a real household.',
      es: 'Un bot de WhatsApp para los gastos compartidos de una pareja, divididos en proporción al ingreso de cada quien. Registran gastos en español natural ("600 de gyros los dos"), Claude Haiku convierte cada mensaje en un registro estructurado, y un núcleo de dominio en .NET sin dependencias hace todas las cuentas. Estuvo en producción con un hogar real.',
    },
    imageUrl: cuentasClarasChat,
    contain: true,
    imageBackground: "#ece7d8",
    tags: ["C# / .NET 8", "PostgreSQL", "LLM (Claude)", "WhatsApp Cloud API", "React", "Docker"],
    highlights: [
      {
        en: "The LLM extracts, it never calculates: it only fills in a structured expense record, and every balance comes from a pure, exhaustively tested ledger calculator.",
        es: "El LLM extrae, nunca calcula: solo llena un registro de gasto estructurado, y cada saldo sale de una calculadora de libro contable pura y probada a fondo.",
      },
      {
        en: "Money is stored as integer centavos, and proportional splits provably conserve every centavo.",
        es: "El dinero se guarda como centavos enteros, y las divisiones proporcionales conservan cada centavo, comprobado.",
      },
      {
        en: "Append-only ledger: corrections are reversal entries, so every number has a visible audit trail.",
        es: "Libro contable de solo agregar: las correcciones son asientos de reversión, así que cada número tiene un historial visible.",
      },
      {
        en: "Batch expenses with a numbered confirmation step, undo, recurring bills with reminders, spending goals, and daily and weekly digests.",
        es: "Gastos en lote con confirmación numerada, deshacer, pagos recurrentes con recordatorios, metas de gasto y resúmenes diarios y semanales.",
      },
      {
        en: "Monthly Excel and PDF reports delivered as WhatsApp attachments.",
        es: "Reportes mensuales en Excel y PDF enviados como archivos por WhatsApp.",
      },
      {
        en: "React admin panel behind a password plus a WhatsApp one-time code.",
        es: "Panel de administración en React protegido con contraseña y un código de un solo uso por WhatsApp.",
      },
      {
        en: "Shipped with Docker Compose, Caddy (automatic TLS) and GitHub Actions to a cloud VM, backed by 240+ automated tests including Testcontainers integration tests.",
        es: "Desplegado con Docker Compose, Caddy (TLS automático) y GitHub Actions en una VM en la nube, con más de 240 pruebas automatizadas, incluidas pruebas de integración con Testcontainers.",
      },
    ],
    links: [{ label: { en: "How it works", es: "Cómo funciona" }, url: "https://cuentasclaras.alvie.dev/" }],
  },
  {
    id: "chat-wrapped",
    title: "Chat Wrapped",
    description: {
      en: "A Spotify-Wrapped-style recap of any WhatsApp chat, for group chats and 1-on-1s (couples included). Drop in an export and get awards for everyone, the funniest messages, who carries the conversation, a head-to-head scoreboard for two-person chats, and a story you tap through. It runs entirely in your browser: your chat is never uploaded anywhere.",
      es: "Un resumen estilo Spotify Wrapped de cualquier chat de WhatsApp, para grupos y chats de dos (parejas incluidas). Subes una exportación y obtienes premios para cada quien, los mensajes más chistosos, quién carga la conversación, un marcador cara a cara para chats de dos, y una historia que se recorre con toques. Corre completo en tu navegador: tu chat nunca se sube a ningún lado.",
    },
    imageUrl: chatWrappedShot,
    contain: true,
    imageBackground: "#f6f0e2",
    tags: ["JavaScript", "HTML / CSS", "Cloudflare Pages", { en: "Privacy by design", es: "Privacidad por diseño" }, { en: "No dependencies", es: "Sin dependencias" }],
    highlights: [
      {
        en: "Private by construction, not by promise: a Content-Security-Policy with connect-src 'none' and form-action 'none' means the page can't send data anywhere, even if code tried. No backend, no analytics, self-hosted fonts.",
        es: "Privado por construcción, no por promesa: una Content-Security-Policy con connect-src 'none' y form-action 'none' hace que la página no pueda mandar datos a ningún lado, aunque el código lo intentara. Sin backend, sin analíticas, fuentes alojadas en el propio sitio.",
      },
      {
        en: "Parses iPhone and Android exports in any date format and language (English and Spanish tuned), and reads the .zip directly with a hand-written ZIP reader and the browser's DecompressionStream.",
        es: "Lee exportaciones de iPhone y Android en cualquier formato de fecha e idioma (afinado para inglés y español), y abre el .zip directamente con un lector de ZIP escrito a mano y el DecompressionStream del navegador.",
      },
      {
        en: "No AI involved: signature words and topics of each month come from a simple lift score, and the funniest messages are the ones that set off the most laughs right after.",
        es: "Sin IA: las palabras características y los temas de cada mes salen de un cálculo simple de lift, y los mensajes más chistosos son los que provocaron más risas justo después.",
      },
      {
        en: "1-on-1 mode for couples and best friends: who texts first, reply speed, good-night and I-love-you counts, longest conversation, and how in sync your daily rhythms are.",
        es: "Modo de dos para parejas y mejores amigos: quién escribe primero, velocidad de respuesta, cuántos buenas noches y te amo, la conversación más larga y qué tan sincronizados están sus horarios.",
      },
      {
        en: "Built-in sample chats generated in the browser, so anyone can try it without sharing their own.",
        es: "Chats de ejemplo generados en el navegador, para que cualquiera lo pruebe sin compartir el suyo.",
      },
    ],
    links: [{ label: { en: "Try it", es: "Pruébalo" }, url: "https://wrapped.alvie.dev/" }],
  },
  {
    id: "encontrol-site",
    title: { en: "EnControl website", es: "Sitio web de EnControl" },
    description: {
      en: "The website for EnControl, a game developer community in Monterrey, Mexico, that I co-founded. I designed and built it on my own: a bilingual React + TypeScript site that showcases the community's 110+ games, 30+ developers and its events.",
      es: "El sitio web de EnControl, la comunidad de desarrolladores de videojuegos de Monterrey que cofundé. Lo diseñé y construí yo solo: un sitio bilingüe en React + TypeScript que muestra los más de 110 juegos de la comunidad, sus más de 30 desarrolladores y sus eventos.",
    },
    imageUrl: encontrolLogo,
    contain: true,
    imageBackground: "#f4f4f4",
    tags: ["React", "TypeScript", "Vite", "Playwright", "Cloudflare", { en: "Solo build", es: "Hecho en solitario" }],
    highlights: [
      {
        en: "Build-time data pipeline: Node scripts pull games and community data from the Steam, itch.io, Bluesky and Discord APIs, and a validation step checks it before every build.",
        es: "Pipeline de datos en tiempo de build: scripts de Node traen juegos y datos de la comunidad de las APIs de Steam, itch.io, Bluesky y Discord, y un paso de validación los revisa antes de cada build.",
      },
      {
        en: "Pre-rendering: after the Vite build, Playwright crawls the site like a search engine would and saves every page as static HTML, so crawlers and link previews get full content and metadata without running JavaScript.",
        es: "Pre-renderizado: después del build de Vite, Playwright recorre el sitio como lo haría un buscador y guarda cada página como HTML estático, así los buscadores y las vistas previas de enlaces reciben todo el contenido sin ejecutar JavaScript.",
      },
      {
        en: "JSON data model with permanent IDs as page URLs, designed to move into database tables later.",
        es: "Modelo de datos en JSON con IDs permanentes como URLs, pensado para pasar a tablas de base de datos más adelante.",
      },
      {
        en: "Spanish and English throughout, with per-language metadata.",
        es: "Español e inglés en todo el sitio, con metadatos por idioma.",
      },
      {
        en: "Showreel: a full-screen kiosk page for event screens that cycles through gameplay clips with QR codes to each store page.",
        es: "Showreel: una página de pantalla completa para eventos que rota clips de gameplay con códigos QR a la tienda de cada juego.",
      },
    ],
    links: [{ label: "encontrol.dev", url: "https://encontrol.dev/" }],
  },
];
