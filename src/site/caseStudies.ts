import type { Text } from "../i18n";
import type { Accent, ProjectLink } from "./types";

export interface CaseStudy {
  /** Same id as the project card; the page lives at /projects/<id>. */
  id: string;
  title: Text;
  tagline: Text;
  accent: Accent;
  facts: { label: Text; value: Text }[];
  stats: { value: string; label: Text }[];
  problem: Text[];
  /** How a request moves through the system, drawn as a row of steps. */
  flowTitle: Text;
  flow: { title: Text; detail: Text }[];
  decisions: { title: Text; body: Text }[];
  outcome: Text[];
  stack: string[];
  links: ProjectLink[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "cuentas-claras",
    title: "Cuentas Claras",
    tagline: {
      en: "A shared-expense ledger you run by texting a WhatsApp number. The AI reads the messages; plain, tested code does the math.",
      es: "Un libro de gastos compartidos que se usa mandando mensajes a un número de WhatsApp. La IA lee los mensajes; código simple y probado hace las cuentas.",
    },
    accent: "blue",
    facts: [
      { label: { en: "Role", es: "Rol" }, value: { en: "Solo: design, build, deploy, operate", es: "Solo: diseño, desarrollo, despliegue y operación" } },
      { label: { en: "When", es: "Cuándo" }, value: "2026" },
      { label: { en: "Status", es: "Estado" }, value: { en: "Ran in production for a real household; now offline", es: "Estuvo en producción con un hogar real; hoy fuera de línea" } },
    ],
    stats: [
      { value: "240+", label: { en: "automated tests", es: "pruebas automatizadas" } },
      { value: "0", label: { en: "packages in the domain core", es: "paquetes en el núcleo de dominio" } },
      { value: "<$1", label: { en: "AI cost per month", es: "costo de IA al mes" } },
      { value: "$5", label: { en: "hosting per month", es: "hosting al mes" } },
    ],
    problem: [
      {
        en: "A couple with different incomes wanted to split shared costs fairly, by income ratio instead of 50/50, without a spreadsheet nobody keeps up to date.",
        es: "Una pareja con ingresos distintos quería dividir los gastos compartidos de forma justa, en proporción a sus ingresos y no 50/50, sin una hoja de cálculo que nadie actualiza.",
      },
      {
        en: "So logging an expense had to be easier than not logging it: no app to install and no forms, just a message like \"600 de gyros los dos\". And because it handles household income, the numbers had to be right every time and the whole thing had to be locked down.",
        es: "Así que registrar un gasto tenía que ser más fácil que no hacerlo: sin app que instalar ni formularios, solo un mensaje como \"600 de gyros los dos\". Y como maneja el ingreso de un hogar, las cuentas tenían que salir bien siempre y todo tenía que estar bien protegido.",
      },
    ],
    flowTitle: { en: "From a message to the ledger", es: "Del mensaje al libro contable" },
    flow: [
      { title: { en: "WhatsApp message", es: "Mensaje de WhatsApp" }, detail: { en: "Plain Spanish or English", es: "Español o inglés natural" } },
      { title: { en: "Signed webhook", es: "Webhook firmado" }, detail: { en: "HMAC check, two allowed numbers", es: "Verificación HMAC, dos números permitidos" } },
      { title: { en: "Claude Haiku extracts", es: "Claude Haiku extrae" }, detail: { en: "One forced-choice tool call, structured record", es: "Una llamada a herramienta forzada, registro estructurado" } },
      { title: { en: "Confirm", es: "Confirmación" }, detail: { en: "Batches echoed back, nothing saved until \"sí\"", es: "Los lotes se repiten, nada se guarda hasta el \"sí\"" } },
      { title: { en: ".NET ledger", es: "Libro contable en .NET" }, detail: { en: "Integer centavos, append-only, PostgreSQL", es: "Centavos enteros, solo agregar, PostgreSQL" } },
      { title: { en: "Reply and reports", es: "Respuesta y reportes" }, detail: { en: "Balances, digests, monthly Excel and PDF", es: "Saldos, resúmenes, Excel y PDF mensuales" } },
    ],
    decisions: [
      {
        title: { en: "The model extracts, it never calculates", es: "El modelo extrae, nunca calcula" },
        body: {
          en: "Claude only fills in a structured expense record through a forced-choice tool. It never sees a balance. Every number comes from a pure .NET domain core with no dependencies, tested exhaustively.",
          es: "Claude solo llena un registro de gasto estructurado mediante una herramienta forzada. Nunca ve un saldo. Cada número sale de un núcleo de dominio en .NET puro, sin dependencias y probado a fondo.",
        },
      },
      {
        title: { en: "Money as integer centavos", es: "El dinero en centavos enteros" },
        body: {
          en: "No floating point anywhere near money. Proportional splits are allocated so they always add back up to the exact total: no centavo is created or lost.",
          es: "Nada de punto flotante cerca del dinero. Las divisiones proporcionales se reparten de forma que siempre suman el total exacto: ningún centavo se crea ni se pierde.",
        },
      },
      {
        title: { en: "Reversals, not edits", es: "Reversiones, no ediciones" },
        body: {
          en: "The ledger is append-only. A correction is a new entry that voids the old one, so every balance has a complete history behind it.",
          es: "El libro contable es de solo agregar. Una corrección es un asiento nuevo que anula el anterior, así que cada saldo tiene un historial completo.",
        },
      },
      {
        title: { en: "Confirm before writing, refuse rather than guess", es: "Confirmar antes de guardar, negarse antes que adivinar" },
        body: {
          en: "Several expenses in one message are echoed back as a numbered list and saved only after a \"sí\". An ambiguous item holds the whole batch. A missing income period or an orphaned reversal fails loudly instead of assuming.",
          es: "Varios gastos en un mensaje se devuelven como lista numerada y se guardan solo después de un \"sí\". Un gasto ambiguo detiene todo el lote. Un periodo de ingreso faltante o una reversión huérfana fallan con un error claro en vez de suponer.",
        },
      },
      {
        title: { en: "Works when the AI doesn't", es: "Funciona aunque la IA no" },
        body: {
          en: "Asking \"cómo voy\" is answered straight from the ledger, so status and balances keep working if the model is down or rate-limited.",
          es: "Preguntar \"cómo voy\" se responde directo del libro contable, así que el estado y los saldos siguen funcionando aunque el modelo esté caído o limitado.",
        },
      },
      {
        title: { en: "Locked down like it matters", es: "Protegido como se debe" },
        body: {
          en: "HMAC-verified webhooks, an allowlist of two numbers (anything else never reaches the model), admin login with a password plus a WhatsApp one-time code, per-IP rate limiting, and two hand-configured firewall layers.",
          es: "Webhooks verificados con HMAC, una lista de dos números permitidos (cualquier otro nunca llega al modelo), acceso de administrador con contraseña y código de un solo uso por WhatsApp, límite de intentos por IP y dos capas de firewall configuradas a mano.",
        },
      },
    ],
    outcome: [
      {
        en: "It ran in production for a real household, every day, deployed with Docker Compose, Caddy and GitHub Actions to a $5 VPS. Along the way I tracked down and fixed a live incident that spanned three separate subsystems.",
        es: "Estuvo en producción con un hogar real, todos los días, desplegado con Docker Compose, Caddy y GitHub Actions en un VPS de $5. En el camino encontré y arreglé un incidente en vivo que involucraba tres subsistemas distintos.",
      },
      {
        en: "It's offline now. The full product write-up, with example conversations and every feature, stays up at cuentasclaras.alvie.dev.",
        es: "Hoy está fuera de línea. La descripción completa del producto, con conversaciones de ejemplo y todas sus funciones, sigue en cuentasclaras.alvie.dev.",
      },
    ],
    stack: ["C# / .NET 8", "ASP.NET Core Minimal APIs", "EF Core", "PostgreSQL", "Claude Haiku", "WhatsApp Cloud API", "React", "TypeScript", "xUnit", "Testcontainers", "Docker Compose", "Caddy", "GitHub Actions"],
    links: [{ label: { en: "Product page", es: "Página del producto" }, url: "https://cuentasclaras.alvie.dev/" }],
  },
  {
    id: "encontrol-site",
    title: { en: "EnControl website", es: "Sitio web de EnControl" },
    tagline: {
      en: "A bilingual site that keeps a whole game dev community's work up to date on its own, and that search engines can actually read.",
      es: "Un sitio bilingüe que mantiene al día el trabajo de toda una comunidad de videojuegos por sí solo, y que los buscadores sí pueden leer.",
    },
    accent: "red",
    facts: [
      { label: { en: "Role", es: "Rol" }, value: { en: "Solo: design and build", es: "Solo: diseño y desarrollo" } },
      { label: { en: "When", es: "Cuándo" }, value: { en: "2025 – now", es: "2025 – hoy" } },
      { label: { en: "Status", es: "Estado" }, value: { en: "Live at encontrol.dev", es: "En línea en encontrol.dev" } },
    ],
    stats: [
      { value: "110+", label: { en: "games listed", es: "juegos" } },
      { value: "30+", label: { en: "developer pages", es: "páginas de desarrolladores" } },
      { value: "4", label: { en: "data sources pulled at build time", es: "fuentes de datos en el build" } },
      { value: "2", label: { en: "languages, with metadata for each", es: "idiomas, con metadatos para cada uno" } },
    ],
    problem: [
      {
        en: "EnControl's members have made over 110 games, but there was no single place to see them or the people behind them. Keeping a list by hand would go stale within weeks.",
        es: "Los miembros de EnControl han hecho más de 110 juegos, pero no había un solo lugar para verlos ni a las personas detrás de ellos. Una lista hecha a mano se quedaría vieja en semanas.",
      },
      {
        en: "Small developers also need to be findable. Search engines and AI tools are how people discover games now, and a client-rendered page gives them nothing to read.",
        es: "Además, los desarrolladores pequeños necesitan poder ser encontrados. Los buscadores y las herramientas de IA son como la gente descubre juegos hoy, y una página que se arma en el navegador no les da nada que leer.",
      },
    ],
    flowTitle: { en: "From the APIs to static pages", es: "De las APIs a páginas estáticas" },
    flow: [
      { title: { en: "Public APIs", es: "APIs públicas" }, detail: "Steam · itch.io · Bluesky · Discord" },
      { title: { en: "Fetch scripts", es: "Scripts de descarga" }, detail: { en: "Node, run at build time", es: "Node, en tiempo de build" } },
      { title: { en: "JSON data", es: "Datos en JSON" }, detail: { en: "Permanent IDs become page URLs", es: "IDs permanentes como URLs" } },
      { title: { en: "Validation", es: "Validación" }, detail: { en: "Bad data stops the build", es: "Datos malos detienen el build" } },
      { title: { en: "Vite build", es: "Build con Vite" }, detail: { en: "React + TypeScript, ES and EN", es: "React + TypeScript, ES e EN" } },
      { title: { en: "Pre-render", es: "Pre-renderizado" }, detail: { en: "Playwright saves every page as HTML", es: "Playwright guarda cada página como HTML" } },
    ],
    decisions: [
      {
        title: { en: "Data at build time, no backend", es: "Datos en el build, sin backend" },
        body: {
          en: "Scripts pull games and community data from Steam, itch.io, Bluesky and Discord before each build. The site is static files on Cloudflare, with no server to keep running.",
          es: "Antes de cada build, unos scripts traen juegos y datos de la comunidad de Steam, itch.io, Bluesky y Discord. El sitio son archivos estáticos en Cloudflare, sin servidor que mantener corriendo.",
        },
      },
      {
        title: { en: "A validation gate", es: "Una puerta de validación" },
        body: {
          en: "A check step reads all the data before every build and stops it on anything broken, so a bad API response never reaches the live site.",
          es: "Un paso de revisión lee todos los datos antes de cada build y lo detiene ante cualquier error, así una mala respuesta de una API nunca llega al sitio en línea.",
        },
      },
      {
        title: { en: "Pre-rendered for crawlers", es: "Pre-renderizado para buscadores" },
        body: {
          en: "After the Vite build, Playwright crawls the site the way a search engine would and saves every page as static HTML. Crawlers and link previews get the full content and metadata without running JavaScript.",
          es: "Después del build de Vite, Playwright recorre el sitio como lo haría un buscador y guarda cada página como HTML estático. Los buscadores y las vistas previas de enlaces reciben todo el contenido y los metadatos sin ejecutar JavaScript.",
        },
      },
      {
        title: { en: "Built to grow into a database", es: "Hecho para crecer hacia una base de datos" },
        body: {
          en: "The JSON data model uses permanent IDs that double as page URLs, shaped like database tables so it can move into one later without breaking links.",
          es: "El modelo de datos en JSON usa IDs permanentes que también son las URLs, con forma de tablas para poder pasar a una base de datos después sin romper enlaces.",
        },
      },
      {
        title: { en: "A showreel for events", es: "Un showreel para eventos" },
        body: {
          en: "A full-screen kiosk page for event booths cycles through gameplay clips, each with a QR code to the game's store page.",
          es: "Una página de pantalla completa para los stands en eventos rota clips de gameplay, cada uno con un código QR a la tienda del juego.",
        },
      },
    ],
    outcome: [
      {
        en: "The site is live at encontrol.dev, listing 110+ games and 30+ developers in Spanish and English, and every build refreshes it from the developers' own store pages and social accounts.",
        es: "El sitio está en línea en encontrol.dev, con más de 110 juegos y más de 30 desarrolladores en español e inglés, y cada build lo actualiza con las tiendas y redes de los propios desarrolladores.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Node.js", "Playwright", "Cloudflare"],
    links: [{ label: "encontrol.dev", url: "https://encontrol.dev/" }],
  },
];

export function findCaseStudy(id: string | undefined) {
  return caseStudies.find((c) => c.id === id);
}
