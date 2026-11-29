import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";
import { FaItchIo, FaLinkedin } from "react-icons/fa";
import { SiBluesky } from "react-icons/si";
import type { SiteProfile } from "../types";
import { projects } from "./projects";
import Blog from "../../pages/Blog";
import SinglePost from "../../pages/SinglePost";

// Only reference the dev tools in dev, so production builds don't emit their chunks at all.
const PostManager = import.meta.env.DEV
  ? lazy(() => import("../../pages/blog-admin/PostManager"))
  : () => null;
const PostEditor = import.meta.env.DEV
  ? lazy(() => import("../../pages/blog-admin/PostEditor"))
  : () => null;
const Scene = import.meta.env.DEV
  ? lazy(() => import("../../pages/Scene").then((m) => ({ default: m.Scene })))
  : () => null;

function lazyPage(element: React.ReactNode) {
  return <Suspense fallback={null}>{element}</Suspense>;
}

// Linked by account DID rather than handle, so the link survives handle changes.
const BLUESKY_PROFILE = "https://bsky.app/profile/did:plc:gqpmmdg2alesdg3kkzmfadre";

export const profile: SiteProfile = {
  id: "gamedev",
  name: "Alvaro Santana",
  role: "Game Developer",
  homeBlurb:
    "I make small games in Godot and PICO-8, and help run Monterrey's game dev community.",
  homeCta: { to: "/projects", label: "See my games" },
  about: [
    "I act cool, might be cool too.",
    "I make games as a hobbyist, mostly in Godot and PICO-8, and usually for game jams with friends: ShroomJam, Global Game Jam, 48ToPlay.",
    "I also co-founded EnControl, the largest game developer community in Nuevo León, Mexico, where we run meetups, weekly coworking sessions and booths at local events.",
  ],
  contactLinks: [
    { label: "Bluesky", url: BLUESKY_PROFILE, icon: SiBluesky },
    { label: "Itch.io", url: "https://alviedev.itch.io/", icon: FaItchIo },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alvarofsantana/", icon: FaLinkedin },
  ],
  projects,
  projectsIntro: (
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
  footerLink: import.meta.env.VITE_PRO_URL
    ? { label: "Software engineering portfolio", url: import.meta.env.VITE_PRO_URL }
    : undefined,
  nav: [
    { to: "/blog", label: "Blog" },
    ...(import.meta.env.DEV ? [{ to: "/blog/manage", label: "Manage", devOnly: true }] : []),
  ],
  routes: (
    <>
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:id" element={<SinglePost />} />
      {import.meta.env.DEV && (
        <>
          <Route path="scene" element={lazyPage(<Scene />)} />
          <Route path="blog/manage" element={lazyPage(<PostManager />)} />
          <Route path="blog/manage/new" element={lazyPage(<PostEditor />)} />
          <Route path="blog/manage/:id/edit" element={lazyPage(<PostEditor />)} />
        </>
      )}
    </>
  ),
};
