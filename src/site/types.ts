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
  /**
   * With `contain`: fill the space around the image with this colour, edge to edge and without
   * padding, for screenshots whose background should look continuous with the card.
   */
  imageBackground?: string;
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

/** One tab on the Projects page. */
export interface WorkTab {
  /** Used in the URL: /projects?tab=<id> */
  id: string;
  label: string;
  intro?: ReactNode;
  projects: Project[];
}

/** The site's content: everything the shared pages read. */
export interface SiteConfig {
  name: string;
  role: string;
  homeBlurb: string;
  homeCta: { to: string; label: string };
  about: string[];
  contactLinks: ContactLink[];
  /** Tabs on the Projects page, in order; the first is the default. */
  workTabs: WorkTab[];
}
