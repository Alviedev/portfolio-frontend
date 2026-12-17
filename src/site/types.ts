import type { IconType } from "react-icons";
import type { Text } from "../i18n";

export interface ProjectLink {
  label: Text;
  url: string;
}

export interface Project {
  id: string;
  title: Text;
  description: Text;
  imageUrl?: string;
  /** Use nearest-neighbour scaling for small pixel-art images. */
  pixelated?: boolean;
  /** Fit the whole image inside the card (for logos and screenshots) instead of cropping it. */
  contain?: boolean;
  /** With `contain`: the colour around the image, so it blends into the frame. */
  imageBackground?: string;
  tags: Text[];
  highlights?: Text[];
  /** A jam ranking worth showing, e.g. "#37 of 156 for theme use". */
  placement?: Text;
  links: ProjectLink[];
}

export interface ContactLink {
  label: string;
  url: string;
  icon: IconType;
}

export type Accent = "blue" | "red" | "yellow" | "green" | "pink" | "lilac";

/** One tab on the Projects page. */
export interface WorkTab {
  /** Used in the URL: /projects/<id> (the first tab is plain /projects) */
  id: string;
  label: Text;
  accent: Accent;
  intro?: Text;
  introLink?: ProjectLink;
  projects: Project[];
}

export interface Fact {
  label: "about.based" | "about.work" | "about.stack" | "about.studied" | "about.engines" | "about.community";
  value: Text;
}

/** The site's content: everything the shared pages read. */
export interface SiteConfig {
  name: string;
  shortName: string;
  email: string;
  role: Text;
  homeBlurb: Text;
  about: Text[];
  facts: Fact[];
  contactLinks: ContactLink[];
  /** Tabs on the Projects page, in order; the first is the default. */
  workTabs: WorkTab[];
  /** Shown on the home page under each side. */
  featured: { software: string; games: string };
}
