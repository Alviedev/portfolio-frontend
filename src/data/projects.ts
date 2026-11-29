export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  /** Use nearest-neighbour scaling for small pixel-art images. */
  pixelated?: boolean;
  /** Fit the whole image inside the card (for wide logos) instead of cropping it. */
  contain?: boolean;
  tags: string[];
  links: ProjectLink[];
}

// Ordered most recent / most relevant first.
export const projects: Project[] = [
  {
    id: "encontrol",
    title: "EnControl",
    description:
      "Co-founded the largest game developer community in Nuevo León, Mexico, focused on networking, collaborating and teaching through meetups, weekly coworking and booths at local events. I designed and built encontrol.dev on my own: a bilingual (Spanish/English) site with the community's events, member devs and games.",
    imageUrl: "/images/EstasEnControl.png",
    contain: true,
    tags: ["Community", "Web", "Solo build"],
    links: [{ label: "encontrol.dev", url: "https://encontrol.dev/" }],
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
    imageUrl: "/images/itcounts.png",
    tags: ["Godot", "Game jam", "ShroomJam 2025", "Browser"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/it-counts-survivor" }],
  },
  {
    id: "pyrohexnics",
    title: "Pyrohexnics",
    description:
      "A small firework simulator: choose one of 24 firework designs and watch the show. Our first group game jam entry, made with Twiranux for ShroomJam.",
    imageUrl: "/images/pyrohexnics.png",
    tags: ["Godot", "Game jam", "ShroomJam", "Browser"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/pyrohexnics" }],
  },
  {
    id: "norterrestres",
    title: "Norterrestres",
    description:
      "Juggle a concert between dimensions using unique controls for each instrument.",
    imageUrl: "/images/norterrestres.png",
    tags: ["Game jam", "Global Game Jam 2022"],
    links: [
      { label: "Global Game Jam", url: "https://v3.globalgamejam.org/2022/games/norterrestres-4" },
    ],
  },
  {
    id: "antidle",
    title: "Ant Idle",
    description: "An idle game about ants, built in PICO-8. A small prototype.",
    imageUrl: "/images/antidle.png",
    tags: ["PICO-8", "Idle", "Prototype"],
    links: [{ label: "Play on Itch.io", url: "https://alviedev.itch.io/ant-idle-pico-8" }],
  },
];
