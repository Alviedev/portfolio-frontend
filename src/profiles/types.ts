import type { ReactNode } from "react";
import type { IconType } from "react-icons";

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
  highlights?: string[];
  links: ProjectLink[];
}

export interface ContactLink {
  label: string;
  url: string;
  icon: IconType;
}

export interface NavItem {
  to: string;
  label: string;
  /** Rendered with the dashed "dev tool" style. */
  devOnly?: boolean;
}

/**
 * Everything that differs between the two sites. Exactly one profile is bundled per build
 * (see the `@profile` alias in vite.config.ts), so nothing from the other profile ships.
 */
export interface SiteProfile {
  id: "gamedev" | "pro";
  name: string;
  role: string;
  homeBlurb: string;
  homeCta: { to: string; label: string };
  about: string[];
  contactLinks: ContactLink[];
  projects: Project[];
  projectsIntro?: ReactNode;
  /** Small footer link to the other site. Hidden when its URL isn't configured (see .env). */
  footerLink?: { label: string; url: string };
  /** Extra nav entries, inserted after Projects. */
  nav: NavItem[];
  /** Extra <Route> elements under the layout route. */
  routes: ReactNode;
}
