import type { Project } from "./types";
import encontrolLogo from "../assets/EstasEnControl.png";
import itCounts from "./assets/itcounts.png";
import pyrohexnics from "./assets/pyrohexnics.png";
import norterrestres from "./assets/norterrestres.webp";
import antidle from "./assets/antidle.png";
import pongPaladin from "./assets/pong-paladin.webp";
import hookminer from "./assets/hookminer.gif";

const playOnItch = { en: "Play on itch.io", es: "Jugar en itch.io" };
const gameJam = "Game jam";
const browser = { en: "Browser", es: "Navegador" };
const jamEntry = { en: "Jam entry", es: "Entrada en la jam" };

// Ordered most recent / most relevant first.
export const gameProjects: Project[] = [
  {
    id: "encontrol",
    title: "EnControl",
    description: {
      en: "Co-founded the largest game developer community in Nuevo León, Mexico, with 500+ members, focused on networking, collaborating and teaching. I designed and built its website, encontrol.dev, on my own.",
      es: "Cofundé la comunidad de desarrolladores de videojuegos más grande de Nuevo León, con más de 500 miembros, enfocada en hacer red, colaborar y enseñar. Diseñé y construí su sitio, encontrol.dev, yo solo.",
    },
    imageUrl: encontrolLogo,
    contain: true,
    imageBackground: "#f4f4f4",
    tags: [
      { en: "Community", es: "Comunidad" },
      { en: "Website", es: "Sitio web" },
      { en: "Solo build", es: "Hecho en solitario" },
    ],
    highlights: [
      {
        en: "Showreel: a full-screen reel cycling through gameplay clips from 40+ members' games, with a QR code to each store page and a wishlist prompt for unreleased ones. It runs on the screens at our meetups and convention booths.",
        es: "Showreel: un carrusel de pantalla completa con clips de gameplay de los juegos de más de 40 miembros, con un código QR a la tienda de cada uno y una invitación a agregarlo a la lista de deseos si aún no sale. Corre en las pantallas de nuestros meetups y stands en convenciones.",
      },
      {
        en: "A catalog of 110+ games by 30+ local developers, each with their own page, kept up to date from Steam and itch.io.",
        es: "Un catálogo de más de 110 juegos de más de 30 desarrolladores locales, cada uno con su propia página, actualizado desde Steam e itch.io.",
      },
      {
        en: "Every meetup since 2023 on the events page, plus weekly coworking.",
        es: "Todos los meetups desde 2023 en la página de eventos, más el coworking semanal.",
      },
      {
        en: "Spanish and English, and every page is pre-rendered so links shared on Discord, WhatsApp and Bluesky show the right title and image.",
        es: "En español e inglés, y cada página está pre-renderizada para que los enlaces compartidos en Discord, WhatsApp y Bluesky muestren el título y la imagen correctos.",
      },
    ],
    links: [
      { label: "encontrol.dev", url: "https://encontrol.dev/" },
      { label: "Showreel", url: "https://encontrol.dev/showreel" },
    ],
  },
  {
    id: "pong-paladin",
    title: "The Pong Paladin",
    description: {
      en: "A Pong-inspired sports game for Windows, made with a team of artists and developers for the 48ToPlay 2026 jam.",
      es: "Un juego de deportes inspirado en Pong para Windows, hecho con un equipo de artistas y desarrolladores para la jam 48ToPlay 2026.",
    },
    imageUrl: pongPaladin,
    tags: [gameJam, "48ToPlay 2026", "Windows"],
    links: [
      { label: "itch.io", url: "https://alviedev.itch.io/pong-paladin" },
      { label: jamEntry, url: "https://itch.io/jam/48toplay-2026/rate/5424450" },
    ],
  },
  {
    id: "hookminer",
    title: "Hookminer!",
    description: {
      en: "Mining with timing! A PICO-8 arcade demake of the classic Flash game Gold Miner: aim a swinging hook to grab treasure and avoid the junk. Feature complete at 1.0.",
      es: "¡Minar con timing! Un demake arcade en PICO-8 del clásico juego Flash Gold Miner: apunta un gancho que se balancea para atrapar tesoros y evitar la basura. Completo en su versión 1.0.",
    },
    imageUrl: hookminer,
    pixelated: true,
    tags: ["PICO-8", "Arcade", browser],
    links: [{ label: playOnItch, url: "https://alviedev.itch.io/hookminer" }],
  },
  {
    id: "it-counts-survivor",
    title: "IT COUNTS! Survivor",
    description: {
      en: "Survive in your TV, and outside as well! A survivors-like where the game runs on an in-world television that sometimes cuts out, so you switch cameras to zoom out and fix it. Programming, gameplay and sound by me; art and design by Twiranux.",
      es: "¡Sobrevive dentro de tu tele, y también afuera! Un survivors-like donde el juego corre en una televisión dentro del mundo que a veces se apaga, así que cambias de cámara para alejarte y arreglarla. Programación, gameplay y sonido míos; arte y diseño de Twiranux.",
    },
    imageUrl: itCounts,
    tags: ["Godot", gameJam, "ShroomJam 2025", browser],
    placement: { en: "#37 of 156 for theme use", es: "Lugar 37 de 156 en uso del tema" },
    links: [
      { label: playOnItch, url: "https://alviedev.itch.io/it-counts-survivor" },
      { label: jamEntry, url: "https://itch.io/jam/shroomjam-2025/rate/4036180" },
    ],
  },
  {
    id: "pyrohexnics",
    title: "Pyrohexnics",
    description: {
      en: "A small firework simulator: choose one of 24 firework designs and watch the show. Our first group game jam entry, made with Twiranux for ShroomJam.",
      es: "Un pequeño simulador de fuegos artificiales: elige uno de 24 diseños y disfruta el show. Nuestra primera entrega en equipo para una game jam, hecha con Twiranux para la ShroomJam.",
    },
    imageUrl: pyrohexnics,
    tags: ["Godot", gameJam, "ShroomJam", browser],
    links: [
      { label: playOnItch, url: "https://alviedev.itch.io/pyrohexnics" },
      { label: jamEntry, url: "https://itch.io/jam/shroomjam/rate/3107437" },
    ],
  },
  {
    id: "norterrestres",
    title: "Norterrestres",
    description: {
      en: "Juggle a concert between dimensions using unique controls for each instrument.",
      es: "Malabarea un concierto entre dimensiones con controles únicos para cada instrumento.",
    },
    imageUrl: norterrestres,
    tags: [gameJam, "Global Game Jam 2022"],
    links: [
      { label: "Global Game Jam", url: "https://v3.globalgamejam.org/2022/games/norterrestres-4" },
    ],
  },
  {
    id: "antidle",
    title: "Ant Idle",
    description: {
      en: "An idle game about ants, built in PICO-8. A small prototype.",
      es: "Un juego idle sobre hormigas, hecho en PICO-8. Un pequeño prototipo.",
    },
    imageUrl: antidle,
    pixelated: true,
    tags: ["PICO-8", "Idle", { en: "Prototype", es: "Prototipo" }],
    links: [{ label: playOnItch, url: "https://alviedev.itch.io/ant-idle-pico-8" }],
  },
];
