import type { Project } from "./types";
import encontrolLogo from "../assets/EstasEnControl.png";
import itCounts from "./assets/itcounts.png";
import pyrohexnics from "./assets/pyrohexnics.png";
import norterrestres from "./assets/norterrestres.webp";
import antidle from "./assets/antidle.png";

// Ordered most recent / most relevant first.
export const gameProjects: Project[] = [
  {
    id: "encontrol",
    title: "EnControl",
    description:
      "Co-founded the largest game developer community in Nuevo León, Mexico, focused on networking, collaborating and teaching. I designed and built its website, encontrol.dev, on my own.",
    imageUrl: encontrolLogo,
    contain: true,
    tags: ["Community", "Website", "Solo build"],
    highlights: [
      "Showreel: a full-screen reel cycling through gameplay clips from 40+ members' games, with a QR code to each store page and a wishlist prompt for unreleased ones. It runs on the screens at our meetups and convention booths.",
      "A catalog of 110+ games by 30+ local developers, each with their own page, kept up to date from Steam and itch.io.",
      "Every meetup since 2023 on the events page, plus weekly coworking.",
      "Spanish and English, and every page is pre-rendered so links shared on Discord, WhatsApp and Bluesky show the right title and image.",
    ],
    links: [
      { label: "encontrol.dev", url: "https://encontrol.dev/" },
      { label: "Showreel", url: "https://encontrol.dev/showreel" },
    ],
  },
  {
    id: "pong-paladin",
    title: "The Pong Paladin",
    description:
      "A Pong-inspired sports game for Windows, made with a team of artists and developers for the 48ToPlay 2026 jam.",
    imageUrl: "https://img.itch.zone/aW1nLzMyNjgwNDU1LnBuZw==/original/7v6VRd.png",
    tags: ["Game jam", "48ToPlay 2026", "Windows"],
    links: [{ label: "Itch.io", url: "https://alviedev.itch.io/pong-paladin" }],
  },
  {
    id: "hookminer",
    title: "Hookminer!",
    description:
      "Mining with timing! A PICO-8 arcade demake of the classic Flash game Gold Miner: aim a swinging hook to grab treasure and avoid the junk. Feature complete at 1.0.",
    imageUrl: "https://img.itch.zone/aW1hZ2UvNDY1NTAwMy8yNzczOTA1My5naWY=/original/1PjjsZ.gif",
    pixelated: true,
    tags: ["PICO-8", "Arcade", "Browser"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/hookminer" }],
  },
  {
    id: "it-counts-survivor",
    title: "IT COUNTS! Survivor",
    description:
      "Survive in your TV, and outside as well! A survivors-like where the game runs on an in-world television that sometimes cuts out, so you switch cameras to zoom out and fix it. Programming, gameplay and sound by me; art and design by Twiranux.",
    imageUrl: itCounts,
    tags: ["Godot", "Game jam", "ShroomJam 2025", "Browser"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/it-counts-survivor" }],
  },
  {
    id: "pyrohexnics",
    title: "Pyrohexnics",
    description:
      "A small firework simulator: choose one of 24 firework designs and watch the show. Our first group game jam entry, made with Twiranux for ShroomJam.",
    imageUrl: pyrohexnics,
    tags: ["Godot", "Game jam", "ShroomJam", "Browser"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/pyrohexnics" }],
  },
  {
    id: "norterrestres",
    title: "Norterrestres",
    description: "Juggle a concert between dimensions using unique controls for each instrument.",
    imageUrl: norterrestres,
    tags: ["Game jam", "Global Game Jam 2022"],
    links: [
      { label: "Global Game Jam", url: "https://v3.globalgamejam.org/2022/games/norterrestres-4" },
    ],
  },
  {
    id: "antidle",
    title: "Ant Idle",
    description: "An idle game about ants, built in PICO-8. A small prototype.",
    imageUrl: antidle,
    tags: ["PICO-8", "Idle", "Prototype"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/ant-idle-pico-8" }],
  },
];
